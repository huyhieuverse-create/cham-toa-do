import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUp, Camera, Check, ChevronLeft, Copy, Download, ExternalLink, Facebook, FileJson, Lock, LogOut, Plus, RefreshCw, RotateCcw, Save, Search, Trash2, Undo2, Upload, Webhook, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t, loc, CATEGORY_LABELS, TIME_LABELS, COST_LABELS } from '../i18n';
import type { Article, CategoryKey, CommunityReview, PhotoEssay, FanPost } from '../types';
import { CATEGORIES, DISTRICTS, COSTS, TIMES } from '../components/FilterBar';
import { deleteArticle, deleteCommunityReview, deleteEssay, deleteFanPost, exportJSON, fetchAdminQueueData, fetchCloudFbDrafts, fileToCompressedDataUrl, flushCloudPush, getArticleViews, getMergedContributions, getSubmissions, getSyncState, hasCheckedCloudViewCounter, hasCloudViewCounter, hasLoadedCloudContributions, importJSON, replaceStore, resetToSeed, saveFanPosts, setAnnouncement, setContributionStatus, setFbSyncSettings, setFeatured, setSettings, subscribeContribs, subscribeSync, subscribeViews, updateContributionArticle, upsertArticle, upsertCommunityReview, upsertEssay, upsertFanPost, type CloudSyncState } from '../services/contentStore';
import type { Contribution } from '../services/contentStore';
import { FB_PAGE_ID, FB_PAGE_URL, getWebhookEndpointUrl, triggerFacebookSync, type FbDraftRow } from '../services/fbSync';
import { updateSubmissionStatus } from '../services/supabase';
import { SafeImage, Wordmark } from '../components/Logo';
import ArticleEditor from './ArticleEditor';

export const ADMIN_PASSWORD = 'chamtoado2026'; // demo password — documented in README, change before production

const slugify = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'bai-viet';
const L = (vi = '', en = '') => ({ vi, en });
const inp = "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[13.5px] outline-none focus:border-accent focus:ring-2 focus:ring-accentLight/30";
const lbl = "mb-1 block text-[11px] font-bold uppercase tracking-wider text-primary";

function blankArticle(): Article {
  const now = new Date();
  return {
    id: 'a' + Date.now(), slug: 'bai-viet-moi', title: L(), excerpt: L(), category: 'khac',
    timeStatus: 'dang-dien-ra', startDate: null, endDate: null, costType: 'mien-phi', district: 'Hoàn Kiếm', address: '',
    openingHours: L('08:00 – 17:00', '8:00 AM – 5:00 PM'), priceNote: L('Miễn phí tham quan', 'Free admission'),
    schedule: L('', ''), dates: '', heroImage: '', gallery: [],
    articleSections: [0, 1, 2, 3].map(() => ({ heading: L(), body: [] })),
    visitorTips: [],
    tags: [], author: 'Chấm Toạ Độ', updatedAt: now.toLocaleDateString('vi-VN'), createdAt: Date.now(),
    views: 0, featured: false, mapsUrl: 'https://www.google.com/maps/search/?api=1&query=H%C3%A0+N%E1%BB%99i', sourceUrl: '',
  };
}

