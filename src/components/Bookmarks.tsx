import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bookmark, CalendarDays, MapPin, Trash2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t, loc, CATEGORY_LABELS, TIME_LABELS, COST_LABELS, displayDates } from '../i18n';
import { SafeImage } from './Logo';

const CAT_CLS: Record<string, string> = {
  'bao-tang': 'bg-sage text-primaryDark',
  'trien-lam-workshop': 'bg-primaryDark text-white',
  'su-kien-van-hoa': 'bg-primaryAccessible text-white',
  'khac': 'bg-white text-primaryDark border border-sage/70',
};

export function BookmarkDrawer() {
  const { savedOpen, setSavedOpen, bookmarks, toggleBookmark, clearBookmarks, store, lang } = useApp();
  const navigate = useNavigate();
  const [showPlan, setShowPlan] = useState(false);
  const saved = store.articles.filter((a) => bookmarks.includes(a.id));

  useEffect(() => {
    if (!savedOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setSavedOpen(false); setShowPlan(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [savedOpen, setSavedOpen]);

  const close = () => { setSavedOpen(false); window.setTimeout(() => setShowPlan(false), 250); };

  const planGroups = useMemo(() => {
    const sorted = [...saved].sort((a, b) => String(a.startDate || '9999').localeCompare(String(b.startDate || '9999')));
    const map = new Map<string, typeof sorted>();
    sorted.forEach((a) => { const g = map.get(a.district) || []; g.push(a); map.set(a.district, g); });
    return [...map.entries()];
  }, [saved]);

  return (
    <AnimatePresence>
      {savedOpen && (
        <>
          <motion.div key="ov" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-primaryDark/45" onClick={close} />
          <motion.aside key="dr" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 260 }}
            className="fixed right-0 top-0 z-[61] h-full w-full max-w-[410px] bg-beige border-l border-line flex flex-col shadow-lift" role="dialog" aria-modal="true" aria-label={t(lang, 'mySaved')}>
            <div className="flex items-center justify-between px-5 py-4 border-b border-line bg-white">
              <h2 className="inline-flex items-center gap-2 font-sans text-[18px] font-bold text-primaryDark"><Bookmark size={19} className="fill-primary" /> {t(lang, 'mySaved')} <span className="text-[13px] font-sans font-bold bg-primaryAccessible text-white rounded-full px-2 py-0.5 tabular">{saved.length}</span></h2>
              <button onClick={close} aria-label={t(lang, 'close')} className="p-2 text-meta hover:text-primaryDark"><X size={20} /></button>
            </div>

            {showPlan ? (
              <div className="flex-1 overflow-y-auto p-4">
                <h3 className="font-sans text-[16px] font-bold text-primaryDark">{t(lang, 'goWeekend')}</h3>
                <p className="mt-1 text-[12.5px] text-meta">{lang === 'vi' ? 'Lịch trình gợi ý từ các địa điểm đã lưu, nhóm theo khu vực:' : 'Suggested itinerary from your saved places, grouped by district:'}</p>
                {planGroups.map(([district, items]) => (
                  <div key={district} className="mt-4">
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-primary"><MapPin size={12} />{district}</p>
                    <ul className="mt-2 space-y-2">
                      {items.map((a) => (
                        <li key={a.id} className="rounded-xl border border-line bg-white p-3">
                          <Link to={`/bai-viet/${a.slug}`} onClick={close} className="font-sans text-[14px] font-bold leading-snug hover:text-primaryDark"><span className="link-underline">{loc(lang, a.title)}</span></Link>
                          <p className="mt-1 text-[11.5px] text-meta">{displayDates(a.dates, lang) || TIME_LABELS[a.timeStatus]?.[lang]} · {COST_LABELS[a.costType]?.[lang]} · {loc(lang, a.priceNote)}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="mt-5 flex gap-2">
                  <button onClick={() => setShowPlan(false)} className="rounded-full border border-line bg-white px-4 py-2.5 text-[12.5px] font-bold text-primaryDark">{lang === 'vi' ? 'Quay lại danh sách' : 'Back to list'}</button>
                  <button onClick={() => { close(); navigate({ pathname: '/', search: '?category=su-kien-van-hoa', hash: '#su-kien' }); }} className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primaryAccessible text-white px-4 py-2.5 text-[12.5px] font-bold hover:bg-primaryDark transition-colors">
                    <CalendarDays size={14} />{lang === 'vi' ? 'Mở Lịch sự kiện' : 'Open Events Calendar'}
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {saved.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-line bg-white p-6 text-center">
                      <Bookmark size={30} className="mx-auto text-primary" />
                      <p className="mt-3 text-[14px] leading-relaxed text-meta">{t(lang, 'emptySaved')}</p>
                    </div>
                  ) : saved.map((a) => (
                    <div key={a.id} className="relative flex gap-3.5 rounded-2xl border border-line bg-white p-3 shadow-card hover:shadow-lift transition-shadow">
                      <button onClick={() => toggleBookmark(a.id)} aria-label={lang === 'vi' ? 'Bỏ lưu địa điểm này' : 'Remove this saved place'} title={lang === 'vi' ? 'Bỏ lưu' : 'Unsave'}
                        className="absolute right-2 top-2 z-10 inline-flex h-7 w-7 items-center justify-center rounded-full bg-beige border border-line text-meta hover:text-primaryDark hover:border-sage transition-colors">
                        <X size={13} />
                      </button>
                      <Link to={`/bai-viet/${a.slug}`} onClick={close} className="group flex min-w-0 flex-1 gap-3.5">
                        <div className="w-[104px] h-[78px] shrink-0 rounded-xl overflow-hidden border border-line img-zoom">
                          <SafeImage src={a.heroImage} alt="" className="w-full h-full object-cover" ratioClass="aspect-[4/3]" />
                        </div>
                        <div className="min-w-0 pr-6">
                          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary inline-flex items-center gap-1"><MapPin size={11} />{a.district}</p>
                          <h3 className="mt-0.5 font-sans text-[15px] font-bold leading-snug line-clamp-2 text-ink"><span className="link-underline">{loc(lang, a.title)}</span></h3>
                          <p className="mt-1.5 flex flex-wrap gap-1">
                            <span className={`rounded-md px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wide ${CAT_CLS[a.category] || 'bg-sage text-primaryDark'}`}>{CATEGORY_LABELS[a.category]?.[lang]}</span>
                            <span className="rounded-md bg-white border border-line px-1.5 py-0.5 text-[9.5px] font-semibold text-primaryDark">{TIME_LABELS[a.timeStatus]?.[lang]}</span>
                            <span className={`rounded-md px-1.5 py-0.5 text-[9.5px] font-semibold ${a.costType === 'mien-phi' ? 'bg-[#E8F5E3] text-primaryDark border border-sage' : 'bg-white border border-line text-primaryDark'}`}>{COST_LABELS[a.costType]?.[lang]}</span>
                          </p>
                          <p className="mt-1 text-[11.5px] text-meta line-clamp-1">{displayDates(a.dates, lang)} · {loc(lang, a.priceNote)}</p>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
                {saved.length > 0 && (
                  <div className="border-t border-line bg-white p-4 flex items-center justify-between gap-3">
                    <button onClick={clearBookmarks} className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-meta hover:text-primaryDark"><Trash2 size={14} /> {t(lang, 'clearSaved')}</button>
                    <button onClick={() => setShowPlan(true)} className="rounded-full bg-primaryAccessible text-white px-5 py-2.5 text-[13px] font-semibold hover:bg-primaryDark transition-colors">{t(lang, 'goWeekend')}</button>
                  </div>
                )}
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
