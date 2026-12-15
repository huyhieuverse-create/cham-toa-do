import type { StoreData, Article, PhotoEssay, FanPost, SiteSettings } from '../types';
import { seedStore, defaultSettings } from '../data/seed';
import { cloudEnabled, fetchStoreRow, pushStoreRow, insertSubmission, fetchSubmissions, updateSubmissionStatus, getAccessToken } from './supabase';
import { ARTICLE_COORDS } from '../data/geo';

/**
 * contentStore — single persistence boundary.
 * Today: localStorage. Tomorrow: swap load/save internals for Supabase/Firebase
 * (same exported API) without touching any UI component.
 */
const KEY = 'chamtoado.store.v1';
const BOOKMARK_KEY = 'chamtoado.bookmarks.v1';
const SUBMISSIONS_KEY = 'chamtoado.submissions.v1';

type Listener = () => void;
let cache: StoreData | null = null;
const listeners = new Set<Listener>();

/* ------- legacy (pre-[CTĐ26] BND) article migration ------- */
const LEGACY_CATEGORY: Record<string, Article['category']> = {
  'Bảo tàng': 'bao-tang', 'Triển lãm': 'trien-lam-workshop', 'Workshop & Trải nghiệm': 'trien-lam-workshop',
  'Sự kiện văn hoá': 'su-kien-van-hoa', 'Không gian sáng tạo': 'khac',
};
const LEGACY_TIME: Record<string, Article['timeStatus']> = {
  'Đang diễn ra': 'dang-dien-ra', 'Cuối tuần này': 'sap-dien-ra', 'Sắp diễn ra': 'sap-dien-ra', 'Mở quanh năm': 'mo-quanh-nam', 'Đã kết thúc': 'sap-dien-ra',
};
const LEGACY_COST: Record<string, Article['costType']> = { 'Miễn phí': 'mien-phi', 'Dưới 50.000đ': 'co-ban-ve', 'Có bán vé': 'co-ban-ve' };
const SECTION_HEADINGS = [
  { vi: 'Tổng quan không gian & kiến trúc', en: 'Space & architecture overview' },
  { vi: 'Điểm nhấn trưng bày / Hiện vật nổi bật', en: 'Exhibition highlights / signature artefacts' },
  { vi: 'Trải nghiệm thực tế & góc chụp đẹp', en: 'Real visit experience & photo spots' },
  { vi: 'Kinh nghiệm tham quan', en: 'Visiting tips' },
];
const LEGACY_DATE_OVERRIDES: Record<string, Partial<Article>> = {
  'tour-dem-van-mieu': { category: 'su-kien-van-hoa', startDate: '2026-12-18', endDate: '2026-12-20' },
  'hoi-nghi-am-nhac-pho-co': { category: 'su-kien-van-hoa', startDate: '2026-12-19', endDate: '2026-12-20' },
  'vcca-tri-en-lam-nghe-thuat': { startDate: '2026-11-15', endDate: '2027-02-28' },
  'trien-lam-heritage-space': { startDate: '2026-12-20', endDate: '2027-02-15' },
  'workshop-gom-tay-ho': { startDate: '2026-12-19', endDate: '2026-12-20' },
  'workshop-tranh-hang-trong': { startDate: '2026-12-19', endDate: '2026-12-20' },
};
function splitParas(v: any): { vi: string; en: string }[] {
  if (!v) return [];
  const vi = String(v.vi || '').split(/\n\n+/).filter(Boolean);
  const en = String(v.en || '').split(/\n\n+/).filter(Boolean);
  return Array.from({ length: Math.max(vi.length, en.length) }, (_, i) => ({ vi: vi[i] || '', en: en[i] || '' }));
}
export function migrateArticle(raw: any): Article {
  if (!raw || typeof raw !== 'object') return raw;
  const isNew = 'heroImage' in raw && 'timeStatus' in raw && 'articleSections' in raw;
  if (isNew) return raw as Article;
  const timeStatus = LEGACY_TIME[raw.status] || raw.timeStatus || 'dang-dien-ra';
  const migrated: Article = {
    id: raw.id, slug: raw.slug, title: raw.title, excerpt: raw.excerpt,
    category: LEGACY_CATEGORY[raw.category] || raw.category || 'khac',
    timeStatus,
    startDate: raw.startDate ?? (timeStatus === 'mo-quanh-nam' ? null : '2026-12-01'),
    endDate: raw.endDate ?? (timeStatus === 'mo-quanh-nam' ? null : '2026-12-31'),
    costType: LEGACY_COST[raw.cost] || raw.costType || 'mien-phi',
    priceNote: raw.priceNote || raw.ticket || { vi: '', en: '' },
    district: raw.district || '', address: raw.address || '',
    lat: raw.lat ?? ARTICLE_COORDS[raw.slug]?.[0] ?? null,
    lng: raw.lng ?? ARTICLE_COORDS[raw.slug]?.[1] ?? null,
    openingHours: raw.openingHours || raw.hours || { vi: '', en: '' },
    dates: raw.dates || '', schedule: raw.schedule || { vi: '', en: '' },
    heroImage: raw.heroImage || raw.cover || '',
    gallery: Array.isArray(raw.gallery) ? raw.gallery : [],
    articleSections: [
      { heading: SECTION_HEADINGS[0], body: splitParas(raw.overview) },
      { heading: SECTION_HEADINGS[1], body: splitParas(raw.highlights) },
      { heading: SECTION_HEADINGS[2], body: splitParas(raw.experience) },
      { heading: SECTION_HEADINGS[3], body: splitParas(raw.tips) },
    ],
    visitorTips: splitParas(raw.tips),
    tags: raw.tags || [], author: raw.author || 'Chấm Toạ Độ', updatedAt: raw.updatedAt || '',
    createdAt: raw.createdAt || Date.now(), views: raw.views || 0,
    featured: raw.featured, mapsUrl: raw.mapsUrl || '', sourceUrl: raw.sourceUrl,
  };
  const ov = LEGACY_DATE_OVERRIDES[raw.slug];
  if (ov) Object.assign(migrated, ov);
  return migrated;
}
function migrateStore(p: StoreData): StoreData {
  const d = defaultSettings();
  p.articles = (p.articles || []).map(migrateArticle);
  p.settings = { ...d, ...(p.settings || {}), weekIds: p.settings?.weekIds || [] };
  // retire banned legacy copy from saved settings
  const bannedFooter = (s: any) => String(s?.vi || '').includes('Tạp chí') || String(s?.en || '').toLowerCase().includes('magazine');
  if (bannedFooter(p.settings.footerAbout)) p.settings.footerAbout = d.footerAbout;
  const bannedCta = (s: any) => /cuối tuần|weekend/i.test(String(s?.vi || '') + String(s?.en || ''));
  if (bannedCta(p.settings.ctaExplore)) p.settings.ctaExplore = d.ctaExplore;
  // replace untouched legacy hero defaults with the [CTĐ26] handbook copy
  const LEGACY_HERO: Record<string, { vi: string; en: string }> = {
    heroHeadline: { vi: 'Chấm Toạ Độ — Bản đồ bảo tàng & trải nghiệm văn hoá Hà Nội', en: 'Cham Toa Do — Hanoi Museum & Cultural Experience Map' },
    heroSubtitle: { vi: 'Tổng hợp thông tin bảo tàng, lịch triển lãm mới nhất và những không gian nghệ thuật — giải trí đáng ghé thăm tại Thủ đô.', en: 'Museums, the latest exhibition calendar and art & leisure spaces worth visiting in the capital — all in one elegant guide.' },
  };
  for (const k of Object.keys(LEGACY_HERO) as (keyof typeof LEGACY_HERO)[]) {
    const cur: any = (p.settings as any)[k];
    if (cur && (cur.vi === LEGACY_HERO[k].vi || cur.en === LEGACY_HERO[k].en)) (p.settings as any)[k] = (d as any)[k];
  }
  if (!Array.isArray(p.fanPosts)) p.fanPosts = seedStore().fanPosts;
  if (!Array.isArray(p.photoEssays)) p.photoEssays = [];
  if (!p.announcement) p.announcement = seedStore().announcement;
  p.version = 3;
  return p;
}

