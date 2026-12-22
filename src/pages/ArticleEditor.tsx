import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle, ArrowLeft, ArrowLeftRight, Crop, Eye, Film, ImagePlus, Plus, Redo2, Save, Trash2, Undo2, Upload,
} from 'lucide-react';
import type { Article, CategoryKey, CostTypeKey, GalleryImage, ImageOrientation, TimeStatusKey } from '../types';
import { useApp } from '../context/AppContext';
import { t, CATEGORY_LABELS, TIME_LABELS, COST_LABELS } from '../i18n';
import { CATEGORIES, COSTS, DISTRICTS, TIMES } from '../components/FilterBar';
import { Badges } from '../components/Hero';
import { SafeImage } from '../components/Logo';
import ImageCropModal, { detectOrientation, type CropResult } from '../components/ImageCropModal';
import { ACCEPTED_MEDIA_ATTR, formatFileSize, isVideoMedia, uploadMediaFile, validateMediaFile } from '../services/mediaStorage';
import RichTextBlock from '../components/RichTextBlock';
import { sectionsToText, textToSections } from '../services/richText';
import { useUndoRedo } from '../utils/useUndoRedo';

const inp = "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[14px] outline-none focus:border-accent focus:ring-2 focus:ring-accentLight/30 transition";
const lbl = "mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-primary";
type LField = 'vi' | 'en';

