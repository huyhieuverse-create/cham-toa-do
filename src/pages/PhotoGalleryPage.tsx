import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Camera, MapPin, Maximize2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { loc, t } from '../i18n';
import { SafeImage } from '../components/Logo';
import type { PhotoEssay } from '../types';

export default function PhotoGalleryPage() {
  const { lang, store, openLightbox } = useApp();
  const location = useLocation();
  const preselect = (location.state as { essay?: string } | null)?.essay;
  const [selectedSlug, setSelectedSlug] = useState<string | null>(preselect || null);

  useEffect(() => { if (preselect) setSelectedSlug(preselect); }, [preselect]);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }); }, [selectedSlug]);

  const selected: PhotoEssay | undefined = useMemo(() => store.photoEssays.find((e) => e.slug === selectedSlug), [store, selectedSlug]);

  if (selected) {
    return (
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8 pb-20">
        <div className="flex flex-wrap items-center gap-4">
          <Link to="/?category=khac" className="inline-flex items-center gap-1.5 text-[12.5px] font-bold uppercase tracking-wider text-meta hover:text-primary transition-colors">
            <ArrowLeft size={15} /> {lang === 'vi' ? 'Quay lại mục Khác' : 'Back to Other'}
          </Link>
          <span className="text-line">/</span>
          <button onClick={() => setSelectedSlug(null)} className="inline-flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-wider text-accent hover:text-primary transition-colors">
            {t(lang, 'viewAllPhotos')}
          </button>
        </div>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mt-6 max-w-3xl">
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.26em] text-accent"><Camera size={14} /> {lang === 'vi' ? 'Chuyện văn hoá' : 'Cultural Stories'} · {selected.date}</p>
          <h1 className="mt-3 font-serif text-[30px] sm:text-[40px] leading-tight font-bold text-primary">{loc(lang, selected.title)}</h1>
          <p className="mt-3 text-[15.5px] leading-relaxed text-meta">{loc(lang, selected.excerpt)}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[12.5px] text-meta"><MapPin size={13} className="text-accent" />{selected.location}</span>
            <span className="text-[12.5px] text-meta">{t(lang, 'author')}: {selected.author}</span>
            <button onClick={() => openLightbox(selected.gallery, 0, loc(lang, selected.title))} className="inline-flex items-center gap-2 rounded-full bg-primary text-white px-5 py-2.5 text-[13px] font-semibold hover:bg-accent transition-colors"><Maximize2 size={14} /> {t(lang, 'viewGallery')} ({selected.gallery.length})</button>
          </div>
        </motion.div>

        <div className="mt-8 columns-2 md:columns-3 gap-4 [column-fill:balance]">
          {selected.gallery.map((g, i) => (
            <button key={i} onClick={() => openLightbox(selected.gallery, i, loc(lang, selected.title))}
              className={`img-zoom group relative mb-4 block w-full overflow-hidden rounded-2xl border border-line text-left break-inside-avoid ${i % 3 === 0 ? '' : ''}`}>
              <SafeImage src={g.src} alt={g.caption} ratioClass={i % 3 === 0 ? 'aspect-[4/3]' : i % 3 === 1 ? 'aspect-[3/4]' : 'aspect-square'} className="w-full h-full object-cover" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primaryDark/75 via-primaryDark/25 to-transparent text-white text-[12px] leading-snug px-4 pb-3 pt-10 opacity-0 group-hover:opacity-100 transition-opacity">{g.caption}</span>
              <span className="absolute right-3 top-3 tabular rounded-full bg-primaryDark/55 text-white text-[10.5px] font-bold px-2 py-0.5">{i + 1}/{selected.gallery.length}</span>
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {selected.tags.map((tag) => <Link key={tag} to={`/?q=${encodeURIComponent(tag)}`} className="rounded-full bg-white border border-line px-3.5 py-1.5 text-[12.5px] font-medium text-ink/80 hover:border-accent hover:text-primary transition-colors">{tag}</Link>)}
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 py-10 pb-20">
      <Link to="/?category=khac" className="mb-5 inline-flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-wider text-accent hover:text-primary transition-colors">
        <ArrowLeft size={15} /> {lang === 'vi' ? 'Quay lại mục Khác' : 'Back to Other'}
      </Link>
      <div>
        <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.28em] text-accent"><Camera size={14} /> {lang === 'vi' ? 'Chuyện văn hoá' : 'Cultural Stories'}</p>
        <h1 className="mt-3 font-brand text-[36px] sm:text-[44px] leading-[1.05] font-normal text-primaryDark">{lang === 'vi' ? 'Chuyện văn hoá' : 'Cultural Stories'}</h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-meta">{t(lang, 'photoEssaysSub')}</p>
      </div>

      {store.photoEssays.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-sage/70 bg-white px-6 py-16 text-center shadow-card">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-beige2 border border-sage/60 text-primaryAccessible">
            <Camera size={28} />
          </span>
          <h2 className="mt-5 font-serif text-[22px] font-bold text-primaryDark">
            {lang === 'vi' ? 'Nội dung Chuyện văn hoá đang được tổng hợp' : 'Cultural stories are being curated'}
          </h2>
          <p className="mt-2 max-w-md mx-auto text-[14.5px] leading-relaxed text-meta">
            {lang === 'vi'
              ? 'Các câu chuyện văn hoá và bộ ảnh thực tế do đội ngũ Chấm Toạ Độ thực hiện sẽ sớm ra mắt tại đây.'
              : 'Cultural stories and real photography curated by Cham Toa Do will launch here soon.'}
          </p>
          <Link to="/?category=khac" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primaryAccessible text-white px-6 py-3 text-[13.5px] font-semibold hover:bg-primaryDark transition-colors">
            <ArrowLeft size={16} /> {lang === 'vi' ? 'Quay lại mục Khác' : 'Back to Other'}
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {store.photoEssays.map((e, i) => (
            <motion.article key={e.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: (i % 3) * 0.08, duration: 0.5 }}
              className="group bg-white border border-line rounded-3xl overflow-hidden shadow-card hover:shadow-lift transition-shadow">
              <button onClick={() => setSelectedSlug(e.slug)} className="block w-full text-left" aria-label={loc(lang, e.title)}>
                <div className="img-zoom relative">
                  <SafeImage src={e.cover} alt={loc(lang, e.title)} ratioClass="aspect-[4/3]" className="w-full h-full object-cover" />
                  <span className="absolute left-3 top-3 rounded-full bg-beige/95 border border-line px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide text-primary inline-flex items-center gap-1"><MapPin size={11} />{e.location}</span>
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-primaryDark/65 text-white backdrop-blur px-3 py-1.5 text-[11.5px] font-semibold"><Maximize2 size={12} />{e.gallery.length} {lang === 'vi' ? 'ảnh' : 'photos'}</span>
                </div>
              </button>
              <div className="p-5">
                <p className="text-[11px] text-meta">{e.date}</p>
                <button onClick={() => setSelectedSlug(e.slug)} className="text-left">
                  <h2 className="mt-1.5 font-serif text-[20px] leading-snug font-bold text-ink"><span className="link-underline">{loc(lang, e.title)}</span></h2>
                </button>
                <p className="mt-2 text-[13.5px] leading-relaxed text-meta line-clamp-3">{loc(lang, e.excerpt)}</p>
                <div className="mt-4 flex gap-2">
                  <button onClick={() => setSelectedSlug(e.slug)} className="rounded-full bg-primary text-white px-4 py-2 text-[12.5px] font-semibold hover:bg-accent transition-colors">{lang === 'vi' ? 'Xem chi tiết' : 'View story'}</button>
                  <button onClick={() => openLightbox(e.gallery, 0, loc(lang, e.title))} className="rounded-full border border-line bg-white px-4 py-2 text-[12.5px] font-semibold text-primary hover:border-accent transition-colors inline-flex items-center gap-1.5"><Maximize2 size={13} /> Lightbox</button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </main>
  );
}