export default function Admin({ onExitToPreview }: { onExitToPreview?: () => void }) {
  const { lang, showToast, store, setLang, cloud, supaUser, supaLogin, supaLogout } = useApp();
  const [authed, setAuthed] = useState(() => { try { return sessionStorage.getItem('chamtoado.admin') === '1'; } catch { return false; } });
  const [pass, setPass] = useState('');
  const [email, setEmail] = useState('');
  const [contribs, setContribs] = useState<Contribution[]>(() => getMergedContributions());
  const [adminUndoStack, setAdminUndoStack] = useState<{ label: string; undo: () => Promise<void> | void }[]>([]);
  const pushAdminUndo = (label: string, undo: () => Promise<void> | void) => {
    setAdminUndoStack((prev) => [{ label, undo }, ...prev].slice(0, 30));
  };
  const runAdminUndo = async () => {
    const [top, ...rest] = adminUndoStack;
    if (!top) return;
    setAdminUndoStack(rest);
    try {
      await top.undo();
      showToast(`${lang === 'vi' ? 'Đã hoàn tác: ' : 'Undone: '}${top.label}`);
    } catch {
      showToast(lang === 'vi' ? 'Không thể hoàn tác thao tác này' : 'Could not undo this action');
    }
  };
  const [queueLoading, setQueueLoading] = useState(false);
  const [savingArticle, setSavingArticle] = useState(false);
  const [syncState, setSyncState] = useState<CloudSyncState>(() => getSyncState());
  const [, setViewsTick] = useState(0);
  useEffect(() => subscribeSync(() => setSyncState(getSyncState())), []);
  useEffect(() => subscribeViews(() => setViewsTick((n) => n + 1)), []);
  const syncOrWarn = async (okMsg: string) => {
    const ok = await flushCloudPush();
    if (!ok && cloud) {
      showToast(lang === 'vi' ? 'Chưa lưu được lên cloud (kiểm tra đăng nhập / mạng) — bấm “Lỗi lưu cloud” ở góc trên để thử lại!' : 'Cloud sync failed — click Retry');
      return false;
    }
    showToast(okMsg);
    return true;
  };
  const [editingContribId, setEditingContribId] = useState<string | null>(null);
  const [queueCat, setQueueCat] = useState<'' | CategoryKey>('');
  const [queueSearch, setQueueSearch] = useState('');
  const [articleCat, setArticleCat] = useState<'' | CategoryKey>('');
  const [articleSearch, setArticleSearch] = useState('');
  const [expandedContrib, setExpandedContrib] = useState<string | null>(null);
  const [tab, setTab] = useState<'articles' | 'essays' | 'fan' | 'fbSync' | 'queue' | 'settings' | 'announce' | 'data'>('articles');
  const [fbSyncing, setFbSyncing] = useState(false);
  const [fbMessage, setFbMessage] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [fbDrafts, setFbDrafts] = useState<FbDraftRow[]>([]);
  const [cloudReviews, setCloudReviews] = useState<{ id: string; status: 'pending' | 'approved' | 'rejected'; createdAt: string; review: CommunityReview }[]>([]);
  const [copiedWebhook, setCopiedWebhook] = useState(false);
  const [draft, setDraft] = useState<Article | null>(null);
  const [essayDraft, setEssayDraft] = useState<PhotoEssay | null>(null);
  const [ann, setAnn] = useState({ ...store.announcement });
  const [fanDraft, setFanDraft] = useState<FanPost | null>(null);
  const [settingsDraft, setSettingsDraft] = useState(() => JSON.parse(JSON.stringify(store.settings)));
  const fileRef = useRef<HTMLInputElement>(null);
  const galleryFileRef = useRef<HTMLInputElement>(null);
  const importRef = useRef<HTMLInputElement>(null);
  const queueFetchInFlight = useRef(false);
  const submissions = useMemo(() => getSubmissions(), [tab]);

  const loadQueue = async (showSpinner = false) => {
    if (!cloud || !supaUser || queueFetchInFlight.current) return;
    queueFetchInFlight.current = true;
    if (showSpinner) setQueueLoading(true);
    try {
      const { contribs: merged, reviews } = await fetchAdminQueueData();
      setContribs(merged);
      setCloudReviews(reviews);
    } catch {
      /* keep cached data */
    } finally {
      queueFetchInFlight.current = false;
      setQueueLoading(false);
    }
  };

  useEffect(() => subscribeContribs(() => setContribs(getMergedContributions())), []);
  useEffect(() => {
    if (!cloud || !supaUser) return;
    loadQueue(!hasLoadedCloudContributions());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cloud, supaUser]);
  useEffect(() => {
    if (tab !== 'queue' || !cloud || !supaUser) return;
    loadQueue(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  // Global Ctrl+Z undo for Admin actions when not inside ArticleEditor or text fields
  useEffect(() => {
    if (draft) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      const mod = e.ctrlKey || e.metaKey;
      if (!mod || e.shiftKey || e.key.toLowerCase() !== 'z') return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toUpperCase();
      if (tag === 'INPUT' || tag === 'TEXTAREA' || target?.isContentEditable || target?.closest('[contenteditable="true"]')) return;
      if (adminUndoStack.length === 0) return;
      e.preventDefault();
      runAdminUndo();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draft, adminUndoStack]);

  const reloadFbDrafts = () => {
    if (!cloud || !supaUser) return;
    fetchCloudFbDrafts().then(setFbDrafts).catch(() => {});
  };
  useEffect(() => {
    if (tab === 'fbSync' && cloud && supaUser) reloadFbDrafts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, cloud, supaUser]);

  const fbSyncCfg = store.fbSync || { autoSync: false, mode: 'draft' as const, lastSyncedAt: null };
  const webhookUrl = getWebhookEndpointUrl();

  const runFbSyncNow = async () => {
    setFbSyncing(true);
    setFbMessage(null);
    const res = await triggerFacebookSync(fbSyncCfg.mode, 10);
    setFbSyncing(false);
    if (!res.ok) {
      setFbMessage({ kind: 'err', text: res.error || 'Đồng bộ Facebook thất bại.' });
      showToast(res.error || 'Đồng bộ Facebook thất bại');
      return;
    }
    if (res.storeData) replaceStore(res.storeData);
    const msg = `Đồng bộ xong (${res.mode === 'publish' ? 'đăng ngay' : 'lưu Chờ duyệt'}): ${res.synced ?? 0} bài mới, ${res.skipped ?? 0} bài trùng đã bỏ qua.`;
    setFbMessage({ kind: 'ok', text: msg });
    showToast(msg);
    if (res.mode === 'draft') reloadFbDrafts();
  };

  const approveFbDraft = async (row: FbDraftRow) => {
    const pid = row.post.facebookPostId;
    const dup = pid && store.fanPosts.some((fp) => fp.facebookPostId === pid || fp.id === row.id);
    if (!dup) {
      upsertFanPost(row.post);
      await flushCloudPush();
    }
    if (cloud) await updateSubmissionStatus(row.id, 'approved').catch(() => {});
    setFbDrafts((prev) => prev.map((x) => (x.id === row.id ? { ...x, status: 'approved' } : x)));
    showToast(dup ? 'Bài viết đã tồn tại (bỏ qua trùng lặp)' : 'Đã duyệt & đăng lên Fanpage Feed');
  };

  const rejectFbDraft = async (row: FbDraftRow) => {
    if (cloud) await updateSubmissionStatus(row.id, 'rejected').catch(() => {});
    setFbDrafts((prev) => prev.map((x) => (x.id === row.id ? { ...x, status: 'rejected' } : x)));
    showToast('Đã từ chối bản nháp Facebook');
  };

  const pendingFbDrafts = fbDrafts.filter((d) => d.status === 'pending');

  const pendingContribs = contribs.filter((c) => c.status === 'pending');
  const pendingCount = pendingContribs.length;
  const effectiveAuthed = cloud ? !!supaUser : authed;

  if (!effectiveAuthed) {
    return (
      <main className="mx-auto max-w-md px-4 py-20">
        <div className="rounded-3xl border border-line bg-white p-8 shadow-card text-center">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white"><Lock size={24} /></span>
          <h1 className="mt-4 font-serif text-[26px] font-bold text-primary">{t(lang, 'adminTitle')}</h1>
          <p className="mt-1.5 text-[13px] text-meta">CHẤM TOẠ ĐỘ · /admin</p>
          <form className="mt-6 space-y-3" onSubmit={async (e) => {
            e.preventDefault();
            if (cloud) {
              const r = await supaLogin(email.trim(), pass);
              if (!r.ok) showToast(r.error || t(lang, 'wrongPass'));
              return;
            }
            if (pass === ADMIN_PASSWORD) { setAuthed(true); try { sessionStorage.setItem('chamtoado.admin', '1'); } catch {} }
            else showToast(t(lang, 'wrongPass'));
          }}>
            {cloud && <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email admin" className={inp + ' text-center'} autoFocus />}
            <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder={t(lang, 'password')} className={inp + ' text-center'} autoFocus={!cloud} />
            <button className="w-full rounded-full bg-primary text-white py-3 text-[14px] font-semibold hover:bg-accent transition-colors">{t(lang, 'login')}</button>
          </form>
          <p className="mt-4 rounded-xl bg-beige border border-line px-4 py-2.5 text-[12px] text-meta">{cloud
            ? (lang === 'vi' ? `Đăng nhập bằng tài khoản Supabase Auth${supaUser ? '' : ''}.` : 'Sign in with your Supabase Auth account.')
            : <>{lang === 'vi' ? 'Đăng nhập bằng mật khẩu demo của dự án (ghi trong README).' : 'Sign in with the project demo password (see README).'}</>}</p>
          {onExitToPreview && (
            <button type="button" onClick={onExitToPreview} className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-5 py-2 text-[12.5px] font-semibold text-primaryDark hover:border-primary transition-colors">
              <ChevronLeft size={14} /> {lang === 'vi' ? 'Xem giao diện trang chủ' : 'Preview homepage'}
            </button>
          )}
        </div>
      </main>
    );
  }

  const logout = () => { if (cloud) { supaLogout(); return; } setAuthed(false); try { sessionStorage.removeItem('chamtoado.admin'); } catch {} };
  const saveArticle = async () => {
    if (!draft || savingArticle) return;
    if (!draft.title.vi.trim()) { showToast(lang === 'vi' ? 'Nhập tiêu đề tiếng Việt trước' : 'Enter the Vietnamese title first'); return; }
    setSavingArticle(true);
    try {
      const clean: Article = { ...draft, slug: draft.slug || slugify(draft.title.vi), updatedAt: new Date().toLocaleDateString('vi-VN') };
      if (!clean.heroImage && clean.gallery[0]) clean.heroImage = clean.gallery[0].src;
      if (!clean.gallery.length && clean.heroImage) clean.gallery = [{ src: clean.heroImage, caption: 'Ảnh bìa' }];
      upsertArticle(clean); if (clean.featured) setFeatured(clean.id);
      const pendingId = editingContribId || contribs.find((c) => c.article.id === clean.id && c.status === 'pending')?.id;
      const fromQueue = !!editingContribId;
      setEditingContribId(null);
      const cloudOk = await flushCloudPush();
      if (pendingId) {
        const statusOk = await setContributionStatus(pendingId, 'approved');
        setDraft(null);
        if (fromQueue) setTab('queue');
        if ((!cloudOk || !statusOk) && cloud) {
          showToast(lang === 'vi' ? 'Đã đăng bài tạm tại máy, nhưng đồng bộ cloud chưa thành công — kiểm tra đăng nhập Admin!' : 'Published locally, cloud sync failed');
          return;
        }
        showToast(lang === 'vi' ? 'Đã duyệt và cập nhật ngay lên trang' : 'Approved and published');
        return;
      }
      setDraft(null);
      if (!cloudOk && cloud) {
        showToast(lang === 'vi' ? 'Đã lưu tạm tại máy, nhưng đồng bộ cloud thất bại — kiểm tra phiên đăng nhập Admin!' : 'Saved locally, cloud sync failed');
        return;
      }
      showToast(lang === 'vi' ? 'Đã lưu & cập nhật ngay lên trang' : 'Saved & updated immediately');
    } finally {
      setSavingArticle(false);
    }
  };
  const onCoverFile = async (f: File | undefined) => { if (!f || !draft) return; const url = await fileToCompressedDataUrl(f); setDraft({ ...draft, heroImage: url }); };
  const onFanFile = async (f: File | undefined) => { if (!f || !fanDraft) return; const url = await fileToCompressedDataUrl(f); setFanDraft({ ...fanDraft, image: url }); };
  const moveFan = async (i: number, dir: -1 | 1) => {
    const prevPosts = [...store.fanPosts];
    const posts = [...store.fanPosts]; const j = i + dir; if (j < 0 || j >= posts.length) return;
    [posts[i], posts[j]] = [posts[j], posts[i]];
    pushAdminUndo('sắp xếp Fanpage Feed', async () => { saveFanPosts(prevPosts); await flushCloudPush(); });
    saveFanPosts(posts);
    await syncOrWarn(lang === 'vi' ? 'Đã đổi thứ tự Fanpage Feed' : 'Reordered');
  };
  const onGalleryFiles = async (files: FileList | null) => {
    if (!files || !draft) return;
    const imgs = await Promise.all([...files].slice(0, 8).map(async (f) => ({ src: await fileToCompressedDataUrl(f), caption: '' })));
    setDraft({ ...draft, gallery: [...draft.gallery, ...imgs] });
  };
  const downloadExport = () => {
    const blob = new Blob([exportJSON()], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'cham-toa-do-content.json'; a.click(); URL.revokeObjectURL(a.href);
    showToast(t(lang, 'exported'));
  };
  const doImport = async (f: File | undefined) => {
    if (!f) return;
    const ok = importJSON(await f.text());
    if (!ok) { showToast(lang === 'vi' ? 'File JSON không hợp lệ' : 'Invalid JSON file'); return; }
    await syncOrWarn(t(lang, 'imported'));
  };

  const tabBtn = (k: typeof tab, label: string) => (
    <button onClick={() => { setTab(k); setDraft(null); setEditingContribId(null); setEssayDraft(null); setFanDraft(null); if (k === 'announce') setAnn({ ...store.announcement }); if (k === 'settings') setSettingsDraft(JSON.parse(JSON.stringify(store.settings))); }} aria-pressed={tab === k}
      className={`rounded-full px-4 py-2.5 text-[13px] font-semibold transition-colors ${tab === k ? 'bg-primary text-white' : 'bg-white border border-line text-primary hover:border-accent'}`}>{label}</button>
  );

  const catPill = (active: boolean, label: string, count: number, onClick: () => void) => (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] font-semibold transition-colors ${active ? 'bg-primaryAccessible text-white shadow-card' : 'bg-white border border-line text-primaryDark hover:border-primary'}`}>
      <span>{label}</span>
      <span className={`rounded-full px-1.5 py-0.5 text-[10.5px] font-bold tabular ${active ? 'bg-white/20 text-white' : 'bg-beige text-meta'}`}>{count}</span>
    </button>
  );

  const filteredArticles = useMemo(() => {
    const q = articleSearch.trim().toLowerCase();
    return store.articles.filter((a) => {
      if (articleCat && a.category !== articleCat) return false;
      if (!q) return true;
      return `${a.title.vi} ${a.title.en} ${a.district} ${a.address} ${a.slug}`.toLowerCase().includes(q);
    });
  }, [store.articles, articleCat, articleSearch]);

  const filteredPendingContribs = useMemo(() => {
    const q = queueSearch.trim().toLowerCase();
    return pendingContribs.filter((c) => {
      if (queueCat && c.article.category !== queueCat) return false;
      if (!q) return true;
      return `${c.article.title.vi} ${c.article.district} ${c.article.address} ${c.contactName || ''} ${c.contactEmail || ''}`.toLowerCase().includes(q);
    });
  }, [pendingContribs, queueCat, queueSearch]);

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8 pb-24">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Wordmark lang={lang} />
        <div className="flex items-center gap-2">
          <div className="flex items-center border border-line bg-white rounded-full p-0.5 text-[12px] font-bold">
            <button onClick={() => setLang('vi')} className={`px-2.5 py-1 rounded-full ${lang === 'vi' ? 'bg-primary text-white' : 'text-meta'}`}>VI</button>
            <button onClick={() => setLang('en')} className={`px-2.5 py-1 rounded-full ${lang === 'en' ? 'bg-primary text-white' : 'text-meta'}`}>EN</button>
          </div>
          {cloud && syncState === 'saving' && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/70 bg-beige px-3 py-1.5 text-[12px] font-semibold text-primaryDark">
              <RefreshCw size={13} className="animate-spin text-primary" /> {lang === 'vi' ? 'Đang lưu cloud…' : 'Saving…'}
            </span>
          )}
          {cloud && syncState === 'saved' && (
            <span className="inline-flex items-center gap-1 rounded-full border border-sage/70 bg-[#CCFBF1] px-3 py-1.5 text-[12px] font-semibold text-[#0F766E]">
              <Check size={13} /> {lang === 'vi' ? 'Đã lưu cloud' : 'Saved'}
            </span>
          )}
          {cloud && syncState === 'error' && (
            <button type="button" onClick={() => void syncOrWarn(lang === 'vi' ? 'Đã đồng bộ lại lên cloud' : 'Synced to cloud')}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-1.5 text-[12px] font-semibold text-[#991B1B] hover:bg-[#FEE2E2]">
              <RefreshCw size={13} /> {lang === 'vi' ? 'Lỗi lưu cloud — Thử lại' : 'Sync failed — Retry'}
            </button>
          )}
          {adminUndoStack.length > 0 && !draft && (
            <button type="button" onClick={runAdminUndo}
              title={`${lang === 'vi' ? 'Hoàn tác' : 'Undo'}: ${adminUndoStack[0].label} (Ctrl+Z)`}
              className="inline-flex items-center gap-1.5 rounded-full border border-sage/70 bg-white px-4 py-2 text-[12.5px] font-semibold text-primaryDark hover:border-primary">
              <Undo2 size={14} /> <span className="hidden sm:inline">{lang === 'vi' ? 'Hoàn tác' : 'Undo'}</span>
            </button>
          )}
          {onExitToPreview ? (
            <button type="button" onClick={onExitToPreview} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-[12.5px] font-semibold text-primary hover:border-accent"><ChevronLeft size={14} /> {lang === 'vi' ? 'Xem giao diện trang chủ' : 'Homepage preview'}</button>
          ) : (
            <Link to="/" className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-[12.5px] font-semibold text-primary hover:border-accent"><ChevronLeft size={14} /> {t(lang, 'backHome')}</Link>
          )}
          <button onClick={logout} className="inline-flex items-center gap-1.5 rounded-full bg-ink text-white px-4 py-2 text-[12.5px] font-semibold hover:bg-primary"><LogOut size={14} /> {t(lang, 'logout')}</button>
        </div>
      </div>

      <h1 className="mt-8 font-serif text-[30px] font-bold text-primary">{t(lang, 'adminTitle')}</h1>
      <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl">
        {[[String(store.articles.length), t(lang, 'totalArticles')], [String(store.photoEssays.length), t(lang, 'essays')], [String(store.articles.filter((a) => a.featured).length), t(lang, 'featuredLbl')], [String(pendingCount), lang === 'vi' ? 'Chờ duyệt' : 'Pending review']].map(([n, l]) => (
          <div key={l} className="rounded-2xl border border-line bg-white p-4 text-center shadow-card">
            <p className="font-serif text-[26px] font-bold text-primary tabular">{n}</p>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-meta">{l}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {tabBtn('articles', lang === 'vi' ? 'Bài viết' : 'Articles')}
        {tabBtn('queue', `${lang === 'vi' ? 'Chờ duyệt' : 'Review queue'} (${pendingCount})`)}
        {tabBtn('essays', t(lang, 'photoEssaysTitle'))}
        {tabBtn('fan', 'Fanpage Feed')}
        {tabBtn('fbSync', `${lang === 'vi' ? 'Đồng bộ Facebook' : 'Facebook Sync'}${pendingFbDrafts.length ? ` (${pendingFbDrafts.length})` : ''}`)}
        {tabBtn('settings', lang === 'vi' ? 'Trang chủ & Giao diện' : 'Homepage & Interface')}
        {tabBtn('announce', t(lang, 'announcementMgr'))}
        {tabBtn('data', lang === 'vi' ? 'Dữ liệu & Sự kiện gửi về' : 'Data & Submissions')}
      </div>

      {tab === 'articles' && !draft && (
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button onClick={() => { setEditingContribId(null); setDraft(blankArticle()); }} className="inline-flex items-center gap-2 rounded-full bg-primary text-white px-6 py-3 text-[14px] font-semibold hover:bg-accent transition-colors"><Plus size={16} /> {t(lang, 'createNew')}</button>
            <label className="relative w-full sm:w-72">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-meta pointer-events-none" />
              <input value={articleSearch} onChange={(e) => setArticleSearch(e.target.value)} placeholder={lang === 'vi' ? 'Tìm tiêu đề, quận, slug…' : 'Search title, district, slug…'}
                className="w-full rounded-full border border-line bg-white pl-9 pr-4 py-2 text-[13px] outline-none focus:border-accent focus:ring-2 focus:ring-accentLight/30" />
            </label>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {catPill(articleCat === '', t(lang, 'all'), store.articles.length, () => setArticleCat(''))}
            {CATEGORIES.map((cat) => (
              <span key={cat}>
                {catPill(articleCat === cat, CATEGORY_LABELS[cat][lang], store.articles.filter((a) => a.category === cat).length, () => setArticleCat(cat))}
              </span>
            ))}
          </div>
          {cloud && hasCheckedCloudViewCounter() && !hasCloudViewCounter() && (
            <p className="mt-3 rounded-xl border border-line bg-beige px-4 py-2.5 text-[12px] text-meta">
              {lang === 'vi'
                ? 'Đã bỏ toàn bộ lượt xem ảo. Hiện lượt xem đang đếm theo từng thiết bị (bắt đầu từ 0). Để đếm lượt xem thật dùng chung mọi thiết bị, chạy file supabase/article_views.sql trong Supabase SQL Editor 1 lần là xong.'
                : 'Seeded fake views removed. Run supabase/article_views.sql once in Supabase SQL Editor to enable shared cross-device real view counting.'}
            </p>
          )}
          <div className="mt-5 space-y-3">
            {filteredArticles.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-line bg-white py-10 text-center text-[13.5px] text-meta">
                {lang === 'vi' ? 'Không có bài viết nào khớp bộ lọc.' : 'No articles match your filter.'}
                {(articleCat || articleSearch) && (
                  <button type="button" onClick={() => { setArticleCat(''); setArticleSearch(''); }} className="ml-2 font-semibold text-primary underline underline-offset-2">{t(lang, 'reset')}</button>
                )}
              </div>
            ) : filteredArticles.map((a) => (
              <div key={a.id} className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl border border-line bg-white p-3.5 shadow-card">
                <div className="w-full sm:w-[110px] h-[70px] shrink-0 rounded-xl overflow-hidden border border-line"><SafeImage src={a.heroImage} alt="" className="w-full h-full object-cover" ratioClass="aspect-[4/3]" /></div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-[16.5px] font-bold truncate">{loc(lang, a.title)}</p>
                  <p className="text-[12px] text-meta">{CATEGORY_LABELS[a.category]?.[lang]} · {a.district} · {TIME_LABELS[a.timeStatus]?.[lang]} · /{a.slug} · {getArticleViews(a.slug).toLocaleString('vi-VN')} views</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => { setEditingContribId(null); setDraft(JSON.parse(JSON.stringify(a))); }} className="rounded-full border border-line bg-white px-4 py-2 text-[12.5px] font-semibold text-primary hover:border-accent">{t(lang, 'edit')}</button>
                  <button onClick={async () => {
                    if (!window.confirm(t(lang, 'confirmDel'))) return;
                    const backup = JSON.parse(JSON.stringify(a));
                    deleteArticle(a.id);
                    pushAdminUndo(`xoá bài “${a.title.vi}”`, async () => { upsertArticle(backup); await flushCloudPush(); });
                    await syncOrWarn(lang === 'vi' ? 'Đã xoá & lưu cloud (Ctrl+Z để hoàn tác)' : 'Deleted');
                  }} className="rounded-full border border-line bg-white px-4 py-2 text-[12.5px] font-semibold text-primaryDark hover:border-primaryDark inline-flex items-center gap-1"><Trash2 size={13} />{t(lang, 'del')}</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'articles' && draft && (
        <ArticleEditor draft={draft} onChange={setDraft} onSave={saveArticle} saving={savingArticle} onCancel={() => {
          const returnToQueue = !!editingContribId;
          setEditingContribId(null);
          setDraft(null);
          if (returnToQueue) setTab('queue');
        }} />
      )}

      {tab === 'essays' && !essayDraft && (
        <div className="mt-6">
          <button onClick={() => setEssayDraft({ id: 'pe' + Date.now(), slug: 'bo-anh-moi', title: L(), excerpt: L(), cover: '', gallery: [], location: 'Hoàn Kiếm', author: 'Chấm Toạ Độ', date: new Date().toLocaleDateString('vi-VN'), tags: [] })}
            className="inline-flex items-center gap-2 rounded-full bg-primary text-white px-6 py-3 text-[14px] font-semibold hover:bg-accent"><Plus size={16} /> {lang === 'vi' ? 'Tạo bộ ảnh mới' : 'Create photo essay'}</button>
          <div className="mt-5 space-y-3">
            {store.photoEssays.map((e) => (
              <div key={e.id} className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl border border-line bg-white p-3.5 shadow-card">
                <div className="w-full sm:w-[110px] h-[70px] shrink-0 rounded-xl overflow-hidden border border-line"><SafeImage src={e.cover} alt="" className="w-full h-full object-cover" ratioClass="aspect-[4/3]" /></div>
                <div className="flex-1 min-w-0"><p className="font-serif text-[16.5px] font-bold truncate">{loc(lang, e.title)}</p><p className="text-[12px] text-meta">{e.location} · {e.gallery.length} {lang === 'vi' ? 'ảnh' : 'photos'} · /bo-anh</p></div>
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => setEssayDraft(JSON.parse(JSON.stringify(e)))} className="rounded-full border border-line bg-white px-4 py-2 text-[12.5px] font-semibold text-primary hover:border-accent">{t(lang, 'edit')}</button>
                  <button onClick={async () => {
                    if (!window.confirm(t(lang, 'confirmDel'))) return;
                    const backup = JSON.parse(JSON.stringify(e));
                    deleteEssay(e.id);
                    pushAdminUndo(`xoá bộ ảnh “${e.title.vi}”`, async () => { upsertEssay(backup); await flushCloudPush(); });
                    await syncOrWarn(lang === 'vi' ? 'Đã xoá & lưu cloud (Ctrl+Z để hoàn tác)' : 'Deleted');
                  }} className="rounded-full border border-line bg-white px-4 py-2 text-[12.5px] font-semibold text-primaryDark hover:border-primaryDark inline-flex items-center gap-1"><Trash2 size={13} />{t(lang, 'del')}</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'essays' && essayDraft && (
        <div className="mt-6 rounded-3xl border border-line bg-white p-5 sm:p-7 shadow-card">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-serif text-[22px] font-bold text-primary">{t(lang, 'edit')}</h2>
            <div className="flex gap-2">
              <button onClick={() => setEssayDraft(null)} className="rounded-full border border-line px-5 py-2.5 text-[13px] font-semibold text-meta">{t(lang, 'cancel')}</button>
              <button onClick={async () => { if (!essayDraft.title.vi.trim()) { showToast('Nhập tiêu đề'); return; } upsertEssay({ ...essayDraft, slug: essayDraft.slug || slugify(essayDraft.title.vi) }); setEssayDraft(null); await syncOrWarn(lang === 'vi' ? 'Đã lưu bộ ảnh lên cloud' : 'Saved'); }} className="inline-flex items-center gap-2 rounded-full bg-primary text-white px-6 py-2.5 text-[13px] font-semibold hover:bg-accent"><Save size={15} /> {t(lang, 'save')}</button>
            </div>
          </div>
          <div className="mt-5 grid md:grid-cols-2 gap-4">
            <label className="block"><span className={lbl}>{t(lang, 'titleVi')} *</span><input className={inp} value={essayDraft.title.vi} onChange={(e) => setEssayDraft({ ...essayDraft, title: { ...essayDraft.title, vi: e.target.value }, slug: slugify(e.target.value) })} /></label>
            <label className="block"><span className={lbl}>{t(lang, 'titleEn')}</span><input className={inp} value={essayDraft.title.en} onChange={(e) => setEssayDraft({ ...essayDraft, title: { ...essayDraft.title, en: e.target.value } })} /></label>
            <label className="block"><span className={lbl}>{t(lang, 'coverUrl')}</span><input className={inp} value={essayDraft.cover} onChange={(e) => setEssayDraft({ ...essayDraft, cover: e.target.value })} /></label>
            <label className="block"><span className={lbl}>{lang === 'vi' ? 'Địa điểm' : 'Location'}</span><input className={inp} value={essayDraft.location} onChange={(e) => setEssayDraft({ ...essayDraft, location: e.target.value })} /></label>
            <label className="block"><span className={lbl}>{lang === 'vi' ? 'Tóm tắt (VI)' : 'Excerpt (VI)'}</span><textarea rows={3} className={inp} value={essayDraft.excerpt.vi} onChange={(e) => setEssayDraft({ ...essayDraft, excerpt: { ...essayDraft.excerpt, vi: e.target.value } })} /></label>
            <label className="block"><span className={lbl}>{lang === 'vi' ? 'Tóm tắt (EN)' : 'Excerpt (EN)'}</span><textarea rows={3} className={inp} value={essayDraft.excerpt.en} onChange={(e) => setEssayDraft({ ...essayDraft, excerpt: { ...essayDraft.excerpt, en: e.target.value } })} /></label>
            <label className="block md:col-span-2"><span className={lbl}>{t(lang, 'galleryMgr')} — URL | Caption (mỗi dòng 1 ảnh)</span>
              <textarea rows={8} className={inp} value={essayDraft.gallery.map((g) => `${g.src.startsWith('data:') ? '[uploaded]' : g.src} | ${g.caption}`).join('\n')}
                onChange={(e) => setEssayDraft({ ...essayDraft, gallery: e.target.value.split('\n').filter(Boolean).map((line) => { const [src, caption] = line.split('|').map((s) => s.trim()); return { src: src || '', caption: caption || '' }; }) })} /></label>
            <label className="block md:col-span-2"><span className={lbl}>Tags (phẩy)</span><input className={inp} value={essayDraft.tags.join(', ')} onChange={(e) => setEssayDraft({ ...essayDraft, tags: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} /></label>
          </div>
        </div>
      )}

      {tab === 'fan' && !fanDraft && (
        <div className="mt-6">
          <button onClick={() => setFanDraft({ id: 'fan' + Date.now(), image: '', caption: L(), time: lang === 'vi' ? 'Vừa xong' : 'Just now', likes: '0', link: 'https://www.facebook.com/profile.php?id=61582685186613' })}
            className="inline-flex items-center gap-2 rounded-full bg-primary text-white px-6 py-3 text-[14px] font-semibold hover:bg-accent"><Plus size={16} /> {lang === 'vi' ? 'Thêm bài Fanpage mới' : 'Add fanpage post'}</button>
          <p className="mt-2 text-[12.5px] text-meta">{lang === 'vi' ? 'Thẻ Fanpage trên trang chủ hiển thị tối đa 8 bài đầu. Dùng mũi tên để sắp xếp thứ tự hiển thị.' : 'The homepage fanpage strip shows the first 8 posts. Use arrows to reorder.'}</p>
          <div className="mt-5 space-y-3">
            {store.fanPosts.map((p, i) => (
              <div key={p.id} className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl border border-line bg-white p-3.5 shadow-card">
                <div className="w-full sm:w-[76px] h-[76px] shrink-0 rounded-xl overflow-hidden border border-line"><SafeImage src={p.image} alt="" className="w-full h-full object-cover" ratioClass="aspect-square" /></div>
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] leading-snug line-clamp-2">{loc(lang, p.caption)}</p>
                  <p className="mt-1 text-[12px] text-meta">{p.time} · ♥ {p.likes}</p>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <button title="Lên" onClick={() => moveFan(i, -1)} className="p-2 rounded-lg border border-line text-primary hover:border-accent"><ArrowUp size={14} /></button>
                  <button title="Xuống" onClick={() => moveFan(i, 1)} className="p-2 rounded-lg border border-line text-primary hover:border-accent"><ArrowDown size={14} /></button>
                  <button onClick={() => setFanDraft(JSON.parse(JSON.stringify(p)))} className="rounded-full border border-line bg-white px-4 py-2 text-[12.5px] font-semibold text-primary hover:border-accent">{t(lang, 'edit')}</button>
                  <button onClick={async () => {
                    if (!window.confirm(t(lang, 'confirmDel'))) return;
                    const backup = JSON.parse(JSON.stringify(p));
                    deleteFanPost(p.id);
                    pushAdminUndo('xoá bài Fanpage', async () => { upsertFanPost(backup); await flushCloudPush(); });
                    await syncOrWarn(lang === 'vi' ? 'Đã xoá & lưu cloud (Ctrl+Z để hoàn tác)' : 'Deleted');
                  }} className="rounded-full border border-line bg-white px-4 py-2 text-[12.5px] font-semibold text-primaryDark hover:border-primaryDark inline-flex items-center gap-1"><Trash2 size={13} />{t(lang, 'del')}</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'fan' && fanDraft && (
        <div className="mt-6 rounded-3xl border border-line bg-white p-5 sm:p-7 shadow-card max-w-3xl">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-serif text-[22px] font-bold text-primary">{t(lang, 'edit')}</h2>
            <div className="flex gap-2">
              <button onClick={() => setFanDraft(null)} className="rounded-full border border-line px-5 py-2.5 text-[13px] font-semibold text-meta">{t(lang, 'cancel')}</button>
              <button onClick={async () => { if (!fanDraft.caption.vi.trim()) { showToast('Nhập chú thích (VI)'); return; } if (!fanDraft.image) { showToast(lang === 'vi' ? 'Thêm URL ảnh hoặc tải ảnh lên' : 'Add an image URL or upload'); return; } upsertFanPost(fanDraft); setFanDraft(null); await syncOrWarn(lang === 'vi' ? 'Đã lưu bài Fanpage lên cloud' : 'Saved'); }} className="inline-flex items-center gap-2 rounded-full bg-primary text-white px-6 py-2.5 text-[13px] font-semibold hover:bg-accent"><Save size={15} /> {t(lang, 'save')}</button>
            </div>
          </div>
          <div className="mt-5 grid sm:grid-cols-2 gap-4">
            <label className="block sm:col-span-2"><span className={lbl}>{lang === 'vi' ? 'URL ảnh (tỉ lệ 4:5 dọc đẹp nhất)' : 'Image URL (4:5 portrait works best)'}</span>
              <div className="flex gap-2">
                <input className={inp + ' flex-1'} value={fanDraft.image.startsWith('data:') ? '' : fanDraft.image} placeholder="https://…" onChange={(e) => setFanDraft({ ...fanDraft, image: e.target.value })} />
                <button onClick={() => galleryFileRef.current?.click()} className="inline-flex items-center gap-2 rounded-xl bg-white border border-line px-4 py-2.5 text-[13px] font-semibold text-primary hover:border-accent"><Upload size={15} /> {t(lang, 'upload')}</button>
                <input ref={galleryFileRef} type="file" accept="image/*" className="hidden" onChange={(e) => onFanFile(e.target.files?.[0])} />
              </div></label>
            {fanDraft.image && <div className="w-[130px] rounded-xl overflow-hidden border border-line sm:col-span-2"><SafeImage src={fanDraft.image} alt="" ratioClass="aspect-[4/5]" className="w-full h-full object-cover" /></div>}
            <label className="block"><span className={lbl}>{lang === 'vi' ? 'Chú thích (VI)' : 'Caption (VI)'}</span><textarea rows={3} className={inp} value={fanDraft.caption.vi} onChange={(e) => setFanDraft({ ...fanDraft, caption: { ...fanDraft.caption, vi: e.target.value } })} /></label>
            <label className="block"><span className={lbl}>{lang === 'vi' ? 'Chú thích (EN)' : 'Caption (EN)'}</span><textarea rows={3} className={inp} value={fanDraft.caption.en} onChange={(e) => setFanDraft({ ...fanDraft, caption: { ...fanDraft.caption, en: e.target.value } })} /></label>
            <label className="block"><span className={lbl}>{lang === 'vi' ? 'Thời gian hiển thị' : 'Displayed time'}</span><input className={inp} value={fanDraft.time} onChange={(e) => setFanDraft({ ...fanDraft, time: e.target.value })} placeholder="2 giờ trước" /></label>
            <label className="block"><span className={lbl}>Likes</span><input className={inp} value={fanDraft.likes} onChange={(e) => setFanDraft({ ...fanDraft, likes: e.target.value })} placeholder="1.2K" /></label>
            <label className="block sm:col-span-2"><span className={lbl}>Link bài viết (mặc định về Fanpage)</span><input className={inp} value={fanDraft.link} onChange={(e) => setFanDraft({ ...fanDraft, link: e.target.value })} /></label>
          </div>
        </div>
      )}

      {tab === 'fbSync' && (
        <div className="mt-6 space-y-6">
          <div className="rounded-3xl border border-line bg-white p-5 sm:p-7 shadow-card">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
                  <Facebook size={14} /> Meta Graph API v21.0
                </p>
                <h2 className="mt-1.5 font-serif text-[24px] font-bold text-primaryDark">Đồng bộ Facebook tự động</h2>
                <p className="mt-1 text-[13.5px] text-meta">
                  Fanpage đích: <a href={FB_PAGE_URL} target="_blank" rel="noreferrer" className="font-semibold text-primary underline underline-offset-2 inline-flex items-center gap-1">Chấm Toạ Độ (ID: {FB_PAGE_ID}) <ExternalLink size={12} /></a>
                </p>
              </div>
              <button
                type="button"
                onClick={runFbSyncNow}
                disabled={fbSyncing}
                className="inline-flex items-center gap-2 rounded-full bg-primaryAccessible text-white px-6 py-3 text-[13.5px] font-semibold hover:bg-primaryDark transition-colors disabled:opacity-60"
              >
                <RefreshCw size={15} className={fbSyncing ? 'animate-spin' : ''} />
                {fbSyncing ? 'Đang đồng bộ…' : 'Đồng bộ ngay'}
              </button>
            </div>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-line bg-beige p-4">
                <p className={lbl}>Chế độ xử lý bài mới</p>
                <div className="mt-2 flex rounded-full border border-line bg-white p-1" role="group" aria-label="Chế độ đồng bộ">
                  <button type="button" onClick={() => setFbSyncSettings({ mode: 'draft' })}
                    className={`flex-1 rounded-full px-3 py-2 text-[12.5px] font-bold transition-colors ${fbSyncCfg.mode === 'draft' ? 'bg-primaryAccessible text-white' : 'text-meta hover:text-primaryDark'}`}>
                    Lưu vào Chờ duyệt
                  </button>
                  <button type="button" onClick={() => setFbSyncSettings({ mode: 'publish' })}
                    className={`flex-1 rounded-full px-3 py-2 text-[12.5px] font-bold transition-colors ${fbSyncCfg.mode === 'publish' ? 'bg-primaryAccessible text-white' : 'text-meta hover:text-primaryDark'}`}>
                    Tự động đăng ngay
                  </button>
                </div>
                <p className="mt-2 text-[12px] text-meta">Mọi bài viết đều tự động chống trùng lặp theo <code>facebook_post_id</code>.</p>
              </div>

              <div className="rounded-2xl border border-line bg-beige p-4 flex flex-col justify-between">
                <label className="flex cursor-pointer items-center justify-between gap-3">
                  <div>
                    <p className="text-[13.5px] font-bold text-primaryDark">Bật Auto-Sync (Webhook / lịch tự động)</p>
                    <p className="text-[12px] text-meta">Khi tắt, bài mới từ webhook sẽ chỉ lưu bản nháp.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={fbSyncCfg.autoSync}
                    onChange={(e) => setFbSyncSettings({ autoSync: e.target.checked })}
                    className="h-5 w-5 accent-[#1F6B12] shrink-0"
                  />
                </label>
                <div className="mt-3 border-t border-line pt-2.5 text-[12px] text-meta">
                  <span>Lần đồng bộ gần nhất: </span>
                  <b className="text-primaryDark tabular">
                    {fbSyncCfg.lastSyncedAt ? new Date(fbSyncCfg.lastSyncedAt).toLocaleString('vi-VN') : 'Chưa đồng bộ lần nào'}
                  </b>
                </div>
              </div>
            </div>

            {fbMessage && (
              <div className={`mt-4 rounded-2xl border px-4 py-3 text-[13px] font-medium ${fbMessage.kind === 'ok' ? 'bg-[#CCFBF1] border-[#5EEAD4] text-[#0F766E]' : 'bg-[#FEF2F2] border-[#FCA5A5] text-[#991B1B]'}`}>
                {fbMessage.text}
              </div>
            )}
            {!fbMessage && fbSyncCfg.lastStatus && (
              <p className="mt-3 text-[12.5px] text-meta">{fbSyncCfg.lastStatus}</p>
            )}
          </div>

          <div className="rounded-3xl border border-line bg-white p-5 sm:p-7 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-serif text-[20px] font-bold text-primaryDark">
                Bản nháp Facebook chờ duyệt <span className="ml-1 inline-block rounded-full bg-primaryAccessible text-white text-[12px] font-sans font-bold px-2 py-0.5 tabular align-middle">{pendingFbDrafts.length}</span>
              </h3>
              <button type="button" onClick={reloadFbDrafts} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-beige px-4 py-2 text-[12px] font-semibold text-primaryDark hover:border-primary">
                <RefreshCw size={13} /> Tải lại
              </button>
            </div>
            {pendingFbDrafts.length === 0 ? (
              <p className="mt-4 rounded-2xl border border-dashed border-line bg-beige py-8 text-center text-[13px] text-meta">
                Chưa có bản nháp Facebook nào đang chờ duyệt.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {pendingFbDrafts.map((row) => (
                  <div key={row.id} className="flex flex-col sm:flex-row gap-4 rounded-2xl border border-line bg-beige p-4">
                    <div className="w-full sm:w-[96px] h-[96px] shrink-0 rounded-xl overflow-hidden border border-line bg-white">
                      {row.post.image ? <SafeImage src={row.post.image} alt="" className="w-full h-full object-cover" ratioClass="aspect-square" /> : <div className="h-full flex items-center justify-center text-[11px] text-meta">Không ảnh</div>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-primary">ID: {row.post.facebookPostId || row.id} · {row.post.time}</p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-ink line-clamp-3">{row.post.caption?.vi}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <a href={row.post.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-3.5 py-1.5 text-[12px] font-semibold text-primaryDark hover:border-primary">
                          Mở bài gốc <ExternalLink size={12} />
                        </a>
                        <button type="button" onClick={() => approveFbDraft(row)} className="rounded-full bg-primaryAccessible text-white px-4 py-1.5 text-[12px] font-semibold hover:bg-primaryDark">
                          Duyệt & đăng
                        </button>
                        <button type="button" onClick={() => rejectFbDraft(row)} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#991B1B] hover:border-[#FCA5A5]">
                          Từ chối
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-line bg-white p-5 sm:p-7 shadow-card">
            <h3 className="inline-flex items-center gap-2 font-serif text-[20px] font-bold text-primaryDark">
              <Webhook size={19} className="text-primary" /> Webhook dự phòng (n8n / Make)
            </h3>
            <p className="mt-1.5 text-[13px] text-meta">
              Dùng endpoint bảo mật bên dưới để đẩy bài mới từ n8n hoặc Make về hệ thống. Không lộ token Facebook ở phía trình duyệt.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <input readOnly className={inp + ' flex-1 font-mono !text-[12.5px] bg-beige'} value={webhookUrl || 'Chưa cấu hình VITE_SUPABASE_URL'} />
              {webhookUrl && (
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(webhookUrl).catch(() => {});
                    setCopiedWebhook(true);
                    window.setTimeout(() => setCopiedWebhook(false), 1800);
                    showToast('Đã sao chép URL Webhook');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-4 py-2.5 text-[12.5px] font-semibold text-primaryDark hover:border-primary"
                >
                  {copiedWebhook ? <Check size={14} /> : <Copy size={14} />} {copiedWebhook ? 'Đã chép' : 'Sao chép'}
                </button>
              )}
            </div>
            <div className="mt-3 rounded-2xl bg-beige border border-line p-4 text-[12px] font-mono text-ink/85 overflow-x-auto">
              <div>POST {webhookUrl || 'https://<project>.supabase.co/functions/v1/fb-sync?source=webhook'}</div>
              <div>Header: x-webhook-secret: &lt;ADMIN_WEBHOOK_SECRET&gt;</div>
              <div className="mt-2">{'Body: { "id": "61582685186613_123", "message": "Nội dung...", "full_picture": "https://...", "permalink_url": "https://www.facebook.com/...", "mode": "draft" }'}</div>
            </div>
          </div>
        </div>
      )}

      {tab === 'settings' && (
        <div className="mt-6 rounded-3xl border border-line bg-white p-5 sm:p-7 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-[22px] font-bold text-primary">{lang === 'vi' ? 'Chữ hiển thị trên trang chủ' : 'Homepage wording'}</h2>
              <p className="mt-1 text-[13px] text-meta">{lang === 'vi' ? 'Sửa xong nhấn Lưu — trang chủ cập nhật ngay. Để trống một ngôn ngữ sẽ dùng chữ mặc định.' : 'Edit then Save — the homepage updates instantly. Blank fields fall back to defaults.'}</p>
            </div>
            <button onClick={async () => {
              const prevSettings = JSON.parse(JSON.stringify(store.settings));
              setSettings(settingsDraft);
              pushAdminUndo('lưu cài đặt trang chủ', async () => { setSettings(prevSettings); setSettingsDraft(prevSettings); await flushCloudPush(); });
              await syncOrWarn(lang === 'vi' ? 'Đã lưu cài đặt trang chủ lên cloud' : 'Homepage settings saved');
            }} className="inline-flex items-center gap-2 rounded-full bg-primary text-white px-6 py-3 text-[13.5px] font-semibold hover:bg-accent"><Save size={15} /> {t(lang, 'save')}</button>
          </div>
          <div className="mt-5 grid md:grid-cols-2 gap-4">
            {([
              ['heroHeadline', lang === 'vi' ? 'Tiêu đề lớn Hero' : 'Hero headline'],
              ['heroSubtitle', lang === 'vi' ? 'Mô tả dưới tiêu đề Hero' : 'Hero subtitle'],
              ['ctaExplore', lang === 'vi' ? 'Nút chính (Khám phá…)' : 'Primary CTA'],
              ['ctaDirectory', lang === 'vi' ? 'Nút phụ (Danh bạ…)' : 'Secondary CTA'],
              ['weekTitle', lang === 'vi' ? 'Tiêu đề mục Đáng đi tuần này' : '“This week” title'],
              ['weekSub', lang === 'vi' ? 'Dòng mô tả nhỏ mục Tuần này' : '“This week” subtitle'],
              ['photoEssaysTitle', lang === 'vi' ? 'Tiêu đề mục Bộ ảnh & Góc nhìn' : 'Photo essays title'],
              ['photoEssaysSub', lang === 'vi' ? 'Mô tả mục Bộ ảnh' : 'Photo essays subtitle'],
              ['fanTitle', lang === 'vi' ? 'Tiêu đề mục Fanpage' : 'Fanpage strip title'],
              ['fanSub', lang === 'vi' ? 'Mô tả mục Fanpage' : 'Fanpage strip subtitle'],
              ['footerAbout', lang === 'vi' ? 'Giới thiệu thương hiệu (Footer)' : 'Footer brand blurb'],
            ] as const).map(([key, label]) => (
              <label key={key} className="block">
                <span className={lbl}>{label} — VI</span>
                <textarea rows={key.includes('Subtitle') || key.includes('Sub') || key === 'footerAbout' ? 3 : 2} className={inp} value={settingsDraft[key]?.vi || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, [key]: { ...settingsDraft[key], vi: e.target.value } })} />
                <span className={lbl + ' mt-3'}>{label} — EN</span>
                <textarea rows={2} className={inp} value={settingsDraft[key]?.en || ''} onChange={(e) => setSettingsDraft({ ...settingsDraft, [key]: { ...settingsDraft[key], en: e.target.value } })} />
              </label>
            ))}
          </div>

          <div className="mt-7 rounded-2xl border border-line bg-beige p-4">
            <p className="font-serif text-[17px] font-bold text-primary">{lang === 'vi' ? 'Bài viết nổi bật ở Hero (tiêu đề lớn bên trái)' : 'Hero featured story (large left headline)'}</p>
            <select className={inp + ' mt-3 max-w-xl'} value={store.articles.find((x) => x.featured)?.id || ''} onChange={async (e) => { setFeatured(e.target.value); await syncOrWarn(lang === 'vi' ? 'Đã đổi bài nổi bật Hero' : 'Hero featured updated'); }}>
              {store.articles.map((x) => <option key={x.id} value={x.id}>{loc(lang, x.title)}</option>)}
            </select>
            <p className="mt-4 font-serif text-[17px] font-bold text-primary">{t(lang, 'weekTitle')} <span className="font-sans text-[12px] font-semibold text-meta">({settingsDraft.weekIds.length}/3 · {lang === 'vi' ? 'để trống = tự chọn theo lượt xem' : 'empty = auto-pick by views'})</span></p>
            <div className="mt-2.5 grid sm:grid-cols-2 gap-2">
              {store.articles.map((x) => {
                const on = settingsDraft.weekIds.includes(x.id);
                return (
                  <label key={x.id} className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-[13px] font-medium ${on ? 'border-primary bg-primary/5 text-primary' : 'border-line bg-white text-ink/80'}`}>
                    <input type="checkbox" checked={on} className="h-4 w-4 accent-[#1F6B12]" onChange={() => {
                      if (on) setSettingsDraft({ ...settingsDraft, weekIds: settingsDraft.weekIds.filter((id: string) => id !== x.id) });
                      else if (settingsDraft.weekIds.length >= 3) showToast(lang === 'vi' ? 'Tối đa 3 bài cho mục này' : 'Maximum 3 picks');
                      else setSettingsDraft({ ...settingsDraft, weekIds: [...settingsDraft.weekIds, x.id] });
                    }} />
                    <span className="truncate">{loc(lang, x.title)}</span>
                  </label>
                );
              })}
            </div>
            <p className="mt-2 text-[12px] text-meta">{lang === 'vi' ? 'Nhấn Lưu ở trên để áp dụng danh sách Tuần này.' : 'Press Save above to apply the week picks.'}</p>
          </div>
        </div>
      )}

      {tab === 'queue' && (
        <div className="mt-6 space-y-8">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-serif text-[22px] font-bold text-primary">{lang === 'vi' ? 'Bài đóng góp chờ duyệt' : 'Contributed articles awaiting review'} <span className="text-[13px] font-sans font-bold bg-primary text-white rounded-full px-2 py-0.5 tabular align-middle">{pendingCount}</span></h2>
                <p className="mt-1 text-[13px] text-meta">{cloud
                  ? (lang === 'vi' ? 'Danh sách dùng chung từ đám mây — duyệt xong bài sẽ đăng lên trang cho mọi người.' : 'Shared cloud queue — approving publishes the article for everyone.')
                  : (lang === 'vi' ? 'Chế độ local: chỉ thấy bài gửi từ chính trình duyệt này. Bật Supabase (xem README) để nhận bài gửi từ mọi máy.' : 'Local mode: only contributions sent from this browser. Enable Supabase (see README) to receive posts from any device.')}</p>
              </div>
              {cloud && (
                <button type="button" onClick={() => loadQueue(true)} disabled={queueLoading}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-[12.5px] font-semibold text-primaryDark hover:border-primary disabled:opacity-60">
                  <RefreshCw size={14} className={queueLoading ? 'animate-spin' : ''} />
                  {queueLoading ? (lang === 'vi' ? 'Đang tải…' : 'Loading…') : (lang === 'vi' ? 'Tải lại' : 'Refresh')}
                </button>
              )}
            </div>

            {/* Category filter tabs + search matching top navigation */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {catPill(queueCat === '', t(lang, 'all'), pendingContribs.length, () => setQueueCat(''))}
                {CATEGORIES.map((cat) => (
                  <span key={cat}>
                    {catPill(queueCat === cat, CATEGORY_LABELS[cat][lang], pendingContribs.filter((c) => c.article.category === cat).length, () => setQueueCat(cat))}
                  </span>
                ))}
              </div>
              <label className="relative w-full sm:w-64">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-meta pointer-events-none" />
                <input value={queueSearch} onChange={(e) => setQueueSearch(e.target.value)} placeholder={lang === 'vi' ? 'Tìm tiêu đề, quận, người gửi…' : 'Search title, district, sender…'}
                  className="w-full rounded-full border border-line bg-white pl-9 pr-4 py-2 text-[13px] outline-none focus:border-accent focus:ring-2 focus:ring-accentLight/30" />
              </label>
            </div>

            {queueLoading && pendingContribs.length === 0 ? (
              <div className="mt-4 flex items-center justify-center gap-2 rounded-2xl border border-line bg-white py-12 text-[13.5px] font-medium text-primaryDark">
                <RefreshCw size={16} className="animate-spin text-primary" />
                <span>{lang === 'vi' ? 'Đang tải danh sách bài chờ duyệt…' : 'Loading pending submissions…'}</span>
              </div>
            ) : pendingContribs.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-line bg-white py-10 text-center text-[13.5px] text-meta">{lang === 'vi' ? 'Chưa có bài nào đang chờ duyệt. Người dùng gửi bài qua nút “Gửi sự kiện / Liên hệ → Đóng góp bài viết”.' : 'No articles awaiting review yet.'}</div>
            ) : filteredPendingContribs.length === 0 ? (
              <div className="mt-4 rounded-2xl border border-dashed border-line bg-white py-10 text-center text-[13.5px] text-meta">
                {lang === 'vi' ? 'Không có bài chờ duyệt nào thuộc danh mục này.' : 'No pending articles in this category.'}
                <button type="button" onClick={() => { setQueueCat(''); setQueueSearch(''); }} className="ml-2 font-semibold text-primary underline underline-offset-2">{t(lang, 'all')}</button>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                {filteredPendingContribs.map((c) => {
                  const a = c.article;
                  const expanded = expandedContrib === c.id;
                  return (
                    <div key={c.id} className="rounded-2xl border border-line bg-white p-4 shadow-card">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="w-full sm:w-[150px] h-[96px] shrink-0 rounded-xl overflow-hidden border border-line bg-beige2">
                          {a.heroImage ? <SafeImage src={a.heroImage} alt="" className="w-full h-full object-cover" ratioClass="aspect-[16/10]" /> : <div className="h-full flex items-center justify-center text-meta text-[11px] px-2 text-center">{lang === 'vi' ? 'Chưa có ảnh bìa' : 'No cover image'}</div>}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="rounded-full bg-primary text-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide">{CATEGORY_LABELS[a.category]?.[lang]}</span>
                            <span className="rounded-full bg-sage/30 text-primaryDark px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide">{COST_LABELS[a.costType]?.[lang]}</span>
                            <span className="rounded-full bg-beige border border-line px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-meta">{TIME_LABELS[a.timeStatus]?.[lang]}</span>
                            <label className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-semibold text-meta">
                              <span className="hidden sm:inline">{lang === 'vi' ? 'Phân loại:' : 'Category:'}</span>
                              <select
                                aria-label={lang === 'vi' ? 'Đổi danh mục nhanh' : 'Quick change category'}
                                value={a.category}
                                onChange={(e) => {
                                  const prevArt = JSON.parse(JSON.stringify(a));
                                  const nextCat = e.target.value as CategoryKey;
                                  updateContributionArticle(c.id, { ...a, category: nextCat });
                                  pushAdminUndo(`đổi danh mục “${a.title.vi}”`, () => updateContributionArticle(c.id, prevArt));
                                  showToast(`${lang === 'vi' ? 'Đã đổi danh mục → ' : 'Changed category → '}${CATEGORY_LABELS[nextCat][lang]}`);
                                }}
                                className="rounded-full border border-line bg-beige px-2.5 py-1 text-[11.5px] font-semibold text-primaryDark outline-none focus:border-primary cursor-pointer"
                              >
                                {CATEGORIES.map((cat) => <option key={cat} value={cat}>{CATEGORY_LABELS[cat][lang]}</option>)}
                              </select>
                            </label>
                          </div>
                          <h3 className="mt-2 font-serif text-[18px] font-bold leading-snug">{a.title.vi}</h3>
                          <p className="mt-1 text-[12.5px] text-meta">{a.district} · {a.dates || (a.startDate ? `${a.startDate}${a.endDate && a.endDate !== a.startDate ? ' → ' + a.endDate : ''}` : '')} · {lang === 'vi' ? 'Gửi bởi' : 'By'}: <b className="text-primaryDark">{c.contactName || '—'}</b>{c.contactEmail ? ` · ${c.contactEmail}` : ''} · {new Date(c.createdAt).toLocaleString('vi-VN')}</p>
                          <p className="mt-2 text-[13.5px] leading-relaxed text-meta line-clamp-2">{a.excerpt.vi}</p>
                          {expanded && (
                            <div className="mt-3 space-y-3 rounded-xl bg-beige border border-line p-4 max-h-[320px] overflow-y-auto">
                              {(a.articleSections || []).map((s, i) => (
                                <div key={i}>
                                  <p className="font-serif text-[14px] font-bold text-primaryDark">{s.heading.vi}</p>
                                  {s.body.map((p, j) => <p key={j} className="mt-1 text-[13px] leading-relaxed text-ink/85">{p.vi}</p>)}
                                </div>
                              ))}
                              {(a.visitorTips || []).length > 0 && <p className="text-[12.5px] text-meta italic">Tips: {a.visitorTips.map((x) => x.vi).join(' · ')}</p>}
                            </div>
                          )}
                          <div className="mt-3.5 flex flex-wrap gap-2">
                            <button onClick={() => setExpandedContrib(expanded ? null : c.id)} className="rounded-full border border-line bg-beige px-4 py-2 text-[12.5px] font-semibold text-primaryDark hover:border-primary">{expanded ? (lang === 'vi' ? 'Ẩn nội dung' : 'Hide') : (lang === 'vi' ? 'Xem nội dung' : 'Preview content')}</button>
                            <button onClick={() => { setEditingContribId(c.id); setTab('articles'); setDraft(JSON.parse(JSON.stringify(a))); }} className="rounded-full border border-sage/70 bg-white px-4 py-2 text-[12.5px] font-semibold text-primaryDark hover:border-primary">{t(lang, 'edit')} {lang === 'vi' ? 'trước khi đăng' : 'before publishing'}</button>
                            <button onClick={async () => {
                              const slugTaken = store.articles.some((x) => x.slug === a.slug && x.id !== a.id);
                              const toPublish = slugTaken ? { ...a, slug: a.slug + '-' + a.id.slice(-4) } : a;
                              const existed = store.articles.find((x) => x.id === toPublish.id);
                              upsertArticle({ ...toPublish, featured: false });
                              const cloudOk = await flushCloudPush();
                              const ok = await setContributionStatus(c.id, 'approved');
                              pushAdminUndo(`duyệt “${a.title.vi}”`, async () => {
                                if (existed) upsertArticle(JSON.parse(JSON.stringify(existed)));
                                else deleteArticle(toPublish.id);
                                await flushCloudPush();
                                await setContributionStatus(c.id, 'pending');
                              });
                              if ((!cloudOk || !ok) && cloud) {
                                showToast(lang === 'vi' ? 'Chưa đồng bộ xong lên cloud — kiểm tra đăng nhập / bấm “Lỗi lưu cloud” để thử lại!' : 'Cloud sync failed');
                              } else {
                                showToast(lang === 'vi' ? 'Đã duyệt, đăng bài & lưu cloud (Ctrl+Z để hoàn tác)' : 'Approved and published');
                              }
                            }} className="rounded-full bg-primary text-white px-4 py-2 text-[12.5px] font-semibold hover:bg-primaryDark">{lang === 'vi' ? 'Duyệt & đăng bài' : 'Approve & publish'}</button>
                            <button onClick={async () => {
                              if (!window.confirm(lang === 'vi' ? 'Từ chối bài đóng góp này?' : 'Reject this contribution?')) return;
                              const ok = await setContributionStatus(c.id, 'rejected');
                              pushAdminUndo(`từ chối “${a.title.vi}”`, async () => { await setContributionStatus(c.id, 'pending'); });
                              if (!ok && cloud) {
                                showToast(lang === 'vi' ? 'Không cập nhật được trạng thái trên cloud — thử bấm Tải lại' : 'Failed to update status on cloud');
                              } else {
                                showToast(lang === 'vi' ? 'Đã từ chối bài (Ctrl+Z để hoàn tác)' : 'Rejected');
                              }
                            }} className="rounded-full border border-line bg-white px-4 py-2 text-[12.5px] font-semibold text-primaryDark hover:border-primaryDark inline-flex items-center gap-1"><Trash2 size={13} />{lang === 'vi' ? 'Từ chối' : 'Reject'}</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {contribs.some((c) => c.status !== 'pending') && (
            <div>
              <h3 className="font-serif text-[17px] font-bold text-primary">{lang === 'vi' ? 'Đã xử lý' : 'Processed'}</h3>
              <ul className="mt-3 space-y-2">
                {contribs.filter((c) => c.status !== 'pending').map((c) => (
                  <li key={c.id} className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-[13px]">
                    <span className={`rounded-full px-2 py-0.5 text-[10.5px] font-bold uppercase ${c.status === 'approved' ? 'bg-primary text-white' : 'bg-beige border border-line text-meta'}`}>{c.status === 'approved' ? (lang === 'vi' ? 'Đã đăng' : 'Published') : (lang === 'vi' ? 'Đã từ chối' : 'Rejected')}</span>
                    <span className="font-semibold">{c.article.title.vi}</span>
                    <span className="text-meta">{c.contactName || ''} · {new Date(c.createdAt).toLocaleDateString('vi-VN')}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h3 className="font-serif text-[17px] font-bold text-primary">{lang === 'vi' ? 'Review / Đánh giá cộng đồng' : 'Community Reviews'}</h3>
            {cloudReviews.filter((r) => r.status === 'pending').length > 0 && (
              <div className="mt-3 space-y-2.5">
                {cloudReviews.filter((r) => r.status === 'pending').map((r) => (
                  <div key={r.id} className="rounded-xl border border-sage/70 bg-beige p-3.5 text-[13px]">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-bold text-primaryDark">{r.review.reviewerName} · {r.review.rating}/5 ★ · {r.review.placeName}</p>
                      <span className="text-[11px] text-meta">{new Date(r.createdAt).toLocaleString('vi-VN')}</span>
                    </div>
                    <p className="mt-1 font-semibold text-ink">{r.review.title}</p>
                    <p className="mt-1 text-meta line-clamp-3">{r.review.content}</p>
                    <div className="mt-2.5 flex gap-2">
                      <button type="button" onClick={async () => {
                        upsertCommunityReview(r.review);
                        const cloudOk = await flushCloudPush();
                        if (cloud) await updateSubmissionStatus(r.id, 'approved').catch(() => {});
                        setCloudReviews((prev) => prev.map((x) => (x.id === r.id ? { ...x, status: 'approved' } : x)));
                        showToast(!cloudOk && cloud ? 'Đã hiển thị tạm tại máy, chưa lưu được lên cloud' : 'Đã duyệt & lưu đánh giá lên cloud');
                      }} className="rounded-full bg-primaryAccessible text-white px-4 py-1.5 text-[12px] font-semibold hover:bg-primaryDark">Duyệt & đăng</button>
                      <button type="button" onClick={async () => {
                        if (cloud) await updateSubmissionStatus(r.id, 'rejected').catch(() => {});
                        setCloudReviews((prev) => prev.map((x) => (x.id === r.id ? { ...x, status: 'rejected' } : x)));
                        showToast('Đã từ chối đánh giá');
                      }} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#991B1B]">Từ chối</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-3 space-y-2">
              {(store.reviews || []).length === 0 ? (
                <p className="text-[13px] text-meta italic">{lang === 'vi' ? 'Chưa có đánh giá nào.' : 'No reviews yet.'}</p>
              ) : (store.reviews || []).map((rev) => (
                <div key={rev.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-[13px]">
                  <div className="min-w-0 flex-1">
                    <b>{rev.reviewerName}</b> <span className="text-amber-600 font-semibold">{rev.rating}/5 ★</span> <span className="text-meta">· {rev.placeName} · {rev.title}</span>
                  </div>
                  <button type="button" onClick={async () => {
                    if (!window.confirm(t(lang, 'confirmDel'))) return;
                    const backup = JSON.parse(JSON.stringify(rev));
                    deleteCommunityReview(rev.id);
                    pushAdminUndo('xoá đánh giá', async () => { upsertCommunityReview(backup); await flushCloudPush(); });
                    await syncOrWarn('Đã xoá đánh giá & lưu cloud (Ctrl+Z để hoàn tác)');
                  }} className="shrink-0 text-[12px] font-semibold text-[#991B1B] hover:underline">
                    {t(lang, 'del')}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-serif text-[17px] font-bold text-primary">{lang === 'vi' ? 'Sự kiện độc giả gửi (tab Dữ liệu)' : 'Reader event submissions'}</h3>
            {submissions.length === 0 ? <p className="mt-2 text-[13px] text-meta italic">{lang === 'vi' ? 'Chưa có gửi sự kiện nào.' : 'No event submissions yet.'}</p> : (
              <ul className="mt-3 space-y-2">
                {submissions.slice(0, 8).map((s, i) => (
                  <li key={i} className="rounded-xl border border-line bg-white px-4 py-2.5 text-[13px]"><b>{s.name}</b> <span className="text-meta">· {s.time} · {s.location}</span></li>
                ))}
              </ul>
            )}
            <p className="mt-2 text-[12px] text-meta">{lang === 'vi' ? 'Danh sách đầy đủ nằm ở tab Dữ liệu.' : 'Full list is in the Data tab.'}</p>
          </div>
        </div>
      )}

      {tab === 'announce' && (
        <div className="mt-6 max-w-2xl rounded-3xl border border-line bg-white p-6 shadow-card">
          <label className="flex items-center gap-3 text-[14.5px] font-semibold text-ink">
            <input type="checkbox" checked={ann.enabled} onChange={(e) => setAnn({ ...ann, enabled: e.target.checked })} className="h-5 w-5 accent-[#1F6B12]" />
            {lang === 'vi' ? 'Hiển thị thanh thông báo trên cùng trang chủ' : 'Show the top announcement bar'}
          </label>
          <label className="mt-5 block"><span className={lbl}>{lang === 'vi' ? 'Nội dung (VI)' : 'Message (VI)'}</span><textarea rows={3} className={inp} value={ann.textVi} onChange={(e) => setAnn({ ...ann, textVi: e.target.value })} /></label>
          <label className="mt-4 block"><span className={lbl}>{lang === 'vi' ? 'Nội dung (EN)' : 'Message (EN)'}</span><textarea rows={3} className={inp} value={ann.textEn} onChange={(e) => setAnn({ ...ann, textEn: e.target.value })} /></label>
          <label className="mt-4 block"><span className={lbl}>URL đích</span><input className={inp} value={ann.url} onChange={(e) => setAnn({ ...ann, url: e.target.value })} placeholder="#dia-diem hoặc https://…" /></label>
          <button onClick={async () => {
            const prevAnn = { ...store.announcement };
            setAnnouncement(ann);
            pushAdminUndo('lưu thanh thông báo', async () => { setAnnouncement(prevAnn); setAnn(prevAnn); await flushCloudPush(); });
            await syncOrWarn(lang === 'vi' ? 'Đã cập nhật thanh thông báo lên cloud' : 'Announcement updated');
          }} className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary text-white px-6 py-3 text-[13.5px] font-semibold hover:bg-accent"><Save size={15} /> {t(lang, 'save')}</button>
          {ann.enabled && ann.textVi && (
            <div className="mt-5 rounded-xl bg-primary text-beige text-center text-[13px] px-4 py-2.5">{lang === 'vi' ? ann.textVi : ann.textEn}</div>
          )}
          <button onClick={() => setAnn((a) => ({ ...a, enabled: !a.enabled }))} className="mt-3 block text-[12.5px] font-bold underline underline-offset-2 text-accent">{lang === 'vi' ? 'Bật / tắt nhanh' : 'Quick toggle'}</button>
        </div>
      )}

      {tab === 'data' && (
        <div className="mt-6 grid lg:grid-cols-2 gap-5 items-start">
          <div className="rounded-3xl border border-line bg-white p-6 shadow-card">
            <h2 className="inline-flex items-center gap-2 font-serif text-[20px] font-bold text-primary"><FileJson size={20} /> {lang === 'vi' ? 'Dữ liệu (localStorage)' : 'Data (localStorage)'}</h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-meta">{lang === 'vi' ? 'Toàn bộ nội dung đang lưu tại trình duyệt này qua contentStore. Xuất JSON để sao lưu / chuyển máy, nhập lại khi cần. Khi nối Supabase/Firebase sau này, chỉ thay lớp services — giao diện giữ nguyên.' : 'All content lives in this browser via contentStore. Export JSON to back up or move devices. Swapping to Supabase/Firebase later only changes the service layer.'}</p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <button onClick={downloadExport} className="inline-flex items-center gap-2 rounded-full bg-primary text-white px-5 py-2.5 text-[13px] font-semibold hover:bg-accent"><Download size={15} /> {t(lang, 'exportJson')}</button>
              <button onClick={() => importRef.current?.click()} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-[13px] font-semibold text-primary hover:border-accent"><Upload size={15} /> {t(lang, 'importJson')}</button>
              <input ref={importRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => doImport(e.target.files?.[0])} />
              <button onClick={async () => { if (window.confirm(lang === 'vi' ? 'Khôi phục toàn bộ dữ liệu mẫu? Nội dung đã sửa sẽ mất.' : 'Restore all seed data? Your edits will be lost.')) { resetToSeed(); await syncOrWarn(t(lang, 'resetDone')); } }}
                className="inline-flex items-center gap-2 rounded-full border border-sage/70 bg-white px-5 py-2.5 text-[13px] font-semibold text-primaryDark hover:border-primaryDark"><RotateCcw size={15} /> {t(lang, 'resetSeed')}</button>
            </div>
            <p className="mt-4 text-[12px] text-meta tabular">{store.articles.length} {t(lang, 'totalArticles')} · {store.photoEssays.length} {t(lang, 'essays')} · {store.fanPosts.length} fanpage posts</p>
          </div>
          <div className="rounded-3xl border border-line bg-white p-6 shadow-card">
            <h2 className="font-serif text-[20px] font-bold text-primary">{lang === 'vi' ? 'Sự kiện gửi về từ độc giả' : 'Reader submissions'} <span className="text-[13px] font-sans font-bold bg-primary text-white rounded-full px-2 py-0.5 tabular align-middle">{submissions.length}</span></h2>
            {submissions.length === 0 ? (
              <p className="mt-3 text-[13.5px] text-meta">{lang === 'vi' ? 'Chưa có sự kiện nào được gửi qua form “Gửi sự kiện / Liên hệ” trên máy này.' : 'No submissions yet from the “Submit event” form on this device.'}</p>
            ) : (
              <ul className="mt-3 space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
                {submissions.map((s, i) => (
                  <li key={i} className="rounded-xl bg-beige border border-line p-3.5 text-[13px]">
                    <p className="font-bold text-ink">{s.name}</p>
                    <p className="text-meta mt-0.5">{s.time} · {s.location}</p>
                    {s.source && <a href={s.source} target="_blank" rel="noreferrer" className="text-accent underline break-all">{s.source}</a>}
                    <p className="text-[11px] text-meta mt-1">{new Date(s.at).toLocaleString('vi-VN')}</p>
                  </li>
                ))}
              </ul>
            )}
            <button onClick={() => setDraft(null)} className="hidden"><X size={1} /></button>
          </div>
        </div>
      )}
    </main>
  );
}