function load(): StoreData {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StoreData;
      if (parsed && Array.isArray(parsed.articles) && parsed.articles.length) {
        cache = migrateStore(parsed); return cache;
      }
    }
  } catch { /* fall through to seed */ }
  cache = seedStore();
  try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* private mode */ }
  return cache;
}
function save(pushCloud = true) {
  try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* quota */ }
  listeners.forEach((l) => l());
  if (pushCloud && cloudEnabled()) scheduleCloudPush();
}
let pushTimer: number | undefined;
function scheduleCloudPush() {
  window.clearTimeout(pushTimer);
  pushTimer = window.setTimeout(() => { if (cache) pushStoreRow(cache).catch(() => { /* offline/RLS */ }); }, 700);
}
/** Replace the in-memory store (used when cloud data arrives on boot). */
export function replaceStore(data: StoreData) {
  cache = migrateStore(JSON.parse(JSON.stringify(data)));
  save(false);
}
/** Cloud boot: pull the shared store if configured; seed it once an admin is signed in. */
export async function initCloud(): Promise<void> {
  if (!cloudEnabled()) return;
  try {
    const remote = await fetchStoreRow();
    if (remote) { replaceStore(remote); return; }
    const token = await getAccessToken();
    if (token) await pushStoreRow(load());
  } catch { /* offline — local data keeps the site working */ }
}
export function subscribe(l: Listener) { listeners.add(l); return () => { listeners.delete(l); }; }
export function getStore(): StoreData { return load(); }

