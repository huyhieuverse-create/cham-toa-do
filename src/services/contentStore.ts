import type { StoreData, Article, CommunityReview, ReviewComment, PhotoEssay, FanPost, SiteSettings, FbSyncSettings } from '../types';
import { seedStore, defaultSettings } from '../data/seed';
import { DOC_ARTICLES } from '../data/docArticles';
import { cloudEnabled, fetchArticleViews, fetchStoreRow, pushStoreRow, insertSubmission, fetchSubmissions, updateSubmissionStatus, getAccessToken, incrementArticleView } from './supabase';
import { ARTICLE_COORDS } from '../data/geo';

/**
 * contentStore — single persistence boundary.
 * Today: localStorage. Tomorrow: swap load/save internals for Supabase/Firebase
 * (same exported API) without touching any UI component.
 */
const KEY = 'chamtoado.store.v1';
const BOOKMARK_KEY = 'chamtoado.bookmarks.v1';
const SUBMISSIONS_KEY = 'chamtoado.submissions.v1';
const REVIEWS_LOCAL_KEY = 'chamtoado.reviews.v1';
const REVIEW_COMMENTS_LOCAL_KEY = 'chamtoado.review_comments.v1';
const REAL_VIEWS_KEY = 'chamtoado.real_views.v1';
const VIEWED_SESSION_KEY = 'chamtoado.viewed_slugs.v1';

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
  const freshSeed = seedStore();
  p.articles = (p.articles || []).map(migrateArticle);
  p.settings = { ...d, ...(p.settings || {}), weekIds: p.settings?.weekIds || [] };
  // retire banned legacy copy from saved settings
  const bannedFooter = (s: any) => String(s?.vi || '').includes('Tạp chí') || String(s?.en || '').toLowerCase().includes('magazine');
  if (bannedFooter(p.settings.footerAbout)) p.settings.footerAbout = d.footerAbout;
  const bannedCta = (s: any) => /cuối tuần|weekend/i.test(String(s?.vi || '') + String(s?.en || ''));
  if (bannedCta(p.settings.ctaExplore)) p.settings.ctaExplore = d.ctaExplore;
  // replace untouched legacy hero/copy defaults with clean comma-based v4 copy
  const LEGACY_SETTINGS: Record<string, string[]> = {
    heroHeadline: [
      'Chấm Toạ Độ — Bản đồ bảo tàng & trải nghiệm văn hoá Hà Nội',
      'Chấm Toạ Độ — Cẩm nang số du lịch văn hoá Hà Nội',
      'CHẤM TOẠ ĐỘ, CẨM NANG SỐ DU LỊCH VĂN HOÁ HÀ NỘI',
      'Cham Toa Do — Hanoi Museum & Cultural Experience Map',
      'CHAM TOA DO, DIGITAL CULTURAL HANDBOOK FOR HANOI',
    ],
    heroSubtitle: [
      'Tổng hợp thông tin bảo tàng, lịch triển lãm mới nhất và những không gian nghệ thuật — giải trí đáng ghé thăm tại Thủ đô.',
      'Museums, the latest exhibition calendar and art & leisure spaces worth visiting in the capital — all in one elegant guide.',
    ],
    photoEssaysTitle: [
      'Bộ ảnh & Góc nhìn',
      'Photo Essays & Views',
    ],
    photoEssaysSub: [
      'Những visual story về kiến trúc bảo tàng, không gian triển lãm và góc Hà Nội đẹp nhất — nhấp để xem trọn bộ ảnh.',
      'Những visual story về kiến trúc bảo tàng, không gian triển lãm và góc Hà Nội đẹp nhất, nhấp để xem trọn bộ ảnh.',
      'Visual stories of museum architecture, exhibition spaces and Hanoi’s most beautiful corners — click to open the full gallery.',
      'Visual stories of museum architecture, exhibition spaces and Hanoi’s most beautiful corners, click to open the full gallery.',
    ],
    fanSub: [
      'Khoảnh khắc văn hoá Hà Nội trên fanpage — qua ống kính cộng đồng yêu Thủ đô.',
      'Hanoi cultural moments on our fanpage — through the lens of a community that loves the capital.',
    ],
    footerAbout: [
      'Cẩm nang số du lịch văn hoá Hà Nội — đồng hành cùng bạn khám phá bảo tàng, triển lãm, workshop và các sự kiện văn hoá đặc sắc. Chạm một toạ độ, mở một câu chuyện.',
      'A digital cultural tourism handbook for Hanoi — guiding you through museums, exhibitions, workshops, and vibrant cultural events. Pin a coordinate, unlock a story.',
    ],
  };
  for (const k of Object.keys(LEGACY_SETTINGS)) {
    const cur: any = (p.settings as any)[k];
    if (cur && (LEGACY_SETTINGS[k].includes(cur.vi) || LEGACY_SETTINGS[k].includes(cur.en))) {
      (p.settings as any)[k] = (d as any)[k];
    }
  }
  if (!Array.isArray(p.fanPosts)) p.fanPosts = [];
  if (!Array.isArray(p.photoEssays)) p.photoEssays = [];
  if (!p.announcement) p.announcement = freshSeed.announcement;
  if (!p.fbSync) p.fbSync = { autoSync: false, mode: 'draft', lastSyncedAt: null };
  // Merge seeded / store reviews with any locally submitted visitor reviews & comments
  const baseReviews = Array.isArray(p.reviews) ? p.reviews : (freshSeed.reviews || []);
  const localReviews = getLocalReviews();
  const localCommentsMap = getLocalReviewComments();
  const seenRev = new Set<string>();
  p.reviews = [...localReviews, ...baseReviews]
    .filter((r) => {
      if (!r || !r.id || seenRev.has(r.id)) return false;
      seenRev.add(r.id);
      return true;
    })
    .map((r) => {
      const mergedComments = mergeComments(r.comments || [], localCommentsMap[r.id] || []);
      return mergedComments.length ? { ...r, comments: mergedComments } : r;
    })
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));

  if ((p.version || 0) < 4) {
    // #14: remove legacy seeded placeholder photo essays while keeping any custom user-created essays
    const legacyEssayIds = new Set(['pe1', 'pe2', 'pe3', 'pe4', 'pe5', 'pe6']);
    p.photoEssays = p.photoEssays.filter((e) => !legacyEssayIds.has(e.id));

    // #15: remove legacy fabricated fanpage posts while keeping any admin-curated real posts
    const legacyFanIds = new Set(['fan1', 'fan2', 'fan3', 'fan4', 'fan5', 'fan6', 'fan7', 'fan8']);
    p.fanPosts = p.fanPosts.filter((f) => !legacyFanIds.has(f.id));

    // #8: remove legacy fictional cultural event and merge in newly researched Oct 2026–Jan 2027 events
    p.articles = p.articles.filter((a) => a.slug !== 'hoi-nghi-am-nhac-pho-co');
    const existingSlugs = new Set(p.articles.map((a) => a.slug));
    const newCulturalEvents = freshSeed.articles.filter((a) => a.category === 'su-kien-van-hoa' && !existingSlugs.has(a.slug));
    p.articles = [...p.articles, ...newCulturalEvents];

    // update tour-dem-van-mieu dates/timeStatus if still on legacy placeholder text
    p.articles = p.articles.map((a) => {
      if (a.slug === 'tour-dem-van-mieu' && a.dates === 'Các tối cuối tuần') {
        return { ...a, category: 'su-kien-van-hoa', timeStatus: 'dang-dien-ra', startDate: '2026-12-16', endDate: '2026-12-30', dates: '16/12 – 30/12/2026' };
      }
      return a;
    });

    // #13: replace legacy default announcement with dash-free version
    if (p.announcement.textVi === 'Triển lãm nghệ thuật tại VCCA mở cửa miễn phí — Tour đêm Văn Miếu cuối tuần còn vé, đặt sớm kẻo hết!') {
      p.announcement = freshSeed.announcement;
    }
  }

  // Clean legacy " — " separators inside original seeded article titles/excerpts
  const LEGACY_SEED_SLUGS = new Set([
    'bao-tang-ha-noi', 'bao-tang-ho-chi-minh', 'bao-tang-my-thuat-viet-nam',
    'vcca-tri-en-lam-nghe-thuat', 'tour-dem-van-mieu', 'bao-tang-lich-su-quoc-gia',
    'bao-tang-dan-toc-hoc', 'nha-tu-hoa-lo', 'trung-tam-22-hang-buom',
    'manzi-art-space', 'complex-01', 'workshop-gom-tay-ho', 'bao-tang-phu-nu',
    'workshop-tranh-hang-trong', 'trien-lam-heritage-space', 'bao-tang-lich-su-quan-su',
    'khong-gian-checkpoint',
  ]);
  const cleanDash = (s: string) => s.replace(/\s*—\s*/g, ', ');
  p.articles = p.articles.map((a) => {
    if (!LEGACY_SEED_SLUGS.has(a.slug)) return a;
    if (!String(a.title?.vi || '').includes('—') && !String(a.title?.en || '').includes('—') && !String(a.excerpt?.vi || '').includes('—') && !String(a.excerpt?.en || '').includes('—')) return a;
    return {
      ...a,
      title: { vi: cleanDash(a.title.vi), en: cleanDash(a.title.en) },
      excerpt: { vi: cleanDash(a.excerpt.vi), en: cleanDash(a.excerpt.en) },
    };
  });

  if ((p.version || 0) < 5) {
    // Remove legacy fake/seeded view counts; real counts live in article_views (Supabase) / REAL_VIEWS_KEY.
    p.articles = p.articles.map((a) => ({ ...a, views: 0 }));
  }

  if ((p.version || 0) < 6) {
    // Import all 34 curated articles (text, headings & real inline photos) from the Google Doc.
    const docBySlug = new Map(DOC_ARTICLES.map((a) => [a.slug, { ...a, views: 0 }]));
    const updated = p.articles.map((a) => {
      const doc = docBySlug.get(a.slug);
      if (!doc) return a;
      docBySlug.delete(a.slug);
      return { ...doc, views: a.views || 0 };
    });
    p.articles = [...docBySlug.values(), ...updated];
  }

  // Heal known dead (404) Unsplash URLs and replace museum stock placeholders with official assets
  const DEAD_UNSPLASH_FIX: Record<string, string> = {
    'photo-1565060169194-19fabf63012c': 'assets/articles/bt-lsqg-official.jpg',
    'photo-1481253127861-534498909948': 'assets/articles/bt-lsqg-official.jpg',
    'photo-1557672172-298b5152cfdd': 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1400&auto=format&fit=crop',
  };
  const MUSEUM_OFFICIAL_FIX: Record<string, { src: string; caption: string; match: RegExp }> = {
    'bao-tang-my-thuat-viet-nam': {
      src: 'assets/articles/bt-mtvn-official.jpg',
      caption: 'Bảo tàng Mỹ thuật Việt Nam – Tranh sơn mài “Phong cảnh” của Nguyễn Gia Trí (Ảnh: Bảo tàng Mỹ thuật Việt Nam / vnfam.vn)',
      match: /images\.unsplash\.com/i,
    },
    'bao-tang-lich-su-quoc-gia': {
      src: 'assets/articles/bt-lsqg-official.jpg',
      caption: 'Bảo tàng Lịch sử Quốc gia tại số 1 Tràng Tiền, Hà Nội (Ảnh: Wikimedia Commons / tư liệu kiến trúc)',
      match: /images\.unsplash\.com/i,
    },
  };
  const repairImgUrl = (url: string): string => {
    if (!url) return url;
    for (const [deadId, replacement] of Object.entries(DEAD_UNSPLASH_FIX)) {
      if (url.includes(deadId)) return replacement;
    }
    return url;
  };
  p.articles = p.articles.map((a) => {
    const mfix = MUSEUM_OFFICIAL_FIX[a.slug];
    if (mfix && mfix.match.test(a.heroImage || '')) {
      return {
        ...a,
        heroImage: mfix.src,
        heroOrientation: 'landscape',
        gallery: (a.gallery || []).length
          ? a.gallery.map((g, i) => (i === 0 && mfix.match.test(g.src || '') ? { ...g, src: mfix.src, caption: mfix.caption, orientation: 'landscape' } : g))
          : [{ src: mfix.src, caption: mfix.caption, orientation: 'landscape' }],
      };
    }
    const nextHero = repairImgUrl(a.heroImage);
    let galleryChanged = false;
    const nextGallery = (a.gallery || []).map((g) => {
      const nextSrc = repairImgUrl(g.src);
      if (nextSrc !== g.src) { galleryChanged = true; return { ...g, src: nextSrc }; }
      return g;
    });
    if (nextHero === a.heroImage && !galleryChanged) return a;
    return { ...a, heroImage: nextHero, gallery: nextGallery };
  });

  p.version = 6;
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
export type CloudSyncState = 'idle' | 'saving' | 'saved' | 'error';
let syncState: CloudSyncState = 'idle';
const syncListeners = new Set<Listener>();
function setSyncState(next: CloudSyncState) {
  syncState = next;
  syncListeners.forEach((l) => l());
}
export function getSyncState(): CloudSyncState { return syncState; }
export function subscribeSync(l: Listener) { syncListeners.add(l); return () => { syncListeners.delete(l); }; }