/* ---------------- CMS-style full-page article editor ---------------- */
export default function ArticleEditor({ draft, onChange, onSave, onCancel, saving = false }: {
  draft: Article;
  onChange: (a: Article) => void;
  onSave: () => void;
  onCancel: () => void;
  saving?: boolean;
}) {
  const { lang, showToast } = useApp();
  const coverFileRef = useRef<HTMLInputElement>(null);
  const galleryFileRef = useRef<HTMLInputElement>(null);
  const history = useUndoRedo<Article>(80, 400);
  const draftRef = useRef(draft);
  draftRef.current = draft;

  const updateDraft = useCallback((next: Article, immediate = false) => {
    history.push(draftRef.current, { immediate });
    onChange(next);
  }, [history, onChange]);

  const set = (patch: Partial<Article>, immediate = false) => updateDraft({ ...draft, ...patch }, immediate);
  const setText = (field: 'title' | 'excerpt' | 'openingHours' | 'priceNote' | 'schedule', l: LField, v: string) =>
    updateDraft({ ...draft, [field]: { ...draft[field], [l]: v } });

  const doUndo = useCallback(() => {
    const prev = history.undo(draftRef.current);
    if (!prev) return;
    onChange(prev);
    showToast(lang === 'vi' ? 'Đã hoàn tác' : 'Undone');
  }, [history, lang, onChange, showToast]);

  const doRedo = useCallback(() => {
    const next = history.redo(draftRef.current);
    if (!next) return;
    onChange(next);
    showToast(lang === 'vi' ? 'Đã làm lại' : 'Redone');
  }, [history, lang, onChange, showToast]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      const mod = e.ctrlKey || e.metaKey;
      if (!mod) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-ctd-wysiwyg="1"]')) return;
      const k = e.key.toLowerCase();
      if (k === 'z' && !e.shiftKey) {
        e.preventDefault();
        doUndo();
      } else if (k === 'y' || (k === 'z' && e.shiftKey)) {
        e.preventDefault();
        doRedo();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [doUndo, doRedo]);

  const [dragging, setDragging] = useState(false);
  const [uploadQueue, setUploadQueue] = useState<{ id: string; name: string; progress: number; kind: 'image' | 'video' }[]>([]);
  const [uploadErrors, setUploadErrors] = useState<string[]>([]);
  const [cropState, setCropState] = useState<{
    kind: 'cover' | 'gallery-new' | 'gallery-edit';
    source: File | string;
    fileName?: string;
    galleryIndex?: number;
  } | null>(null);
  const [galleryCropQueue, setGalleryCropQueue] = useState<{ files: File[]; index: number } | null>(null);
  const [coverNaturalOrient, setCoverNaturalOrient] = useState<Exclude<ImageOrientation, 'auto'>>('landscape');

  const onCover = (f: File | undefined) => {
    if (!f) return;
    const check = validateMediaFile(f);
    if (!check.ok) { setUploadErrors([check.error]); return; }
    if (check.kind === 'video') { setUploadErrors([lang === 'vi' ? 'Ảnh bìa chỉ hỗ trợ JPG, PNG hoặc WebP.' : 'Cover must be JPG, PNG, or WebP.']); return; }
    setUploadErrors([]);
    setCropState({ kind: 'cover', source: f, fileName: f.name });
  };

  const uploadSingleMedia = async (file: File, kind: 'image' | 'video', orientation?: ImageOrientation): Promise<GalleryImage | null> => {
    const qid = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setUploadQueue((prev) => [...prev, { id: qid, name: file.name, progress: 0, kind }]);
    try {
      const item = await uploadMediaFile(file, (pct) => {
        setUploadQueue((prev) => prev.map((q) => (q.id === qid ? { ...q, progress: pct } : q)));
      });
      return orientation ? { ...item, orientation } : item;
    } catch (err) {
      setUploadErrors((prev) => [...prev, err instanceof Error ? err.message : `Lỗi tải file “${file.name}”.`]);
      return null;
    } finally {
      setUploadQueue((prev) => prev.filter((q) => q.id !== qid));
    }
  };

  const readImageOrientation = (file: File): Promise<Exclude<ImageOrientation, 'auto'>> =>
    new Promise((resolve) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => { URL.revokeObjectURL(url); resolve(detectOrientation(img.naturalWidth, img.naturalHeight)); };
      img.onerror = () => { URL.revokeObjectURL(url); resolve('landscape'); };
      img.src = url;
    });

  const handleMediaFiles = async (files: FileList | File[] | null) => {
    if (!files) return;
    const list = Array.from(files).slice(0, 12);
    if (!list.length) return;
    setUploadErrors([]);
    const errors: string[] = [];
    const videos: File[] = [];
    const images: File[] = [];

    for (const file of list) {
      const check = validateMediaFile(file);
      if (!check.ok) {
        errors.push(check.error);
        continue;
      }
      if (check.kind === 'video') videos.push(file);
      else images.push(file);
    }
    if (errors.length > 0) setUploadErrors(errors);

    // Upload videos immediately
    if (videos.length > 0) {
      const uploadedVideos: GalleryImage[] = [];
      for (const v of videos) {
        const item = await uploadSingleMedia(v, 'video');
        if (item) uploadedVideos.push(item);
      }
      if (uploadedVideos.length > 0) {
        set({ gallery: [...draftRef.current.gallery, ...uploadedVideos] }, true);
        showToast(`Đã thêm ${uploadedVideos.length} video vào thư viện`);
      }
    }

    // Open interactive ratio & crop modal for images
    if (images.length > 0) {
      setGalleryCropQueue({ files: images, index: 0 });
      setCropState({ kind: 'gallery-new', source: images[0], fileName: images[0].name });
    }
  };

  const handleCropConfirm = async (res: CropResult) => {
    const active = cropState;
    if (!active) return;
    setCropState(null);

    if (active.kind === 'cover') {
      let coverUrl = res.dataUrl;
      try {
        const uploaded = await uploadMediaFile(res.file);
        if (uploaded.src) coverUrl = uploaded.src;
      } catch {
        // fallback to dataUrl when offline/not signed in
      }
      set({ heroImage: coverUrl, heroOrientation: res.orientation }, true);
      showToast(lang === 'vi' ? 'Đã cập nhật ảnh bìa' : 'Cover image updated');
      return;
    }

    if (active.kind === 'gallery-edit' && typeof active.galleryIndex === 'number') {
      const idx = active.galleryIndex;
      let nextUrl = res.dataUrl;
      try {
        const uploaded = await uploadMediaFile(res.file);
        if (uploaded.src) nextUrl = uploaded.src;
      } catch {
        // fallback to dataUrl
      }
      const gal = [...draftRef.current.gallery];
      if (gal[idx]) {
        gal[idx] = { ...gal[idx], src: nextUrl, orientation: res.orientation, type: 'image', sizeBytes: res.file.size };
        set({ gallery: gal }, true);
        showToast(lang === 'vi' ? 'Đã cắt ảnh thư viện' : 'Gallery photo cropped');
      }
      return;
    }

    // gallery-new
    const item = await uploadSingleMedia(res.file, 'image', res.orientation);
    if (item) {
      set({ gallery: [...draftRef.current.gallery, item] }, true);
    }
    const q = galleryCropQueue;
    if (q && q.index + 1 < q.files.length) {
      const nextIdx = q.index + 1;
      setGalleryCropQueue({ ...q, index: nextIdx });
      setCropState({ kind: 'gallery-new', source: q.files[nextIdx], fileName: q.files[nextIdx].name });
    } else {
      setGalleryCropQueue(null);
      if (item) showToast(lang === 'vi' ? 'Đã thêm ảnh vào thư viện' : 'Added photo to gallery');
    }
  };

  const handleCropSkipAll = async () => {
    const q = galleryCropQueue;
    setCropState(null);
    setGalleryCropQueue(null);
    if (!q) return;
    const rest = q.files.slice(q.index);
    const added: GalleryImage[] = [];
    for (const file of rest) {
      const orient = await readImageOrientation(file);
      const item = await uploadSingleMedia(file, 'image', orient);
      if (item) added.push(item);
    }
    if (added.length > 0) {
      set({ gallery: [...draftRef.current.gallery, ...added] }, true);
      showToast(lang === 'vi' ? `Đã thêm ${added.length} ảnh giữ nguyên tỷ lệ gốc` : `Added ${added.length} original-ratio photos`);
    }
  };

  const handleCropCancel = () => {
    setCropState(null);
    setGalleryCropQueue(null);
  };
  const moveGallery = (i: number, dir: -1 | 1) => {
    const g = [...draft.gallery]; const j = i + dir;
    if (j < 0 || j >= g.length) return;
    [g[i], g[j]] = [g[j], g[i]]; set({ gallery: g }, true);
  };

  const [contentLang, setContentLang] = useState<LField>('vi');
  const combinedText = sectionsToText(draft.articleSections || [], contentLang);
  const setCombinedText = (text: string) => {
    const prev = draft.articleSections || [];
    set({
      articleSections: textToSections(
        contentLang === 'vi' ? text : sectionsToText(prev, 'vi'),
        contentLang === 'en' ? text : sectionsToText(prev, 'en'),
        prev,
      ),
    });
  };

  const cardTitle = "font-serif text-[19px] font-bold text-primary";
  const saveBtn = "inline-flex items-center gap-2 rounded-full bg-primary text-white px-6 py-3 text-[13.5px] font-semibold hover:bg-accent transition-colors shadow-card disabled:opacity-60 disabled:cursor-wait";
  const previewHref = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/bai-viet/${draft.slug}`;

  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      {/* ===== CMS top bar ===== */}
      <div className="sticky top-[72px] z-20 -mx-1 rounded-2xl border border-line bg-beige/95 backdrop-blur px-4 py-3 flex flex-wrap items-center gap-3 shadow-card">
        <button onClick={onCancel} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-[12.5px] font-semibold text-primary hover:border-accent">
          <ArrowLeft size={14} /> {lang === 'vi' ? 'Quay lại danh sách' : 'Back to list'}
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate font-serif text-[16px] font-bold text-ink">{draft.title.vi || (lang === 'vi' ? 'Bài viết mới — chưa có tiêu đề' : 'New article — untitled')}</p>
          <p className="truncate text-[11.5px] text-meta">/bai-viet/{draft.slug || '…'}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={doUndo} disabled={!history.canUndo}
            title={lang === 'vi' ? 'Hoàn tác thay đổi gần nhất (Ctrl+Z)' : 'Undo (Ctrl+Z)'}
            aria-label={lang === 'vi' ? 'Hoàn tác' : 'Undo'}
            className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-3 py-2 text-[12.5px] font-semibold text-primary hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">
            <Undo2 size={14} /> <span className="hidden sm:inline">{lang === 'vi' ? 'Hoàn tác' : 'Undo'}</span>
          </button>
          <button type="button" onClick={doRedo} disabled={!history.canRedo}
            title={lang === 'vi' ? 'Làm lại (Ctrl+Y)' : 'Redo (Ctrl+Y)'}
            aria-label={lang === 'vi' ? 'Làm lại' : 'Redo'}
            className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-3 py-2 text-[12.5px] font-semibold text-primary hover:border-accent disabled:opacity-35 disabled:cursor-not-allowed">
            <Redo2 size={14} />
          </button>
        </div>
        <a href={previewHref} target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-[12.5px] font-semibold text-primary hover:border-accent">
          <Eye size={14} /> {lang === 'vi' ? 'Xem trước' : 'Preview'}
        </a>
        <button type="button" onClick={onSave} disabled={saving} className={saveBtn + ' !py-2.5'}>
          <Save size={15} /> {saving ? (lang === 'vi' ? 'Đang lưu…' : 'Saving…') : (lang === 'vi' ? 'Lưu bài viết' : 'Save article')}
        </button>
      </div>

      <div className="mt-6 grid lg:grid-cols-12 gap-6 items-start">
        {/* ===== MAIN COLUMN ===== */}
        <div className="lg:col-span-8 space-y-6 min-w-0">
          {/* Title & excerpt */}
          <section className="rounded-3xl border border-line bg-white p-5 sm:p-6 shadow-card">
            <h3 className={cardTitle}>{lang === 'vi' ? 'Tiêu đề & tóm tắt' : 'Title & excerpt'}</h3>
            <div className="mt-4 grid gap-4">
              <label className="block"><span className={lbl}>{t(lang, 'titleVi')} *</span>
                <input className={inp + ' font-serif !text-[19px] font-bold'} value={draft.title.vi} placeholder={lang === 'vi' ? 'Ví dụ: Bảo tàng Hà Nội' : 'E.g. Hanoi Museum'}
                  onChange={(e) => {
                    const v = e.target.value;
                    const slug = v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
                    updateDraft({ ...draft, title: { ...draft.title, vi: v }, slug: slug || draft.slug });
                  }} /></label>
              <label className="block"><span className={lbl}>{t(lang, 'titleEn')}</span>
                <input className={inp} value={draft.title.en} placeholder="English title…" onChange={(e) => setText('title', 'en', e.target.value)} /></label>
              <label className="block"><span className={lbl}>Slug — đường dẫn bài viết (tự sinh từ tiêu đề, sửa được)</span>
                <div className="flex items-center gap-0 rounded-xl border border-line bg-beige overflow-hidden focus-within:border-accent">
                  <span className="pl-3.5 text-[12.5px] text-meta shrink-0">/bai-viet/</span>
                  <input className="flex-1 bg-transparent px-1 py-2.5 text-[13.5px] outline-none" value={draft.slug}
                    onChange={(e) => set({ slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })} />
                </div></label>
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block"><span className={lbl}>{lang === 'vi' ? 'Tóm tắt (VI)' : 'Excerpt (VI)'}</span>
                  <textarea rows={4} className={inp} value={draft.excerpt.vi} placeholder={lang === 'vi' ? '1–2 câu hiển thị ở thẻ bài viết…' : '1–2 sentences shown on cards…'} onChange={(e) => setText('excerpt', 'vi', e.target.value)} />
                  <span className="mt-1 block text-[11px] text-meta tabular">{draft.excerpt.vi.length}/180</span></label>
                <label className="block"><span className={lbl}>{lang === 'vi' ? 'Tóm tắt (EN)' : 'Excerpt (EN)'}</span>
                  <textarea rows={4} className={inp} value={draft.excerpt.en} onChange={(e) => setText('excerpt', 'en', e.target.value)} /></label>
              </div>
            </div>
          </section>

          {/* Cover */}
          <section className="rounded-3xl border border-line bg-white p-5 sm:p-6 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className={cardTitle}>{lang === 'vi' ? 'Ảnh bìa' : 'Cover image'}</h3>
              <div className="flex flex-wrap items-center gap-1" role="group" aria-label={lang === 'vi' ? 'Kiểu hiển thị ảnh bìa' : 'Cover aspect mode'}>
                {([
                  { key: 'auto', label: lang === 'vi' ? 'Tự động' : 'Auto' },
                  { key: 'landscape', label: lang === 'vi' ? 'Khổ ngang' : 'Landscape' },
                  { key: 'portrait', label: lang === 'vi' ? 'Khổ dọc' : 'Portrait' },
                  { key: 'square', label: lang === 'vi' ? 'Vuông' : 'Square' },
                ] as { key: ImageOrientation; label: string }[]).map((opt) => {
                  const cur = draft.heroOrientation || 'auto';
                  const active = cur === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => set({ heroOrientation: opt.key }, true)}
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors ${
                        active ? 'border-primary bg-primary text-white' : 'border-line bg-beige text-meta hover:border-accent hover:text-primary'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
            {draft.heroImage ? (
              (() => {
                const eff = (draft.heroOrientation && draft.heroOrientation !== 'auto') ? draft.heroOrientation : coverNaturalOrient;
                const onDims = ({ width, height }: { width: number; height: number }) => {
                  const next = detectOrientation(width, height);
                  setCoverNaturalOrient((prev) => (prev === next ? prev : next));
                };
                return (
                  <div className={`group relative mt-4 rounded-2xl overflow-hidden border border-line ${eff === 'portrait' || eff === 'square' ? 'bg-beige2/70 p-3 flex justify-center' : ''}`}>
                    {eff === 'portrait' ? (
                      <SafeImage src={draft.heroImage} alt="" onNaturalLoad={onDims} className="max-h-[420px] w-auto max-w-full rounded-xl object-contain" />
                    ) : eff === 'square' ? (
                      <SafeImage src={draft.heroImage} alt="" onNaturalLoad={onDims} ratioClass="aspect-square w-full max-w-[360px] rounded-xl" className="w-full h-full object-cover" />
                    ) : (
                      <SafeImage src={draft.heroImage} alt="" onNaturalLoad={onDims} ratioClass="aspect-[16/9]" className="w-full h-full object-cover" />
                    )}
                    <div className="absolute right-3 top-3 flex flex-wrap gap-2">
                      <button type="button" onClick={() => setCropState({ kind: 'cover', source: draft.heroImage, fileName: draft.slug || 'cover' })} className="inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-line px-3.5 py-2 text-[12px] font-semibold text-primary hover:border-accent"><Crop size={13} /> {lang === 'vi' ? 'Cắt ảnh' : 'Crop'}</button>
                      <button type="button" onClick={() => coverFileRef.current?.click()} className="inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-line px-3.5 py-2 text-[12px] font-semibold text-primary hover:border-accent"><Upload size={13} /> {lang === 'vi' ? 'Đổi ảnh' : 'Replace'}</button>
                      <button type="button" onClick={() => set({ heroImage: '' }, true)} className="inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-line px-3.5 py-2 text-[12px] font-semibold text-primaryDark hover:border-primaryDark"><Trash2 size={13} /></button>
                    </div>
                  </div>
                );
              })()
            ) : (
              <button type="button" onClick={() => coverFileRef.current?.click()} className="mt-4 flex w-full flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-line bg-beige py-10 text-primary hover:border-accent transition-colors">
                <ImagePlus size={30} /><span className="text-[13.5px] font-semibold">{lang === 'vi' ? 'Nhấn để tải ảnh bìa từ máy (chọn khổ dọc / ngang / tự cắt)' : 'Click to upload cover (portrait / landscape / crop)'}</span>
              </button>
            )}
            <input ref={coverFileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { onCover(e.target.files?.[0]); e.target.value = ''; }} />
            <label className="mt-3 block"><span className={lbl}>{lang === 'vi' ? '…hoặc dán URL ảnh' : '…or paste an image URL'}</span>
              <input className={inp} value={draft.heroImage.startsWith('data:') ? '' : draft.heroImage} placeholder="https://images.unsplash.com/…" onChange={(e) => set({ heroImage: e.target.value })} /></label>
          </section>

          {/* 4 body parts */}
          {/* Single flowing content block (splits into sections on save by H2 headings) */}
          <section className="rounded-3xl border border-line bg-white p-5 sm:p-6 shadow-card">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className={cardTitle}>{lang === 'vi' ? 'Nội dung bài viết' : 'Article content'}</h3>
                <p className="mt-1 text-[12.5px] text-meta max-w-xl">{lang === 'vi'
                  ? 'Soạn thảo trực quan như Google Docs: bôi chọn chữ để Đậm, Nghiêng, Gạch chân, đổi Tiêu đề, tạo danh sách hoặc chèn ảnh trực tiếp. Nhấn Ctrl+Z để hoàn tác bất kỳ thao tác nào.'
                  : 'Write visually like Google Docs: select text for Bold, Italic, Underline, Headings, lists or inline images. Press Ctrl+Z to undo any change.'}</p>
              </div>
              <div className="flex rounded-full border border-line bg-beige p-0.5 text-[12px] font-bold" role="tablist" aria-label="Ngôn ngữ nội dung">
                {(['vi', 'en'] as LField[]).map((l) => (
                  <button key={l} role="tab" aria-selected={contentLang === l} onClick={() => setContentLang(l)}
                    className={`px-3.5 py-1.5 rounded-full uppercase transition-colors ${contentLang === l ? 'bg-primary text-white' : 'text-meta hover:text-primaryDark'}`}>{l}</button>
                ))}
              </div>
            </div>
            <div className="mt-4">
              <RichTextBlock value={combinedText} onChange={setCombinedText} rows={16} />
            </div>
          </section>

          {/* Gallery & Video grid (Task 6) */}
          <section className="rounded-3xl border border-line bg-white p-5 sm:p-6 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className={cardTitle}>
                  {lang === 'vi' ? 'Thư viện Ảnh & Video' : 'Photos & Videos'}{' '}
                  <span className="text-[13px] font-sans font-bold text-white bg-primary rounded-full px-2 py-0.5 tabular align-middle">{draft.gallery.length}</span>
                </h3>
                <p className="mt-1 text-[12.5px] text-meta">
                  {lang === 'vi'
                    ? 'Hỗ trợ kéo thả nhiều file: ảnh (JPG, PNG, WebP ≤ 10MB) và video (MP4, WebM, MOV ≤ 50MB). Video tự lưu trên Supabase Storage (không dùng base64).'
                    : 'Drag & drop multiple files: images (JPG, PNG, WebP ≤ 10MB) and videos (MP4, WebM, MOV ≤ 50MB).'}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => set({ gallery: [...draft.gallery, { src: '', caption: '', type: 'image' }] }, true)} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2.5 text-[12.5px] font-semibold text-primary hover:border-accent"><Plus size={14} /> {lang === 'vi' ? 'Thêm URL' : 'Add URL'}</button>
                <button type="button" onClick={() => galleryFileRef.current?.click()} className="inline-flex items-center gap-1.5 rounded-full bg-primary text-white px-4 py-2.5 text-[12.5px] font-semibold hover:bg-accent"><Upload size={14} /> {lang === 'vi' ? 'Tải ảnh / video' : 'Upload media'}</button>
                <input ref={galleryFileRef} type="file" accept={ACCEPTED_MEDIA_ATTR} multiple className="hidden" onChange={(e) => { handleMediaFiles(e.target.files); e.target.value = ''; }} />
              </div>
            </div>

            <div
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => { e.preventDefault(); setDragging(false); handleMediaFiles(e.dataTransfer.files); }}
              onClick={() => galleryFileRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); galleryFileRef.current?.click(); } }}
              className={`mt-4 cursor-pointer rounded-2xl border-2 border-dashed px-4 py-6 text-center transition-colors ${dragging ? 'border-primaryAccessible bg-sage/20 text-primaryDark' : 'border-line bg-beige text-meta hover:border-accent hover:text-primary'}`}
            >
              <div className="flex items-center justify-center gap-3 text-primaryAccessible">
                <ImagePlus size={22} />
                <Film size={22} />
              </div>
              <p className="mt-2 text-[13.5px] font-semibold text-primaryDark">
                {lang === 'vi' ? 'Kéo thả ảnh hoặc video vào đây, hoặc nhấn để chọn file' : 'Drop images or videos here, or click to browse'}
              </p>
              <p className="mt-0.5 text-[11.5px] text-meta">JPG, PNG, WebP (≤ 10MB) · MP4, WebM, MOV (≤ 50MB)</p>
            </div>

            {uploadQueue.length > 0 && (
              <div className="mt-4 space-y-2">
                {uploadQueue.map((q) => (
                  <div key={q.id} className="rounded-xl border border-sage/60 bg-beige p-3">
                    <div className="flex items-center justify-between gap-2 text-[12px] font-semibold text-primaryDark">
                      <span className="truncate">{q.kind === 'video' ? '🎬' : '🖼️'} {q.name}</span>
                      <span className="tabular shrink-0">{q.progress}%</span>
                    </div>
                    <div className="mt-1.5 h-2 rounded-full bg-white overflow-hidden border border-line">
                      <div className="h-full bg-primaryAccessible transition-all duration-150" style={{ width: `${q.progress}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {uploadErrors.length > 0 && (
              <div className="mt-4 space-y-1.5 rounded-2xl border border-[#FCA5A5] bg-[#FEF2F2] p-3.5 text-[12.5px] text-[#991B1B]">
                {uploadErrors.map((err, i) => (
                  <p key={i} className="flex items-start gap-2"><AlertCircle size={15} className="mt-0.5 shrink-0" /><span>{err}</span></p>
                ))}
              </div>
            )}

            {draft.gallery.length === 0 ? (
              <p className="mt-5 rounded-2xl border border-dashed border-line bg-beige py-6 text-center text-[13px] text-meta">{lang === 'vi' ? 'Chưa có ảnh hoặc video nào.' : 'No images or videos yet.'}</p>
            ) : (
              <div className="mt-5 grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {draft.gallery.map((g, gi) => {
                  const isVid = isVideoMedia(g);
                  return (
                    <div key={gi} className="rounded-2xl border border-line bg-beige p-2.5">
                      <div className="relative rounded-xl overflow-hidden border border-line bg-beige2">
                        {g.src ? (
                          isVid ? (
                            <video src={g.src} controls playsInline preload="metadata" className="w-full aspect-[4/3] object-cover bg-black" />
                          ) : (
                            <SafeImage
                              src={g.src}
                              alt=""
                              ratioClass={g.orientation === 'portrait' ? 'aspect-[3/4]' : g.orientation === 'square' ? 'aspect-square' : 'aspect-[4/3]'}
                              className="w-full h-full object-cover"
                            />
                          )
                        ) : (
                          <div className="aspect-[4/3] flex items-center justify-center text-meta text-[12px] px-3 text-center">{lang === 'vi' ? 'Chưa có media, dán URL bên dưới' : 'No media, paste a URL below'}</div>
                        )}
                        <span className="pointer-events-none absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-primaryDark/75 text-white text-[10px] font-bold px-2 py-0.5 tabular">
                          {isVid ? <><Film size={10} /> VIDEO</> : 'ẢNH'} #{gi + 1}
                        </span>
                        {g.sizeBytes ? (
                          <span className="pointer-events-none absolute right-2 top-2 rounded-full bg-black/60 text-white text-[10px] font-semibold px-2 py-0.5 tabular">
                            {formatFileSize(g.sizeBytes)}
                          </span>
                        ) : null}
                      </div>
                      {!isVid && (
                        <div className="mt-2 flex flex-wrap items-center gap-1">
                          {([
                            { key: 'landscape', label: lang === 'vi' ? 'Ngang' : 'Wide' },
                            { key: 'portrait', label: lang === 'vi' ? 'Dọc' : 'Tall' },
                            { key: 'square', label: lang === 'vi' ? 'Vuông' : 'Sq' },
                          ] as { key: ImageOrientation; label: string }[]).map((opt) => {
                            const active = (g.orientation || 'landscape') === opt.key;
                            return (
                              <button
                                key={opt.key}
                                type="button"
                                onClick={() => {
                                  const gal = [...draft.gallery];
                                  gal[gi] = { ...gal[gi], orientation: opt.key };
                                  set({ gallery: gal }, true);
                                }}
                                className={`rounded-md border px-2 py-1 text-[10.5px] font-bold transition-colors ${
                                  active ? 'border-primary bg-primary text-white' : 'border-line bg-white text-meta hover:border-accent hover:text-primary'
                                }`}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                          {g.src && (
                            <button
                              type="button"
                              onClick={() => setCropState({ kind: 'gallery-edit', source: g.src, fileName: `gallery-${gi + 1}`, galleryIndex: gi })}
                              className="ml-auto inline-flex items-center gap-1 rounded-md border border-line bg-white px-2 py-1 text-[10.5px] font-bold text-primary hover:border-accent"
                            >
                              <Crop size={11} /> {lang === 'vi' ? 'Cắt' : 'Crop'}
                            </button>
                          )}
                        </div>
                      )}
                      <input className={inp + ' mt-2 !py-2 !text-[12.5px]'} value={g.src.startsWith('data:') ? '' : g.src} placeholder={lang === 'vi' ? 'URL ảnh hoặc video (.mp4 / .webm)' : 'Image or video URL (.mp4 / .webm)'}
                        onChange={(e) => {
                          const val = e.target.value;
                          const gal = [...draft.gallery];
                          const nextType = isVideoMedia({ src: val }) ? 'video' : 'image';
                          gal[gi] = { ...gal[gi], src: val, type: nextType };
                          set({ gallery: gal });
                        }} />
                      <input className={inp + ' mt-2 !py-2 !text-[12.5px]'} value={g.caption} placeholder={t(lang, 'caption')}
                        onChange={(e) => { const gal = [...draft.gallery]; gal[gi] = { ...gal[gi], caption: e.target.value }; set({ gallery: gal }); }} />
                      <div className="mt-2 flex items-center gap-1.5">
                        <button type="button" title={lang === 'vi' ? 'Chuyển trái' : 'Move left'} onClick={() => moveGallery(gi, -1)} className="p-2 rounded-lg border border-line bg-white text-primary hover:border-accent disabled:opacity-40" disabled={gi === 0}><ArrowLeft size={13} /></button>
                        <button type="button" title={lang === 'vi' ? 'Chuyển phải' : 'Move right'} onClick={() => moveGallery(gi, 1)} className="p-2 rounded-lg border border-line bg-white text-primary hover:border-accent disabled:opacity-40" disabled={gi === draft.gallery.length - 1}><ArrowLeftRight size={13} /></button>
                        <button type="button" onClick={() => set({ gallery: draft.gallery.filter((_, x) => x !== gi) }, true)} className="ml-auto inline-flex items-center gap-1 rounded-lg border border-line bg-white px-2.5 py-2 text-[11.5px] font-semibold text-primaryDark hover:border-primaryDark"><Trash2 size={12} /> {t(lang, 'del')}</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        {/* ===== SIDEBAR COLUMN ===== */}
        <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-[150px]">
          <section className="rounded-3xl border border-line bg-white p-5 shadow-card">
            <h3 className={cardTitle}>{lang === 'vi' ? 'Xuất bản & phân loại' : 'Publishing & taxonomy'}</h3>
            <div className="mt-4"><Badges a={draft} /></div>
            <div className="mt-4 grid gap-3.5">
              <label className="block"><span className={lbl}>{t(lang, 'statusLbl')}</span>
                <select className={inp} value={draft.timeStatus} onChange={(e) => set({ timeStatus: e.target.value as TimeStatusKey }, true)}>{TIMES.map((c) => <option key={c} value={c}>{TIME_LABELS[c][lang]}</option>)}</select></label>
              <label className="block"><span className={lbl}>{t(lang, 'categoryLbl')}</span>
                <select className={inp} value={draft.category} onChange={(e) => set({ category: e.target.value as CategoryKey }, true)}>{CATEGORIES.map((c) => <option key={c} value={c}>{CATEGORY_LABELS[c][lang]}</option>)}</select></label>
              <label className="block"><span className={lbl}>{t(lang, 'costLbl')}</span>
                <select className={inp} value={draft.costType} onChange={(e) => set({ costType: e.target.value as CostTypeKey }, true)}>{COSTS.map((c) => <option key={c} value={c}>{COST_LABELS[c][lang]}</option>)}</select></label>
              <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-line bg-beige px-4 py-3">
                <span className="text-[13px] font-semibold text-ink">{t(lang, 'featuredLbl')}</span>
                <input type="checkbox" checked={!!draft.featured} onChange={(e) => set({ featured: e.target.checked }, true)} className="h-5 w-5 accent-[#1F6B12]" />
              </label>
              <p className="text-[11.5px] text-meta -mt-1">{lang === 'vi' ? 'Bài nổi bật sẽ hiện ở khối Hero lớn trang chủ (chỉ 1 bài).' : 'The featured article becomes the big homepage hero (only one).'}</p>
            </div>
          </section>

          <section className="rounded-3xl border border-line bg-white p-5 shadow-card">
            <h3 className={cardTitle}>{t(lang, 'infoBox')}</h3>
            <div className="mt-4 grid gap-3.5">
              <label className="block"><span className={lbl}>{t(lang, 'districtLbl')}</span>
                <select className={inp} value={draft.district} onChange={(e) => set({ district: e.target.value }, true)}>{DISTRICTS.map((c) => <option key={c}>{c}</option>)}</select></label>
              <label className="block"><span className={lbl}>{t(lang, 'address')}</span>
                <input className={inp} value={draft.address} onChange={(e) => set({ address: e.target.value })} /></label>
              <label className="block"><span className={lbl}>{t(lang, 'datesLabel')}</span>
                <input className={inp} value={draft.dates} placeholder="20/12/2026 – 15/02/2027" onChange={(e) => set({ dates: e.target.value })} /></label>
              <label className="block"><span className={lbl}>{t(lang, 'openingHours')} (VI)</span>
                <input className={inp} value={draft.openingHours.vi} onChange={(e) => setText('openingHours', 'vi', e.target.value)} /></label>
              <label className="block"><span className={lbl}>{t(lang, 'openingHours')} (EN)</span>
                <input className={inp} value={draft.openingHours.en} onChange={(e) => setText('openingHours', 'en', e.target.value)} /></label>
              <label className="block"><span className={lbl}>{t(lang, 'ticketPrice')} (VI)</span>
                <input className={inp} value={draft.priceNote.vi} onChange={(e) => setText('priceNote', 'vi', e.target.value)} /></label>
              <label className="block"><span className={lbl}>{t(lang, 'ticketPrice')} (EN)</span>
                <input className={inp} value={draft.priceNote.en} onChange={(e) => setText('priceNote', 'en', e.target.value)} /></label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block"><span className={lbl}>{lang === 'vi' ? 'Ngày bắt đầu (lịch)' : 'Start date (calendar)'}</span>
                  <input type="date" className={inp} value={draft.startDate || ''} onChange={(e) => set({ startDate: e.target.value || null })} /></label>
                <label className="block"><span className={lbl}>{lang === 'vi' ? 'Ngày kết thúc (lịch)' : 'End date (calendar)'}</span>
                  <input type="date" className={inp} value={draft.endDate || ''} onChange={(e) => set({ endDate: e.target.value || null })} /></label>
              </div>
              <p className="-mt-1 text-[11.5px] text-meta">{lang === 'vi' ? 'Để trống nếu mở quanh năm / không có ngày cố định. Sự kiện & triển lãm có ngày sẽ hiện trên Lịch sự kiện.' : 'Leave blank for year-round places. Dated events & exhibitions appear on the Events Calendar.'}</p>
              <label className="block"><span className={lbl}>{t(lang, 'schedule')} (VI)</span>
                <textarea rows={2} className={inp} value={draft.schedule.vi} onChange={(e) => setText('schedule', 'vi', e.target.value)} /></label>
              <label className="block"><span className={lbl}>{t(lang, 'schedule')} (EN)</span>
                <textarea rows={2} className={inp} value={draft.schedule.en} onChange={(e) => setText('schedule', 'en', e.target.value)} /></label>
              <label className="block"><span className={lbl}>Google Maps URL</span>
                <input className={inp} value={draft.mapsUrl} onChange={(e) => set({ mapsUrl: e.target.value })} /></label>
              <label className="block"><span className={lbl}>{lang === 'vi' ? 'Link vé / nguồn chính thức' : 'Ticket / official source'}</span>
                <input className={inp} value={draft.sourceUrl || ''} onChange={(e) => set({ sourceUrl: e.target.value })} /></label>
            </div>
          </section>

          <section className="rounded-3xl border border-line bg-white p-5 shadow-card">
            <h3 className={cardTitle}>{t(lang, 'tipsTitle')} — Visitor Tips</h3>
            <p className="mt-1 text-[12px] text-meta">{lang === 'vi' ? 'Mỗi dòng là một mẹo tham quan, hiện dạng danh sách cuối bài.' : 'One tip per line, shown as a checklist at the end of the article.'}</p>
            <label className="mt-3 block"><span className={lbl}>VI</span>
              <textarea rows={4} className={inp} value={(draft.visitorTips || []).map((x) => x.vi).join('\n')} placeholder={lang === 'vi' ? 'Gửi xe ở đâu…' : 'Where to park…'}
                onChange={(e) => set({ visitorTips: e.target.value.split('\n').map((line, i) => ({ vi: line, en: draft.visitorTips?.[i]?.en || '' })) })} /></label>
            <label className="mt-3 block"><span className={lbl}>EN</span>
              <textarea rows={4} className={inp} value={(draft.visitorTips || []).map((x) => x.en).join('\n')}
                onChange={(e) => set({ visitorTips: e.target.value.split('\n').map((line, i) => ({ en: line, vi: draft.visitorTips?.[i]?.vi || '' })) })} /></label>
          </section>

          <section className="rounded-3xl border border-line bg-white p-5 shadow-card">
            <h3 className={cardTitle}>{t(lang, 'tags')}</h3>
            <label className="mt-4 block"><span className={lbl}>{lang === 'vi' ? 'Nhập, cách nhau bằng dấu phẩy' : 'Comma-separated'}</span>
              <input className={inp} value={draft.tags.join(', ')} onChange={(e) => set({ tags: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} /></label>
            {draft.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {draft.tags.map((tag) => <span key={tag} className="rounded-full bg-beige border border-line px-3 py-1 text-[12px] font-medium text-primary">{tag}</span>)}
              </div>
            )}
          </section>

          <button type="button" onClick={onSave} disabled={saving} className={saveBtn + ' w-full justify-center !py-3.5'}>
            <Save size={16} /> {saving ? (lang === 'vi' ? 'Đang lưu…' : 'Saving…') : (lang === 'vi' ? 'Lưu bài viết' : 'Save article')}
          </button>
          <p className="text-center text-[11.5px] text-meta">{lang === 'vi' ? 'Bài mới cần lưu trước khi xem trước có nội dung.' : 'Save a new article before previewing its content.'}</p>
        </div>
      </div>
      <ImageCropModal
        source={cropState?.source || null}
        fileName={cropState?.fileName}
        initialPreset="original"
        queueInfo={cropState?.kind === 'gallery-new' && galleryCropQueue ? { current: galleryCropQueue.index + 1, total: galleryCropQueue.files.length } : undefined}
        onSkipAll={cropState?.kind === 'gallery-new' && galleryCropQueue && galleryCropQueue.files.length > 1 ? handleCropSkipAll : undefined}
        onCancel={handleCropCancel}
        onConfirm={handleCropConfirm}
      />
    </motion.div>
  );
}
