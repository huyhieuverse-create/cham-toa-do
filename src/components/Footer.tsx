import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Crop, Facebook, ImagePlus, PenLine, Send, Upload, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t, FB_URL, stext, CATEGORY_LABELS, TIME_LABELS, COST_LABELS } from '../i18n';
import { addSubmission, addContribution } from '../services/contentStore';
import { CATEGORIES, COSTS, DISTRICTS, TIMES } from './FilterBar';
import RichTextBlock from './RichTextBlock';
import { textToSections } from '../services/richText';
import { useUndoRedo } from '../utils/useUndoRedo';
import type { Article, CategoryKey, CostTypeKey, ImageOrientation, TimeStatusKey } from '../types';
import { Wordmark } from './Logo';
import ImageCropModal, { type CropResult } from './ImageCropModal';
import type { NavSignal } from './Header';
import { Mail, MapPin } from 'lucide-react';

export function EventModal() {
  const { eventOpen, setEventOpen, lang, showToast } = useApp();
  const [form, setForm] = useState({ name: '', time: '', location: '', source: '', category: 'su-kien-van-hoa', cost: 'mien-phi' });
  const [sent, setSent] = useState(false);
  const [mode, setMode] = useState<'event' | 'article'>('event');
  const close = () => { setEventOpen(false); window.setTimeout(() => { setSent(false); setMode('event'); }, 300); };
  useEffect(() => {
    if (!eventOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventOpen]);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    addSubmission({ ...form, at: new Date().toISOString() });
    setSent(true); showToast(t(lang, 'sentOk'));
  };
  const input = "w-full rounded-xl border border-line bg-white px-4 py-3 text-[14px] outline-none focus:border-accent focus:ring-2 focus:ring-accentLight/30 transition placeholder:text-[#5A6B5A]";
  return (
    <AnimatePresence>
      {eventOpen && (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-6">
          <motion.div key="ov" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-ink/50" onClick={close} />
          <motion.div key="md" initial={{ opacity: 0, y: 36, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[640px] max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-beige border border-line shadow-lift" role="dialog" aria-modal="true" aria-label={t(lang, 'submitTitle')}>
            <div className="flex items-center justify-between px-6 pt-5">
              <Wordmark lang={lang} />
              <button onClick={close} aria-label={t(lang, 'close')} className="p-2 text-meta hover:text-primary"><X size={20} /></button>
            </div>
            <div className="px-6 pb-7 pt-3">
              {!sent && (
                <div className="mb-4 flex rounded-full border border-sage/60 bg-white p-1" role="tablist" aria-label="Loại gửi">
                  <button role="tab" aria-selected={mode === 'event'} onClick={() => setMode('event')} className={`flex-1 rounded-full px-4 py-2 text-[12.5px] font-bold transition-colors ${mode === 'event' ? 'bg-primary text-white' : 'text-primaryDark'}`}>{lang === 'vi' ? 'Gửi sự kiện' : 'Submit event'}</button>
                  <button role="tab" aria-selected={mode === 'article'} onClick={() => setMode('article')} className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-bold transition-colors ${mode === 'article' ? 'bg-primary text-white' : 'text-primaryDark'}`}><PenLine size={13} />{lang === 'vi' ? 'Đóng góp bài viết' : 'Contribute article'}</button>
                </div>
              )}
              {sent ? (
                <div className="text-center py-8">
                  <CheckCircle2 size={52} className="mx-auto text-accent" />
                  <h2 className="mt-4 font-serif text-[24px] font-bold text-primary">{t(lang, 'submitTitle')}</h2>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-meta max-w-sm mx-auto">{mode === 'article' ? (lang === 'vi' ? 'Cảm ơn bạn! Bài đóng góp đã vào hàng chờ duyệt. Admin sẽ xem xét và đăng lên trang khi phù hợp.' : 'Thank you! Your contribution is in the review queue. An editor will review and publish it when suitable.') : t(lang, 'sentOk')}</p>
                  <button onClick={close} className="mt-6 rounded-full bg-primary text-white px-7 py-3 text-[14px] font-semibold hover:bg-accent transition-colors">{t(lang, 'close')}</button>
                </div>
              ) : mode === 'article' ? (
                <ArticleContribForm input={input} onDone={() => setSent(true)} />
              ) : (
                <>
                  <h2 className="font-serif text-[26px] font-bold text-primary">{t(lang, 'submitTitle')}</h2>
                  <p className="mt-1.5 text-[13.5px] text-meta">{lang === 'vi' ? 'Bạn tổ chức triển lãm, workshop hay sự kiện văn hoá tại Hà Nội? Gửi thông tin để Chấm Toạ Độ xem xét đăng tải.' : 'Organising an exhibition, workshop or cultural event in Hanoi? Send details for editorial review.'}</p>
                  <form onSubmit={submit} className="mt-5 space-y-3.5">
                    <label className="block"><span className="mb-1.5 block text-[12px] font-bold uppercase tracking-wider text-primary">{t(lang, 'eventName')} *</span>
                      <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={input} placeholder={lang === 'vi' ? 'Ví dụ: Triển lãm tranh sơn mài tại…' : 'E.g. Lacquer painting exhibition at…'} /></label>
                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <label className="block"><span className="mb-1.5 block text-[12px] font-bold uppercase tracking-wider text-primary">{t(lang, 'eventTime')} *</span>
                        <input required value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className={input} placeholder={lang === 'vi' ? '20/12/2026 – 15/01/2027' : 'Dec 20 – Jan 15'} /></label>
                      <label className="block"><span className="mb-1.5 block text-[12px] font-bold uppercase tracking-wider text-primary">{t(lang, 'eventLocation')} *</span>
                        <input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className={input} placeholder={lang === 'vi' ? 'Tên địa điểm, quận' : 'Venue, district'} /></label>
                    </div>
                    <div className="grid grid-cols-2 gap-3.5">
                      <label className="block"><span className="mb-1.5 block text-[12px] font-bold uppercase tracking-wider text-primaryDark">{t(lang, 'category')}</span>
                        <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={input}>{CATEGORIES.map((c) => <option key={c} value={c}>{CATEGORY_LABELS[c][lang]}</option>)}</select></label>
                      <label className="block"><span className="mb-1.5 block text-[12px] font-bold uppercase tracking-wider text-primaryDark">{t(lang, 'cost')}</span>
                        <select value={form.cost} onChange={(e) => setForm({ ...form, cost: e.target.value })} className={input}>{COSTS.map((c) => <option key={c} value={c}>{COST_LABELS[c][lang]}</option>)}</select></label>
                    </div>
                    <label className="block"><span className="mb-1.5 block text-[12px] font-bold uppercase tracking-wider text-primary">{t(lang, 'sourceLink')}</span>
                      <input type="url" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} className={input} placeholder="https://…" /></label>
                    <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary text-white py-3.5 text-[14.5px] font-semibold hover:bg-accent transition-colors">
                      <Send size={16} /> {t(lang, 'send')}
                    </button>
                  </form>
                  <div className="mt-5 flex items-center gap-3 text-[12px] text-meta"><span className="h-px flex-1 bg-line" />{lang === 'vi' ? 'hoặc' : 'or'}<span className="h-px flex-1 bg-line" /></div>
                  <a href={FB_URL} target="_blank" rel="noreferrer" className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/30 bg-white py-3.5 text-[14px] font-semibold text-primary hover:border-accent hover:text-accent transition-colors">
                    <Facebook size={17} /> {t(lang, 'msgFb')}
                  </a>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ---------------- visitor article contribution (goes to the admin review queue) ---------------- */
function ArticleContribForm({ input, onDone }: { input: string; onDone: () => void }) {
  const { lang, showToast } = useApp();
  const fileRef = useRef<HTMLInputElement>(null);
  const [f, setF] = useState({
    title: '', contactName: '', contactEmail: '', category: 'khac' as CategoryKey, district: DISTRICTS[1],
    timeStatus: 'dang-dien-ra' as TimeStatusKey, costType: 'mien-phi' as CostTypeKey,
    startDate: '', endDate: '', datesText: '', address: '', hours: '', price: '',
    cover: '', heroOrientation: 'auto' as ImageOrientation, excerpt: '', content: '', source: '',
  });
  const [cropSource, setCropSource] = useState<File | string | null>(null);
  const formHistory = useUndoRedo<typeof f>(60, 400);
  const fRef = useRef(f);
  fRef.current = f;
  const set = (patch: Partial<typeof f>, immediate = false) => {
    formHistory.push(fRef.current, { immediate });
    setF((s) => ({ ...s, ...patch }));
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return;
      const mod = e.ctrlKey || e.metaKey;
      if (!mod) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-ctd-wysiwyg="1"]')) return;
      const k = e.key.toLowerCase();
      if (k === 'z' && !e.shiftKey) {
        const prev = formHistory.undo(fRef.current);
        if (prev) {
          e.preventDefault();
          setF(prev);
          showToast(lang === 'vi' ? 'Đã hoàn tác' : 'Undone');
        }
      } else if (k === 'y' || (k === 'z' && e.shiftKey)) {
        const next = formHistory.redo(fRef.current);
        if (next) {
          e.preventDefault();
          setF(next);
          showToast(lang === 'vi' ? 'Đã làm lại' : 'Redone');
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [formHistory, lang, showToast]);
  const lblCls = "mb-1.5 block text-[12px] font-bold uppercase tracking-wider text-primary";
  const onCover = (file: File | undefined) => {
    if (!file) return;
    setCropSource(file);
    if (fileRef.current) fileRef.current.value = '';
  };
  const onCropConfirm = (res: CropResult) => {
    set({ cover: res.dataUrl, heroOrientation: res.orientation }, true);
    setCropSource(null);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.contactName.trim() && !f.contactEmail.trim()) {
      showToast(lang === 'vi' ? 'Nhập tên hoặc email để admin liên hệ khi duyệt bài' : 'Add a name or email so editors can reach you');
      return;
    }
    const slug = f.title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'dong-gop';
    const bulletTips = f.content.split('\n').filter((l) => l.trim().startsWith('•')).map((l) => l.trim().replace(/^•\s*/, ''));
    const article: Article = {
      id: 'u' + Date.now(), slug, title: { vi: f.title, en: f.title }, excerpt: { vi: f.excerpt, en: f.excerpt },
      category: f.category, timeStatus: f.timeStatus,
      startDate: f.startDate || null, endDate: f.endDate || null,
      costType: f.costType, priceNote: { vi: f.price || (f.costType === 'mien-phi' ? 'Miễn phí tham quan' : 'Có bán vé, xem chi tiết'), en: f.price },
      district: f.district, address: f.address, openingHours: { vi: f.hours, en: f.hours },
      dates: f.datesText, schedule: { vi: '', en: '' },
      heroImage: f.cover, heroOrientation: f.heroOrientation, gallery: f.cover ? [{ src: f.cover, caption: 'Ảnh đóng góp', orientation: f.heroOrientation }] : [],
      articleSections: textToSections(f.content, f.content, []),
      visitorTips: bulletTips.map((line) => ({ vi: line, en: line })),
      tags: [], author: f.contactName.trim() ? `${lang === 'vi' ? 'Bạn đọc' : 'Reader'}: ${f.contactName.trim()}` : (lang === 'vi' ? 'Bạn đọc đóng góp' : 'Reader contribution'),
      updatedAt: new Date().toLocaleDateString('vi-VN'), createdAt: Date.now(), views: 0, featured: false,
      mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((f.address + ' ' + f.district + ' Hà Nội').trim())}`,
      sourceUrl: f.source || '',
    };
    addContribution({
      id: 'c' + Date.now(), kind: 'article', status: 'pending',
      createdAt: new Date().toISOString(), contactName: f.contactName, contactEmail: f.contactEmail, article,
    });
    onDone();
  };

  return (
    <>
      <h2 className="font-serif text-[26px] font-bold text-primary">{lang === 'vi' ? 'Đóng góp bài viết' : 'Contribute an article'}</h2>
      <p className="mt-1.5 text-[13.5px] text-meta">{lang === 'vi' ? 'Gửi bài về một bảo tàng, triển lãm, workshop hay sự kiện bạn đã trải nghiệm. Bài sẽ vào hàng chờ, admin duyệt rồi mới đăng lên trang.' : 'Send a post about a museum, exhibition, workshop or event you experienced. It enters the review queue, editors publish it after approval.'}</p>
      <form onSubmit={submit} className="mt-5 space-y-3.5">
        <label className="block"><span className={lblCls}>{lang === 'vi' ? 'Tiêu đề bài *' : 'Article title *'}</span>
          <input required value={f.title} onChange={(e) => set({ title: e.target.value })} className={input} placeholder={lang === 'vi' ? 'Ví dụ: Một ngày ở Bảo tàng Dân tộc học' : 'E.g. A day at the Museum of Ethnology'} /></label>
        <div className="grid sm:grid-cols-2 gap-3.5">
          <label className="block"><span className={lblCls}>{lang === 'vi' ? 'Tên người gửi' : 'Your name'}</span>
            <input value={f.contactName} onChange={(e) => set({ contactName: e.target.value })} className={input} /></label>
          <label className="block"><span className={lblCls}>Email</span>
            <input type="email" value={f.contactEmail} onChange={(e) => set({ contactEmail: e.target.value })} className={input} placeholder="you@email.com" /></label>
        </div>
        <div className="grid grid-cols-2 gap-3.5">
          <label className="block"><span className={lblCls}>{t(lang, 'category')}</span>
            <select value={f.category} onChange={(e) => set({ category: e.target.value as CategoryKey })} className={input}>{CATEGORIES.map((c) => <option key={c} value={c}>{CATEGORY_LABELS[c][lang]}</option>)}</select></label>
          <label className="block"><span className={lblCls}>{t(lang, 'district')}</span>
            <select value={f.district} onChange={(e) => set({ district: e.target.value })} className={input}>{DISTRICTS.map((d) => <option key={d}>{d}</option>)}</select></label>
          <label className="block"><span className={lblCls}>{t(lang, 'time')}</span>
            <select value={f.timeStatus} onChange={(e) => set({ timeStatus: e.target.value as TimeStatusKey })} className={input}>{TIMES.map((c) => <option key={c} value={c}>{TIME_LABELS[c][lang]}</option>)}</select></label>
          <label className="block"><span className={lblCls}>{t(lang, 'cost')}</span>
            <select value={f.costType} onChange={(e) => set({ costType: e.target.value as CostTypeKey })} className={input}>{COSTS.map((c) => <option key={c} value={c}>{COST_LABELS[c][lang]}</option>)}</select></label>
        </div>
        <div className="grid grid-cols-2 gap-3.5">
          <label className="block"><span className={lblCls}>{lang === 'vi' ? 'Ngày bắt đầu' : 'Start date'}</span>
            <input type="date" value={f.startDate} onChange={(e) => set({ startDate: e.target.value })} className={input} /></label>
          <label className="block"><span className={lblCls}>{lang === 'vi' ? 'Ngày kết thúc' : 'End date'}</span>
            <input type="date" value={f.endDate} onChange={(e) => set({ endDate: e.target.value })} className={input} /></label>
        </div>
        <label className="block"><span className={lblCls}>{t(lang, 'address')}</span>
          <input value={f.address} onChange={(e) => set({ address: e.target.value })} className={input} placeholder={lang === 'vi' ? 'Số nhà, tên đường…' : 'Street address…'} /></label>
        <div className="grid sm:grid-cols-2 gap-3.5">
          <label className="block"><span className={lblCls}>{t(lang, 'openingHours')}</span>
            <input value={f.hours} onChange={(e) => set({ hours: e.target.value })} className={input} placeholder="08:00 – 17:00" /></label>
          <label className="block"><span className={lblCls}>{t(lang, 'ticketPrice')}</span>
            <input value={f.price} onChange={(e) => set({ price: e.target.value })} className={input} placeholder={lang === 'vi' ? '40.000đ; miễn vé cho...' : '40,000đ; free for...'} /></label>
        </div>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <span className="block text-[12px] font-bold uppercase tracking-wider text-primary">{lang === 'vi' ? 'Ảnh bìa' : 'Cover image'}</span>
            <div className="flex flex-wrap gap-1">
              {([
                { key: 'auto', label: lang === 'vi' ? 'Tự động' : 'Auto' },
                { key: 'landscape', label: lang === 'vi' ? 'Ngang' : 'Wide' },
                { key: 'portrait', label: lang === 'vi' ? 'Dọc' : 'Tall' },
                { key: 'square', label: lang === 'vi' ? 'Vuông' : 'Sq' },
              ] as { key: ImageOrientation; label: string }[]).map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => set({ heroOrientation: opt.key }, true)}
                  className={`rounded-full border px-2 py-0.5 text-[10.5px] font-bold transition-colors ${
                    f.heroOrientation === opt.key ? 'border-primary bg-primary text-white' : 'border-line bg-white text-meta hover:border-accent'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <input value={f.cover.startsWith('data:') ? '' : f.cover} onChange={(e) => set({ cover: e.target.value })} className={input + ' flex-1'} placeholder="https://…" />
            <button type="button" onClick={() => fileRef.current?.click()} className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-3.5 text-[12.5px] font-semibold text-primaryDark hover:border-primary"><Upload size={14} />{t(lang, 'upload')}</button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => onCover(e.target.files?.[0])} />
          </div>
          {f.cover && (
            <div className="mt-2.5 relative rounded-xl border border-line bg-beige2 p-2 flex justify-center">
              <img
                src={f.cover}
                alt=""
                className={`rounded-lg ${
                  f.heroOrientation === 'portrait'
                    ? 'max-h-60 w-auto object-contain'
                    : f.heroOrientation === 'square'
                      ? 'h-40 w-40 object-cover'
                      : 'max-h-44 w-full object-contain'
                }`}
              />
              <button
                type="button"
                onClick={() => setCropSource(f.cover)}
                className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-line bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-primary hover:border-accent"
              >
                <Crop size={12} /> {lang === 'vi' ? 'Cắt lại' : 'Re-crop'}
              </button>
            </div>
          )}
        </div>
        <label className="block"><span className={lblCls}>{lang === 'vi' ? 'Tóm tắt ngắn *' : 'Short summary *'}</span>
          <textarea required rows={2} value={f.excerpt} onChange={(e) => set({ excerpt: e.target.value })} className={input} /></label>
        <div>
          <span className={lblCls}>{lang === 'vi' ? 'Nội dung bài viết *' : 'Article content *'}</span>
          <RichTextBlock value={f.content} onChange={(v) => set({ content: v })} rows={10} />
          <p className="mt-1.5 text-[11.5px] text-meta italic">{lang === 'vi' ? 'Mẹo: tạo danh sách dấu chấm trong bài để tự động tách thành mục kinh nghiệm tham quan; nhấn Ctrl+Z để hoàn tác.' : 'Tip: create bulleted lists to populate visiting tips after approval; press Ctrl+Z to undo.'}</p>
        </div>
        <label className="block"><span className={lblCls}>{t(lang, 'sourceLink')}</span>
          <input type="url" value={f.source} onChange={(e) => set({ source: e.target.value })} className={input} placeholder="https://…" /></label>
        <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary text-white py-3.5 text-[14.5px] font-semibold hover:bg-primaryDark transition-colors">
          <ImagePlus size={16} /> {lang === 'vi' ? 'Gửi bài chờ duyệt' : 'Submit for review'}
        </button>
      </form>
      <ImageCropModal
        source={cropSource}
        fileName="cover"
        initialPreset="original"
        onCancel={() => setCropSource(null)}
        onConfirm={onCropConfirm}
      />
    </>
  );
}

export function Footer({ onNavigate }: { onNavigate?: (s: NavSignal) => void }) {
  const { lang, setEventOpen, store } = useApp();
  const districts = ['Ba Đình', 'Hoàn Kiếm', 'Đống Đa', 'Cầu Giấy', 'Tây Hồ', 'Nam Từ Liêm'];
  return (
    <footer className="bg-primaryDark text-beige">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="min-w-0 md:col-span-4">
          <Wordmark lang={lang} light large />
          <p className="mt-5 text-[14px] leading-relaxed text-beige/75 max-w-sm">{stext(store.settings, lang, 'footerAbout', 'footerAbout')}</p>
          <a href={FB_URL} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full border border-beige/30 px-5 py-2.5 text-[13px] font-semibold hover:bg-accentLight hover:border-accentLight hover:text-primaryDark transition-colors">
            <Facebook size={16} /> {t(lang, 'followFb')}
          </a>
        </div>
        <nav className="min-w-0 md:col-span-2" aria-label={t(lang, 'explore')}>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.28em] text-accentLight">{t(lang, 'explore')}</h3>
          <ul className="mt-4 space-y-2.5 text-[14px]">
            <li><button onClick={() => onNavigate?.({ kind: 'ongoing' })} className="hover:text-sage transition-colors">{t(lang, 'ctaExplore')}</button></li>
            <li><button onClick={() => onNavigate?.({ kind: 'category', category: 'bao-tang' })} className="hover:text-sage transition-colors">{t(lang, 'ctaDirectory')}</button></li>
            <li><button onClick={() => onNavigate?.({ kind: 'category', category: 'su-kien-van-hoa' })} className="hover:text-sage transition-colors">{t(lang, 'navCulture')}</button></li>
            <li><Link to="/chuyen-van-hoa" className="hover:text-sage transition-colors">{t(lang, 'photoEssaysTitle')}</Link></li>
            <li><button onClick={() => setEventOpen(true)} className="hover:text-accentLight transition-colors">{t(lang, 'submitEvent')}</button></li>
          </ul>
        </nav>
        <div className="min-w-0 md:col-span-2">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.28em] text-accentLight">{t(lang, 'districts')}</h3>
          <ul className="mt-4 space-y-2.5 text-[14px]">
            {districts.map((d) => <li key={d}><button onClick={() => onNavigate?.({ kind: 'district', district: d })} className="hover:text-sage transition-colors">{d}</button></li>)}
          </ul>
        </div>
        <div className="min-w-0 md:col-span-4">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.28em] text-accentLight">Chấm Toạ Độ</h3>
          <ul className="mt-4 space-y-3 text-[13.5px]">
            <li><a href="mailto:chamtoado.ajc@gmail.com" className="inline-flex items-start gap-1.5 whitespace-nowrap hover:text-sage transition-colors"><Mail size={14} className="mt-0.5 shrink-0" />chamtoado.ajc@gmail.com</a></li>
            <li className="inline-flex items-start gap-1.5 text-beige/85"><MapPin size={14} className="mt-0.5 shrink-0" /><span>36 Xuân Thủy, Dịch Vọng Hậu,<br />Cầu Giấy, Hà Nội</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-beige/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-3 text-[12px] text-beige/60">
          <p>{t(lang, 'allRights')}</p>
          <p className="tracking-[0.2em] uppercase">Hà Nội · Vietnam</p>
        </div>
      </div>
    </footer>
  );
}