let pushTimer: number | undefined;
let pushInFlight: Promise<boolean> | null = null;
let pushDirty = false;
let unloadBound = false;

export function isCloudPushInFlight(): boolean {
  return !!pushInFlight || pushDirty || pushTimer !== undefined;
}
function ensureUnloadGuard() {
  if (unloadBound || typeof window === 'undefined') return;
  unloadBound = true;
  window.addEventListener('beforeunload', (e) => {
    if (pushInFlight || pushDirty) {
      e.preventDefault();
      e.returnValue = '';
    }
  });
}

function scheduleCloudPush() {
  ensureUnloadGuard();
  pushDirty = true;
  setSyncState('saving');
  window.clearTimeout(pushTimer);
  pushTimer = window.setTimeout(() => {
    pushTimer = undefined;
    void flushCloudPush();
  }, 700);
}
/** Serialized, immediate flush to Supabase (zero debounce wait, prevents out-of-order overwrites). */
export async function flushCloudPush(): Promise<boolean> {
  ensureUnloadGuard();
  window.clearTimeout(pushTimer);
  pushTimer = undefined;
  if (!cloudEnabled()) return true;
  pushDirty = true;
  if (pushInFlight) {
    return pushInFlight;
  }
  pushInFlight = (async () => {
    let lastOk = true;
    setSyncState('saving');
    while (pushDirty) {
      pushDirty = false;
      const snapshot = load();
      try {
        lastOk = await pushStoreRow(snapshot);
      } catch {
        lastOk = false;
      }
      if (!lastOk) break;
    }
    setSyncState(lastOk ? 'saved' : 'error');
    pushInFlight = null;
    return lastOk;
  })();
  return pushInFlight;
}
/** Reload in-memory cache from localStorage (used for cross-tab storage events). */
export function syncFromLocalStorage(): void {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as StoreData;
    if (parsed && Array.isArray(parsed.articles) && parsed.articles.length) {
      cache = migrateStore(parsed);
      listeners.forEach((l) => l());
    }
  } catch { /* ignore */ }
}
/** Replace the in-memory store (used when cloud data arrives on boot). */
export function replaceStore(data: StoreData) {
  cache = migrateStore(JSON.parse(JSON.stringify(data)));
  save(false);
}
/** Cloud boot: pull the shared store if configured; seed it once an admin is signed in. */
export async function initCloud(): Promise<void> {
  if (!cloudEnabled()) return;
  void syncArticleViewsFromCloud();
  if (isCloudPushInFlight()) return;
  try {
    const remote = await fetchStoreRow();
    if (isCloudPushInFlight()) return; // never clobber a local edit/delete started during fetch
    if (remote) { replaceStore(remote); return; }
    const token = await getAccessToken();
    if (token) await pushStoreRow(load());
  } catch { /* offline — local data keeps the site working */ }
}

