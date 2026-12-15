import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft, ArrowLeftRight, Bold, CornerDownLeft, Eye, ImagePlus, ListPlus, Pilcrow,
  Plus, Save, Trash2, Upload,
} from 'lucide-react';
import type { Article, ArticleSection, CategoryKey, CostTypeKey, TimeStatusKey } from '../types';
import { useApp } from '../context/AppContext';
import { t, CATEGORY_LABELS, TIME_LABELS, COST_LABELS } from '../i18n';
import { CATEGORIES, COSTS, DISTRICTS, TIMES } from '../components/FilterBar';
import { Badges } from '../components/Hero';
import { SafeImage } from '../components/Logo';
import { fileToCompressedDataUrl } from '../services/contentStore';

const inp = "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[14px] outline-none focus:border-accent focus:ring-2 focus:ring-accentLight/30 transition";
const lbl = "mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-primary";
type LField = 'vi' | 'en';

/* ---------------- one body-part card (Part 01..04) with VI/EN tabs + formatting toolbar ---------------- */
function PartCard({ n, note, section, onChange, hint }: {
  n: string; note: string; section: ArticleSection;
  onChange: (s: ArticleSection) => void; hint: string;
}) {
  const { lang } = useApp();
  const [tab, setTab] = useState<LField>('vi');
  const taRef = useRef<HTMLTextAreaElement>(null);
  const bodyText = (section.body || []).map((p) => p[tab]).join('\n\n');

  const apply = (fn: (text: string, s: number, e: number) => string) => {
    const ta = taRef.current; if (!ta) return;
    const s = ta.selectionStart ?? ta.value.length;
    const e = ta.selectionEnd ?? s;
    const next = fn(ta.value, s, e);
    setBodyText(next);
    window.requestAnimationFrame(() => { ta.focus(); });
  };
  const setBodyText = (text: string) => {
    const paras = text.split(/\n\n+/).filter((x) => x.trim().length > 0 || text.trim().length === 0);
    onChange({
      ...section,
      body: text.trim() === '' ? [] : paras.map((para, i) => ({
        vi: tab === 'vi' ? para : (section.body[i]?.vi || ''),
        en: tab === 'en' ? para : (section.body[i]?.en || ''),
      })),
    });
  };
  const toolBtn = "inline-flex items-center gap-1.5 rounded-lg border border-line bg-beige px-2.5 py-1.5 text-[12px] font-semibold text-primary hover:border-accent hover:bg-white transition-colors";

  return (
    <section className="rounded-3xl border border-line bg-white p-5 sm:p-6 shadow-card">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[10.5px] font-bold uppercase tracking-[0.24em] text-primary">{note}</p>
          <div className="mt-1 flex items-baseline gap-2.5">
            <span className="text-primary tabular text-[15px] font-bold">{n}</span>
            <input value={section.heading[tab]} placeholder={lang === 'vi' ? 'Tiêu đề mục…' : 'Section heading…'}
              onChange={(e) => onChange({ ...section, heading: { ...section.heading, [tab]: e.target.value } })}
              className="font-serif text-[20px] font-bold text-primaryDark bg-transparent outline-none border-b border-transparent focus:border-sage/70 w-[320px] max-w-full placeholder:text-meta/50" />
          </div>
        </div>
        <div className="flex rounded-full border border-line bg-beige p-0.5 text-[12px] font-bold" role="tablist" aria-label="Ngôn ngữ phần nội dung">
          {(['vi', 'en'] as LField[]).map((l) => (
            <button key={l} role="tab" aria-selected={tab === l} onClick={() => setTab(l)}
              className={`px-3.5 py-1.5 rounded-full uppercase transition-colors ${tab === l ? 'bg-primary text-white' : 'text-meta hover:text-primary'}`}>{l}</button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1.5 rounded-xl border border-line bg-white px-2.5 py-2">
        <span className="text-[10.5px] font-bold uppercase tracking-wider text-meta mr-1">{lang === 'vi' ? 'Định dạng:' : 'Format:'}</span>
        <button type="button" className={toolBtn} title={lang === 'vi' ? 'In đậm phần đang chọn' : 'Bold the selection'}
          onClick={() => apply((text, s, e) => text.slice(0, s) + '**' + (text.slice(s, e) || (lang === 'vi' ? 'chữ đậm' : 'bold text')) + '**' + text.slice(e))}>
          <Bold size={13} /> {lang === 'vi' ? 'Đậm' : 'Bold'}
        </button>
        <button type="button" className={toolBtn} title={lang === 'vi' ? 'Chèn đoạn mới tại con trỏ' : 'Insert a new paragraph at the cursor'}
          onClick={() => apply((text, s, e) => text.slice(0, s) + '\n\n' + text.slice(e))}>
          <Pilcrow size={13} /> {lang === 'vi' ? 'Đoạn mới' : 'New paragraph'}
        </button>
        <button type="button" className={toolBtn} title={lang === 'vi' ? 'Xuống dòng trong cùng đoạn' : 'Line break within the paragraph'}
          onClick={() => apply((text, s, e) => text.slice(0, s) + '\n' + text.slice(e))}>
          <CornerDownLeft size={13} /> {lang === 'vi' ? 'Xuống dòng' : 'Line break'}
        </button>
        <button type="button" className={toolBtn} title={lang === 'vi' ? 'Thêm dấu chấm đầu dòng cho các dòng đang chọn' : 'Bullet the selected lines'}
          onClick={() => apply((text, s, e) => {
            const sel = text.slice(s, e) || text.slice(text.lastIndexOf('\n', s - 1) + 1, text.indexOf('\n', e) === -1 ? text.length : text.indexOf('\n', e));
            const bulleted = sel.split('\n').map((l) => l.trim() ? '• ' + l.replace(/^•\s*/, '') : l).join('\n');
            return text.slice(0, s) + bulleted + text.slice(e);
          })}>
          <ListPlus size={13} /> {lang === 'vi' ? 'Danh sách' : 'List'}
        </button>
        <span className="ml-auto hidden md:inline text-[11px] text-meta italic">{hint}</span>
      </div>

      <textarea ref={taRef} rows={9} value={bodyText} placeholder={tab === 'vi' ? 'Viết nội dung…' : 'Write content…'}
        onChange={(e) => setBodyText(e.target.value)}
        className={inp + ' mt-3 leading-relaxed resize-y min-h-[180px]'} />
      <div className="mt-2 flex items-center justify-between text-[11.5px] text-meta">
        <span>{bodyText.trim().split(/\s+/).filter(Boolean).length} {lang === 'vi' ? 'từ' : 'words'} · {lang === 'vi' ? 'Hai dòng trống = đoạn mới · **chữ** = in đậm' : 'Blank line = new paragraph · **text** = bold'}</span>
        <span className="tabular">{bodyText.length} ký tự</span>
      </div>
    </section>
  );
}

/* ---------------- CMS-style full-page article editor ---------------- */
export default function ArticleEditor({ draft, onChange, onSave, onCancel }: {
  draft: Article;
  onChange: (a: Article) => void;
  onSave: () => void;
  onCancel: () => void;
}) {
  const { lang, showToast } = useApp();
  const coverFileRef = useRef<HTMLInputElement>(null);
  const galleryFileRef = useRef<HTMLInputElement>(null);
  const set = (patch: Partial<Article>) => onChange({ ...draft, ...patch });
  const setText = (field: 'title' | 'excerpt' | 'openingHours' | 'priceNote' | 'schedule', l: LField, v: string) =>
    onChange({ ...draft, [field]: { ...draft[field], [l]: v } });

  const onCover = async (f: File | undefined) => { if (!f) return; set({ heroImage: await fileToCompressedDataUrl(f) }); };
  const onGalleryUpload = async (files: FileList | null) => {
    if (!files) return;
    const imgs = await Promise.all([...files].slice(0, 8).map(async (f) => ({ src: await fileToCompressedDataUrl(f), caption: '' })));
    set({ gallery: [...draft.gallery, ...imgs] });
  };
  const moveGallery = (i: number, dir: -1 | 1) => {
    const g = [...draft.gallery]; const j = i + dir;
    if (j < 0 || j >= g.length) return;
    [g[i], g[j]] = [g[j], g[i]]; set({ gallery: g });
  };

  const sectionNotes: ('part1note' | 'part2note' | 'part3note' | 'part4note')[] = ['part1note', 'part2note', 'part3note', 'part4note'];
  const sections: ArticleSection[] = Array.from({ length: 4 }, (_, i) => draft.articleSections?.[i] || {
    heading: { vi: '', en: '' }, body: [],
  });
  const setSection = (i: number, s: ArticleSection) => {
    const next = [...sections]; next[i] = s; set({ articleSections: next });
  };

  const cardTitle = "font-serif text-[19px] font-bold text-primary";
  const saveBtn = "inline-flex items-center gap-2 rounded-full bg-primary text-white px-6 py-3 text-[13.5px] font-semibold hover:bg-accent transition-colors shadow-card";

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
        <a href={`/bai-viet/${draft.slug}`} target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-[12.5px] font-semibold text-primary hover:border-accent">
          <Eye size={14} /> {lang === 'vi' ? 'Xem trước' : 'Preview'}
        </a>
        <button onClick={onSave} className={saveBtn + ' !py-2.5'}><Save size={15} /> {lang === 'vi' ? 'Lưu bài viết' : 'Save article'}</button>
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
                    onChange({ ...draft, title: { ...draft.title, vi: v }, slug: slug || draft.slug });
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
              <span className="text-[11px] font-bold uppercase tracking-wider text-meta">16:9 · JPG/PNG</span>
            </div>
            {draft.heroImage ? (
              <div className="group relative mt-4 rounded-2xl overflow-hidden border border-line">
                <SafeImage src={draft.heroImage} alt="" ratioClass="aspect-[16/9]" className="w-full h-full object-cover" />
                <div className="absolute right-3 top-3 flex gap-2">
                  <button onClick={() => coverFileRef.current?.click()} className="inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-line px-3.5 py-2 text-[12px] font-semibold text-primary hover:border-accent"><Upload size={13} /> {lang === 'vi' ? 'Đổi ảnh' : 'Replace'}</button>
                  <button onClick={() => set({ heroImage: '' })} className="inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-line px-3.5 py-2 text-[12px] font-semibold text-primaryDark hover:border-primaryDark"><Trash2 size={13} /></button>
                </div>
              </div>
            ) : (
              <button onClick={() => coverFileRef.current?.click()} className="mt-4 flex w-full flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-line bg-beige py-10 text-primary hover:border-accent transition-colors">
                <ImagePlus size={30} /><span className="text-[13.5px] font-semibold">{lang === 'vi' ? 'Nhấn để tải ảnh bìa từ máy (tự nén)' : 'Click to upload a cover (auto-compressed)'}</span>
              </button>
            )}
            <input ref={coverFileRef} type="file" accept="image/*" className="hidden" onChange={(e) => onCover(e.target.files?.[0])} />
            <label className="mt-3 block"><span className={lbl}>{lang === 'vi' ? '…hoặc dán URL ảnh' : '…or paste an image URL'}</span>
              <input className={inp} value={draft.heroImage.startsWith('data:') ? '' : draft.heroImage} placeholder="https://images.unsplash.com/…" onChange={(e) => set({ heroImage: e.target.value })} /></label>
          </section>

          {/* 4 body parts */}
          {sections.map((s, i) => (
            <PartCard key={i} n={String(i + 1).padStart(2, '0')} note={t(lang, sectionNotes[i])}
              section={s} onChange={(v) => setSection(i, v)}
              hint={lang === 'vi' ? 'Chọn chữ → bấm “Đậm” để in đậm' : 'Select text → Bold'} />
          ))}

          {/* Gallery grid */}
          <section className="rounded-3xl border border-line bg-white p-5 sm:p-6 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className={cardTitle}>{t(lang, 'galleryMgr')} <span className="text-[13px] font-sans font-bold text-white bg-primary rounded-full px-2 py-0.5 tabular align-middle">{draft.gallery.length}</span></h3>
                <p className="mt-1 text-[12.5px] text-meta">{lang === 'vi' ? 'Ảnh mở trong Lightbox khi người đọc bấm vào. Chú thích hiện ở thanh dưới Lightbox.' : 'Photos open in the Lightbox. Captions show in its bottom bar.'}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => set({ gallery: [...draft.gallery, { src: '', caption: '' }] })} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2.5 text-[12.5px] font-semibold text-primary hover:border-accent"><Plus size={14} /> {t(lang, 'addImage')}</button>
                <button onClick={() => galleryFileRef.current?.click()} className="inline-flex items-center gap-1.5 rounded-full bg-primary text-white px-4 py-2.5 text-[12.5px] font-semibold hover:bg-accent"><Upload size={14} /> {t(lang, 'upload')}</button>
                <input ref={galleryFileRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => onGalleryUpload(e.target.files)} />
              </div>
            </div>
            {draft.gallery.length === 0 ? (
              <p className="mt-5 rounded-2xl border border-dashed border-line bg-beige py-8 text-center text-[13px] text-meta">{lang === 'vi' ? 'Chưa có ảnh — thêm bằng URL hoặc tải lên từ máy.' : 'No photos yet — add by URL or upload.'}</p>
            ) : (
              <div className="mt-5 grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {draft.gallery.map((g, gi) => (
                  <div key={gi} className="rounded-2xl border border-line bg-beige p-2.5">
                    <div className="relative rounded-xl overflow-hidden border border-line bg-beige2">
                      {g.src ? <SafeImage src={g.src} alt="" ratioClass="aspect-[4/3]" className="w-full h-full object-cover" />
                        : <div className="aspect-[4/3] flex items-center justify-center text-meta text-[12px] px-3 text-center">{lang === 'vi' ? 'Chưa có ảnh — dán URL bên dưới' : 'No image — paste a URL below'}</div>}
                      <span className="absolute left-2 top-2 rounded-full bg-primaryDark/60 text-white text-[10.5px] font-bold px-2 py-0.5 tabular">#{gi + 1}</span>
                    </div>
                    <input className={inp + ' mt-2 !py-2 !text-[12.5px]'} value={g.src.startsWith('data:') ? '' : g.src} placeholder={lang === 'vi' ? 'URL ảnh (để trống nếu đã tải lên)' : 'Image URL (blank if uploaded)'}
                      onChange={(e) => { const gal = [...draft.gallery]; gal[gi] = { ...gal[gi], src: e.target.value }; set({ gallery: gal }); }} />
                    <input className={inp + ' mt-2 !py-2 !text-[12.5px]'} value={g.caption} placeholder={t(lang, 'caption')}
                      onChange={(e) => { const gal = [...draft.gallery]; gal[gi] = { ...gal[gi], caption: e.target.value }; set({ gallery: gal }); }} />
                    <div className="mt-2 flex items-center gap-1.5">
                      <button title={lang === 'vi' ? 'Chuyển trái' : 'Move left'} onClick={() => moveGallery(gi, -1)} className="p-2 rounded-lg border border-line bg-white text-primary hover:border-accent disabled:opacity-40" disabled={gi === 0}><ArrowLeft size={13} /></button>
                      <button title={lang === 'vi' ? 'Chuyển phải' : 'Move right'} onClick={() => moveGallery(gi, 1)} className="p-2 rounded-lg border border-line bg-white text-primary hover:border-accent disabled:opacity-40" disabled={gi === draft.gallery.length - 1}><ArrowLeftRight size={13} /></button>
                      <button onClick={() => set({ gallery: draft.gallery.filter((_, x) => x !== gi) })} className="ml-auto inline-flex items-center gap-1 rounded-lg border border-line bg-white px-2.5 py-2 text-[11.5px] font-semibold text-primaryDark hover:border-primaryDark"><Trash2 size={12} /> {t(lang, 'del')}</button>
                    </div>
                  </div>
                ))}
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
                <select className={inp} value={draft.timeStatus} onChange={(e) => set({ timeStatus: e.target.value as TimeStatusKey })}>{TIMES.map((c) => <option key={c} value={c}>{TIME_LABELS[c][lang]}</option>)}</select></label>
              <label className="block"><span className={lbl}>{t(lang, 'categoryLbl')}</span>
                <select className={inp} value={draft.category} onChange={(e) => set({ category: e.target.value as CategoryKey })}>{CATEGORIES.map((c) => <option key={c} value={c}>{CATEGORY_LABELS[c][lang]}</option>)}</select></label>
              <label className="block"><span className={lbl}>{t(lang, 'costLbl')}</span>
                <select className={inp} value={draft.costType} onChange={(e) => set({ costType: e.target.value as CostTypeKey })}>{COSTS.map((c) => <option key={c} value={c}>{COST_LABELS[c][lang]}</option>)}</select></label>
              <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-line bg-beige px-4 py-3">
                <span className="text-[13px] font-semibold text-ink">{t(lang, 'featuredLbl')}</span>
                <input type="checkbox" checked={!!draft.featured} onChange={(e) => set({ featured: e.target.checked })} className="h-5 w-5 accent-[#328E1F]" />
              </label>
              <p className="text-[11.5px] text-meta -mt-1">{lang === 'vi' ? 'Bài nổi bật sẽ hiện ở khối Hero lớn trang chủ (chỉ 1 bài).' : 'The featured article becomes the big homepage hero (only one).'}</p>
            </div>
          </section>

          <section className="rounded-3xl border border-line bg-white p-5 shadow-card">
            <h3 className={cardTitle}>{t(lang, 'infoBox')}</h3>
            <div className="mt-4 grid gap-3.5">
              <label className="block"><span className={lbl}>{t(lang, 'districtLbl')}</span>
                <select className={inp} value={draft.district} onChange={(e) => set({ district: e.target.value })}>{DISTRICTS.map((c) => <option key={c}>{c}</option>)}</select></label>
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

          <button onClick={() => { showToast(lang === 'vi' ? 'Nhớ bấm Lưu bài viết (thanh trên cùng) để áp dụng' : 'Press Save (top bar) to apply'); onSave(); }} className={saveBtn + ' w-full justify-center !py-3.5'}>
            <Save size={16} /> {lang === 'vi' ? 'Lưu bài viết' : 'Save article'}
          </button>
          <p className="text-center text-[11.5px] text-meta">{lang === 'vi' ? 'Bài mới cần lưu trước khi xem trước có nội dung.' : 'Save a new article before previewing its content.'}</p>
        </div>
      </div>
    </motion.div>
  );
}
