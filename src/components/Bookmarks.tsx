import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bookmark, MapPin, Trash2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t, loc } from '../i18n';
import { SafeImage } from './Logo';

export function BookmarkDrawer() {
  const { savedOpen, setSavedOpen, bookmarks, clearBookmarks, store, lang } = useApp();
  const saved = store.articles.filter((a) => bookmarks.includes(a.id));
  return (
    <AnimatePresence>
      {savedOpen && (
        <>
          <motion.div key="ov" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-ink/40" onClick={() => setSavedOpen(false)} />
          <motion.aside key="dr" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 260 }}
            className="fixed right-0 top-0 z-[61] h-full w-full max-w-[410px] bg-beige border-l border-line flex flex-col shadow-lift" role="dialog" aria-label={t(lang, 'mySaved')}>
            <div className="flex items-center justify-between px-5 py-4 border-b border-line bg-white">
              <h2 className="inline-flex items-center gap-2 font-serif text-[19px] font-bold text-primary"><Bookmark size={19} className="fill-primary" /> {t(lang, 'mySaved')} <span className="text-[13px] font-sans font-bold bg-primary text-white rounded-full px-2 py-0.5 tabular">{saved.length}</span></h2>
              <button onClick={() => setSavedOpen(false)} aria-label={t(lang, 'close')} className="p-2 text-meta hover:text-primary"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {saved.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-line bg-white p-6 text-center">
                  <Bookmark size={30} className="mx-auto text-primary" />
                  <p className="mt-3 text-[14px] leading-relaxed text-meta">{t(lang, 'emptySaved')}</p>
                </div>
              ) : saved.map((a) => (
                <Link key={a.id} to={`/bai-viet/${a.slug}`} onClick={() => setSavedOpen(false)} className="group flex gap-3.5 rounded-2xl border border-line bg-white p-3 shadow-card hover:shadow-lift transition-shadow">
                  <div className="w-[104px] h-[78px] shrink-0 rounded-xl overflow-hidden border border-line img-zoom">
                    <SafeImage src={a.heroImage} alt="" className="w-full h-full object-cover" ratioClass="aspect-[4/3]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent inline-flex items-center gap-1"><MapPin size={11} />{a.district}</p>
                    <h3 className="mt-0.5 font-serif text-[15.5px] font-bold leading-snug line-clamp-2"><span className="link-underline">{loc(lang, a.title)}</span></h3>
                    <p className="mt-1 text-[11.5px] text-meta">{a.dates} · {loc(lang, a.priceNote)}</p>
                  </div>
                </Link>
              ))}
            </div>
            {saved.length > 0 && (
              <div className="border-t border-line bg-white p-4 flex items-center justify-between gap-3">
                <button onClick={clearBookmarks} className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-meta hover:text-primaryDark"><Trash2 size={14} /> {t(lang, 'clearSaved')}</button>
                <button onClick={() => setSavedOpen(false)} className="rounded-full bg-primary text-white px-5 py-2.5 text-[13px] font-semibold hover:bg-accent transition-colors">{t(lang, 'goWeekend')}</button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