export function upsertArticle(a: Article) {
  const s = load(); const i = s.articles.findIndex((x) => x.id === a.id);
  if (i >= 0) s.articles[i] = a; else s.articles.unshift(a);
  cache = { ...s }; save();
}
export function deleteArticle(id: string) {
  const s = load(); cache = { ...s, articles: s.articles.filter((a) => a.id !== id) }; save();
}
export function upsertEssay(e: PhotoEssay) {
  const s = load(); const i = s.photoEssays.findIndex((x) => x.id === e.id);
  if (i >= 0) s.photoEssays[i] = e; else s.photoEssays.unshift(e);
  cache = { ...s }; save();
}
export function deleteEssay(id: string) {
  const s = load(); cache = { ...s, photoEssays: s.photoEssays.filter((x) => x.id !== id) }; save();
}
export function setAnnouncement(patch: Partial<StoreData['announcement']>) {
  const s = load(); cache = { ...s, announcement: { ...s.announcement, ...patch } }; save();
}
export function setSettings(patch: Partial<SiteSettings>) {
  const s = load(); cache = { ...s, settings: { ...s.settings, ...patch } }; save();
}
/** make exactly one article the hero featured story */
export function setFeatured(id: string) {
  const s = load(); cache = { ...s, articles: s.articles.map((a) => ({ ...a, featured: a.id === id })) }; save();
}
export function saveFanPosts(posts: FanPost[]) {
  const s = load(); cache = { ...s, fanPosts: posts }; save();
}
export function upsertFanPost(p: FanPost) {
  const s = load(); const i = s.fanPosts.findIndex((x) => x.id === p.id);
  const posts = [...s.fanPosts]; if (i >= 0) posts[i] = p; else posts.unshift(p);
  cache = { ...s, fanPosts: posts }; save();
}
export function deleteFanPost(id: string) {
  const s = load(); cache = { ...s, fanPosts: s.fanPosts.filter((x) => x.id !== id) }; save();
}
export function resetToSeed() { cache = seedStore(); save(); }
export function exportJSON(): string { return JSON.stringify(load(), null, 2); }
export function importJSON(json: string): boolean {
  try {
    const p = JSON.parse(json) as StoreData;
    if (!p || !Array.isArray(p.articles)) return false;
    cache = migrateStore(p); save(); return true;
  } catch { return false; }
}

/* ------- bookmarks ------- */
export function getBookmarks(): string[] {
  try { const v = JSON.parse(localStorage.getItem(BOOKMARK_KEY) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
}
export function setBookmarks(ids: string[]) { try { localStorage.setItem(BOOKMARK_KEY, JSON.stringify(ids)); } catch {} }

/* ------- event submissions (local demo inbox) ------- */
export interface Submission { name: string; time: string; location: string; source: string; at: string; category?: string; cost?: string; }
export function getSubmissions(): Submission[] {
  try { const v = JSON.parse(localStorage.getItem(SUBMISSIONS_KEY) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
}
export function addSubmission(s: Submission) {
  const all = [s, ...getSubmissions()]; try { localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(all)); } catch {}
  if (cloudEnabled()) insertSubmission({ id: 'ev' + Date.now(), kind: 'event', status: 'pending', payload: s }).catch(() => {});
}

/* ------- article contributions (visitor posts awaiting admin approval) ------- */
const CONTRIB_KEY = 'chamtoado.contribs.v1';
export interface Contribution {
  id: string;
  kind: 'article';
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  contactName?: string;
  contactEmail?: string;
  article: Article;
}
const contribListeners = new Set<() => void>();
export function subscribeContribs(l: () => void) { contribListeners.add(l); return () => { contribListeners.delete(l); }; }
function notifyContribs() { contribListeners.forEach((l) => l()); }
export function getContributions(): Contribution[] {
  try { const v = JSON.parse(localStorage.getItem(CONTRIB_KEY) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
}
function saveContribs(list: Contribution[]) {
  try { localStorage.setItem(CONTRIB_KEY, JSON.stringify(list)); } catch { /* quota */ }
  notifyContribs();
}
export function addContribution(c: Contribution) {
  saveContribs([c, ...getContributions()]);
  if (cloudEnabled()) insertSubmission({ id: c.id, kind: 'article', status: c.status, payload: c }).catch(() => {});
}
export function setContributionStatus(id: string, status: Contribution['status']) {
  saveContribs(getContributions().map((c) => (c.id === id ? { ...c, status } : c)));
  if (cloudEnabled()) updateSubmissionStatus(id, status).catch(() => {});
}
/** contributions stored in the cloud (admin session required) */
export async function fetchCloudContributions(): Promise<Contribution[]> {
  if (!cloudEnabled()) return [];
  const rows = await fetchSubmissions();
  return rows
    .filter((r) => r.kind === 'article' && r.payload && typeof r.payload === 'object')
    .map((r) => ({ ...(r.payload as Contribution), status: (r.status as Contribution['status']) || 'pending' }));
}

/* ------- client-side image compression for admin uploads ------- */
export function fileToCompressedDataUrl(file: File, maxW = 1400, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, maxW / img.naturalWidth);
      const c = document.createElement('canvas');
      c.width = Math.round(img.naturalWidth * scale); c.height = Math.round(img.naturalHeight * scale);
      const ctx = c.getContext('2d'); if (!ctx) { URL.revokeObjectURL(url); reject(new Error('canvas')); return; }
      ctx.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      resolve(c.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('image')); };
    img.src = url;
  });
}