/* ------- real visitor view counter (zero fake/seeded counts) ------- */
let cloudViewsMap: Record<string, number> | null = null;
let cloudViewsChecked = false;
const viewListeners = new Set<Listener>();
function notifyViews() { viewListeners.forEach((l) => l()); }
export function subscribeViews(l: Listener) { viewListeners.add(l); return () => { viewListeners.delete(l); }; }
export function hasCloudViewCounter(): boolean { return cloudViewsMap !== null; }
export function hasCheckedCloudViewCounter(): boolean { return cloudViewsChecked; }

function getLocalRealViews(): Record<string, number> {
  try {
    const raw = JSON.parse(localStorage.getItem(REAL_VIEWS_KEY) || '{}');
    return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  } catch {
    return {};
  }
}
function setLocalRealViews(map: Record<string, number>) {
  try { localStorage.setItem(REAL_VIEWS_KEY, JSON.stringify(map)); } catch { /* quota */ }
}
function getViewedSessionSlugs(): Set<string> {
  try {
    const arr = JSON.parse(sessionStorage.getItem(VIEWED_SESSION_KEY) || '[]');
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}
function markViewedInSession(slug: string) {
  const s = getViewedSessionSlugs();
  s.add(slug);
  try { sessionStorage.setItem(VIEWED_SESSION_KEY, JSON.stringify([...s])); } catch { /* ignore */ }
}

export async function syncArticleViewsFromCloud(): Promise<void> {
  if (!cloudEnabled()) {
    cloudViewsChecked = true;
    notifyViews();
    return;
  }
  const map = await fetchArticleViews();
  cloudViewsChecked = true;
  if (map !== null) {
    cloudViewsMap = map;
    notifyViews();
  } else {
    notifyViews();
  }
}

export function getArticleViews(slug: string): number {
  if (!slug) return 0;
  if (cloudViewsMap !== null) {
    return Math.max(0, Number(cloudViewsMap[slug]) || 0);
  }
  return Math.max(0, Number(getLocalRealViews()[slug]) || 0);
}

/**
 * Record 1 real view per session per article slug (prevents React StrictMode double-counting & F5 spam).
 * Uses atomic Supabase RPC when `article_views` is installed, else localStorage real-visit fallback.
 */
export async function recordArticleView(slug: string): Promise<number> {
  if (!slug) return 0;
  const viewed = getViewedSessionSlugs();
  if (viewed.has(slug)) {
    return getArticleViews(slug);
  }
  markViewedInSession(slug);

  if (cloudEnabled()) {
    const cloudCount = await incrementArticleView(slug);
    if (cloudCount !== null) {
      cloudViewsMap = { ...(cloudViewsMap || {}), [slug]: cloudCount };
      cloudViewsChecked = true;
      notifyViews();
      return cloudCount;
    }
  }

  const local = getLocalRealViews();
  const nextCount = Math.max(0, Number(local[slug]) || 0) + 1;
  local[slug] = nextCount;
  setLocalRealViews(local);
  notifyViews();
  return nextCount;
}
export function subscribe(l: Listener) { listeners.add(l); return () => { listeners.delete(l); }; }
export function getStore(): StoreData { return load(); }

export function upsertArticle(a: Article) {
  const s = load();
  const i = s.articles.findIndex((x) => x.id === a.id);
  const articles = i >= 0 ? s.articles.map((x, idx) => (idx === i ? a : x)) : [a, ...s.articles];
  cache = { ...s, articles };
  save();
}
export function deleteArticle(id: string) {
  const s = load(); cache = { ...s, articles: s.articles.filter((a) => a.id !== id) }; save();
}
export function upsertEssay(e: PhotoEssay) {
  const s = load();
  const i = s.photoEssays.findIndex((x) => x.id === e.id);
  const photoEssays = i >= 0 ? s.photoEssays.map((x, idx) => (idx === i ? e : x)) : [e, ...s.photoEssays];
  cache = { ...s, photoEssays };
  save();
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
export function setFbSyncSettings(patch: Partial<FbSyncSettings>) {
  const s = load();
  const prev: FbSyncSettings = s.fbSync || { autoSync: false, mode: 'draft', lastSyncedAt: null };
  cache = { ...s, fbSync: { ...prev, ...patch } };
  save();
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

/* ------- community reviews ------- */
export function getLocalReviewComments(): Record<string, ReviewComment[]> {
  try {
    const v = JSON.parse(localStorage.getItem(REVIEW_COMMENTS_LOCAL_KEY) || '{}');
    return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  } catch {
    return {};
  }
}
function mergeComments(a: ReviewComment[], b: ReviewComment[]): ReviewComment[] {
  const seen = new Set<string>();
  return [...a, ...b]
    .filter((c) => {
      if (!c || !c.id || seen.has(c.id)) return false;
      seen.add(c.id);
      return true;
    })
    .sort((x, y) => String(x.createdAt).localeCompare(String(y.createdAt)));
}
export function addReviewComment(reviewId: string, comment: ReviewComment) {
  const map = getLocalReviewComments();
  const existingLocal = Array.isArray(map[reviewId]) ? map[reviewId] : [];
  map[reviewId] = mergeComments(existingLocal, [comment]);
  try { localStorage.setItem(REVIEW_COMMENTS_LOCAL_KEY, JSON.stringify(map)); } catch { /* quota */ }

  const s = load();
  const nextReviews = (s.reviews || []).map((r) =>
    r.id === reviewId ? { ...r, comments: mergeComments(r.comments || [], [comment]) } : r,
  );
  cache = { ...s, reviews: nextReviews };
  save();

  if (cloudEnabled()) {
    insertSubmission({
      id: comment.id,
      kind: 'review_comment',
      status: 'pending',
      payload: { reviewId, comment },
    }).catch(() => {});
  }
}
export function getLocalReviews(): CommunityReview[] {
  try {
    const v = JSON.parse(localStorage.getItem(REVIEWS_LOCAL_KEY) || '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
export function addCommunityReview(review: CommunityReview) {
  const local = [review, ...getLocalReviews().filter((r) => r.id !== review.id)];
  try { localStorage.setItem(REVIEWS_LOCAL_KEY, JSON.stringify(local)); } catch { /* quota */ }
  const s = load();
  const merged = [review, ...(s.reviews || []).filter((r) => r.id !== review.id)];
  cache = { ...s, reviews: merged };
  save();
  if (cloudEnabled()) {
    insertSubmission({ id: review.id, kind: 'review', status: 'pending', payload: review }).catch(() => {});
  }
}
export function deleteCommunityReview(id: string) {
  const local = getLocalReviews().filter((r) => r.id !== id);
  try { localStorage.setItem(REVIEWS_LOCAL_KEY, JSON.stringify(local)); } catch { /* quota */ }
  const s = load();
  cache = { ...s, reviews: (s.reviews || []).filter((r) => r.id !== id) };
  save();
}
export function upsertCommunityReview(review: CommunityReview) {
  const s = load();
  const list = s.reviews || [];
  const i = list.findIndex((r) => r.id === review.id);
  const next = i >= 0 ? list.map((r, idx) => (idx === i ? review : r)) : [review, ...list];
  cache = { ...s, reviews: next.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt))) };
  save();
}
export async function fetchCloudReviewSubmissions(): Promise<{ id: string; status: 'pending' | 'approved' | 'rejected'; createdAt: string; review: CommunityReview }[]> {
  if (!cloudEnabled()) return [];
  const rows = await fetchSubmissions({ kinds: ['review'], limit: 100 });
  return rows
    .filter((r) => r.kind === 'review' && r.payload && typeof r.payload === 'object')
    .map((r) => ({
      id: r.id,
      status: (r.status as 'pending' | 'approved' | 'rejected') || 'pending',
      createdAt: r.created_at,
      review: r.payload as CommunityReview,
    }));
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
let cloudContribsCache: Contribution[] = [];
let cloudContribsLoaded = false;

export function subscribeContribs(l: () => void) { contribListeners.add(l); return () => { contribListeners.delete(l); }; }
function notifyContribs() { contribListeners.forEach((l) => l()); }
export function getContributions(): Contribution[] {
  try { const v = JSON.parse(localStorage.getItem(CONTRIB_KEY) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; }
}
function mergeContributions(localList: Contribution[], cloudList: Contribution[]): Contribution[] {
  const byId = new Map<string, Contribution>();
  localList.forEach((c) => { if (c?.id) byId.set(c.id, c); });
  cloudList.forEach((c) => { if (c?.id) byId.set(c.id, c); });
  return [...byId.values()].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
}
export function getMergedContributions(): Contribution[] {
  return mergeContributions(getContributions(), cloudContribsCache);
}
export function hasLoadedCloudContributions(): boolean {
  return cloudContribsLoaded;
}
function saveContribs(list: Contribution[]) {
  try { localStorage.setItem(CONTRIB_KEY, JSON.stringify(list)); } catch { /* quota */ }
  notifyContribs();
}
export function addContribution(c: Contribution) {
  saveContribs([c, ...getContributions()]);
  if (cloudEnabled()) insertSubmission({ id: c.id, kind: 'article', status: c.status, payload: c }).catch(() => {});
}
export async function setContributionStatus(id: string, status: Contribution['status']): Promise<boolean> {
  cloudContribsCache = cloudContribsCache.map((c) => (c.id === id ? { ...c, status } : c));
  saveContribs(getContributions().map((c) => (c.id === id ? { ...c, status } : c)));
  if (cloudEnabled()) {
    try { return await updateSubmissionStatus(id, status); } catch { return false; }
  }
  return true;
}
export function updateContributionArticle(id: string, article: Article) {
  cloudContribsCache = cloudContribsCache.map((c) => (c.id === id ? { ...c, article } : c));
  saveContribs(getContributions().map((c) => (c.id === id ? { ...c, article } : c)));
}
/** contributions stored in the cloud (admin session required) */
export async function fetchCloudContributions(): Promise<Contribution[]> {
  if (!cloudEnabled()) return getMergedContributions();
  const rows = await fetchSubmissions({ kinds: ['article'], limit: 150 });
  cloudContribsCache = rows
    .filter((r) => r.kind === 'article' && r.payload && typeof r.payload === 'object')
    .map((r) => ({ ...(r.payload as Contribution), status: (r.status as Contribution['status']) || 'pending' }));
  cloudContribsLoaded = true;
  notifyContribs();
  return getMergedContributions();
}
/** Single combined request for Admin queue tab (articles + reviews) */
export async function fetchAdminQueueData(): Promise<{
  contribs: Contribution[];
  reviews: { id: string; status: 'pending' | 'approved' | 'rejected'; createdAt: string; review: CommunityReview }[];
}> {
  if (!cloudEnabled()) return { contribs: getMergedContributions(), reviews: [] };
  const rows = await fetchSubmissions({ kinds: ['article', 'review'], limit: 150 });
  cloudContribsCache = rows
    .filter((r) => r.kind === 'article' && r.payload && typeof r.payload === 'object')
    .map((r) => ({ ...(r.payload as Contribution), status: (r.status as Contribution['status']) || 'pending' }));
  cloudContribsLoaded = true;
  notifyContribs();
  const reviews = rows
    .filter((r) => r.kind === 'review' && r.payload && typeof r.payload === 'object')
    .map((r) => ({
      id: r.id,
      status: (r.status as 'pending' | 'approved' | 'rejected') || 'pending',
      createdAt: r.created_at,
      review: r.payload as CommunityReview,
    }));
  return { contribs: getMergedContributions(), reviews };
}
/** Facebook post drafts synced into `submissions` (kind='fb_post') awaiting admin approval */
export async function fetchCloudFbDrafts(): Promise<{ id: string; status: 'pending' | 'approved' | 'rejected'; createdAt: string; post: FanPost }[]> {
  if (!cloudEnabled()) return [];
  const rows = await fetchSubmissions({ kinds: ['fb_post'], limit: 100 });
  return rows
    .filter((r) => r.kind === 'fb_post' && r.payload && typeof r.payload === 'object')
    .map((r) => ({
      id: r.id,
      status: (r.status as 'pending' | 'approved' | 'rejected') || 'pending',
      createdAt: r.created_at,
      post: r.payload as FanPost,
    }));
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
