import { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Film, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { isVideoMedia } from '../services/mediaStorage';
import { resolveAssetUrl } from './Logo';
import { t } from '../i18n';

export default function Lightbox() {
  const { lightbox, closeLightbox, setLbIndex, lang } = useApp();
  const touchX = useRef<number | null>(null);
  const open = !!lightbox;
  const images = lightbox?.images || [];
  const idx = lightbox?.index || 0;

  const next = useCallback(() => setLbIndex(idx + 1), [idx, setLbIndex]);
  const prev = useCallback(() => setLbIndex(idx - 1), [idx, setLbIndex]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, closeLightbox, next, prev]);

  return createPortal(
    <AnimatePresence>
      {open && images[idx] && (
        <motion.div key="lb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] bg-primaryDark/95 backdrop-blur-sm flex flex-col"
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 48) (dx < 0 ? next : prev)();
            touchX.current = null;
          }}
          role="dialog" aria-modal="true" aria-label={lightbox?.title || 'Lightbox'}>
          {/* top bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 text-beige">
            <div className="min-w-0">
              <p className="truncate font-serif text-[16px] sm:text-[18px] font-semibold">{lightbox?.title}</p>
              <p className="text-[11px] tracking-[0.2em] uppercase text-beige/60 tabular">{t(lang, 'lightboxOf')} {idx + 1} / {images.length} · {t(lang, 'tipsKb')}</p>
            </div>
            <button onClick={closeLightbox} aria-label="Đóng (Esc)" className="ml-4 shrink-0 w-10 h-10 rounded-full border border-white/25 flex items-center justify-center hover:bg-white hover:text-ink transition-colors"><X size={18} /></button>
          </div>

          {/* stage */}
          <div className="relative flex-1 min-h-0 flex items-center justify-center px-2 sm:px-20 pb-4" onClick={(e) => { if (e.target === e.currentTarget) closeLightbox(); }}>
            <button onClick={prev} aria-label="Ảnh trước (←)" className="absolute left-3 sm:left-5 z-10 w-11 h-11 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-primary transition-colors"><ChevronLeft size={22} /></button>
            <AnimatePresence mode="wait">
              {isVideoMedia(images[idx]) ? (
                <motion.div key={idx} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="max-h-full max-w-full flex items-center justify-center">
                  <video src={resolveAssetUrl(images[idx].src)} controls playsInline preload="metadata" className="max-h-[75vh] max-w-full rounded-lg shadow-2xl bg-black" />
                </motion.div>
              ) : (
                <motion.img key={idx} src={resolveAssetUrl(images[idx].src)} alt={images[idx].caption}
                  initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="max-h-full max-w-full object-contain rounded-lg shadow-2xl select-none"
                  draggable={false} onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0.25'; }} />
              )}
            </AnimatePresence>
            <button onClick={next} aria-label="Ảnh sau (→)" className="absolute right-3 sm:right-5 z-10 w-11 h-11 rounded-full bg-white/10 border border-white/20 text-white flex items-center justify-center hover:bg-primary transition-colors"><ChevronRight size={22} /></button>
          </div>

          {/* caption bar + thumbs */}
          <div className="px-4 sm:px-6 pb-5">
            <p className="text-center text-beige/90 text-[13.5px] max-w-2xl mx-auto">{images[idx].caption}</p>
            <div className="mt-3 flex justify-center gap-2 overflow-x-auto no-scrollbar py-1">
              {images.map((im, i) => (
                <button key={i} onClick={() => setLbIndex(i)} aria-label={`${t(lang, 'lightboxOf')} ${i + 1}`}
                  className={`relative shrink-0 w-14 h-14 rounded-lg overflow-hidden border-2 transition ${i === idx ? 'border-accentLight opacity-100' : 'border-transparent opacity-45 hover:opacity-80'}`}>
                  {isVideoMedia(im) ? (
                    <span className="flex h-full w-full items-center justify-center bg-black text-white"><Film size={18} /></span>
                  ) : (
                    <img src={resolveAssetUrl(im.src)} alt="" className="w-full h-full object-cover" loading="lazy" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
