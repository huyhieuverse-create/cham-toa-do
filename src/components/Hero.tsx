import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Clock, MapPin, Sparkles, Ticket } from 'lucide-react';
import type { Article } from '../types';
import { useApp } from '../context/AppContext';
import { loc, t, CATEGORY_LABELS, TIME_LABELS, COST_LABELS, stext, displayDates } from '../i18n';
import { SafeImage } from './Logo';
import PagesTracesBanner from './PagesTracesBanner';

export function Badges({ a, small = false }: { a: Article; small?: boolean }) {
  const { lang } = useApp();
  const navigate = useNavigate();
  const cat = CATEGORY_LABELS[a.category]?.[lang] || a.category;
  const st = TIME_LABELS[a.timeStatus]?.[lang] || a.timeStatus;
  const costLabel = COST_LABELS[a.costType]?.[lang] || a.costType;
  const sz = small ? 'text-[10px] px-2 py-0.5' : 'text-[11px] px-2.5 py-1';
  const catCls: Record<string, string> = {
    'bao-tang': 'bg-sage text-primaryDark',
    'trien-lam-workshop': 'bg-primaryDark text-white',
    'su-kien-van-hoa': 'bg-primaryAccessible text-white',
    'khac': 'bg-white text-primaryDark border border-sage/70',
  };
  const goFilter = (qs: string) => (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    navigate(`/?${qs}`);
  };
  const filterTitle = (label: string) => (lang === 'vi' ? `Lọc theo ${label}` : `Filter by ${label}`);
  return (
    <div className="flex flex-wrap gap-1.5">
      <button type="button" onClick={goFilter(`category=${a.category}`)} title={filterTitle(cat)} aria-label={filterTitle(cat)}
        className={`${sz} rounded-md font-bold uppercase tracking-wide cursor-pointer hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage ${catCls[a.category] || 'bg-primaryAccessible text-white'}`}>{cat}</button>
      <button type="button" onClick={goFilter(`time=${a.timeStatus}`)} title={filterTitle(st)} aria-label={filterTitle(st)}
        className={`${sz} rounded-md bg-white/95 text-primaryDark border border-line font-semibold cursor-pointer hover:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-sage`}>{st}</button>
      <button type="button" onClick={goFilter(`cost=${a.costType}`)} title={filterTitle(costLabel)} aria-label={filterTitle(costLabel)}
        className={`${sz} rounded-md font-semibold cursor-pointer shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-sage ${a.costType === 'mien-phi' ? 'bg-[#E8F5E3]/95 text-primaryDark border border-sage' : 'bg-white/95 text-primaryDark border border-line hover:border-primary'}`}>{costLabel}</button>
    </div>
  );
}

export function BookmarkBtn({ id, className = '' }: { id: string; className?: string }) {
  const { isBookmarked, toggleBookmark, lang, showToast } = useApp();
  const saved = isBookmarked(id);
  return (
    <button
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleBookmark(id); showToast(saved ? (lang === 'vi' ? 'Đã bỏ lưu địa điểm' : 'Removed from saved') : (lang === 'vi' ? 'Đã lưu địa điểm, xem ở mục Đã lưu trên đầu trang' : 'Saved, find it in Saved (top bar)')); }}
      aria-label={saved ? (lang === 'vi' ? 'Bỏ lưu' : 'Unsave') : (lang === 'vi' ? 'Lưu địa điểm' : 'Save place')} aria-pressed={saved}
      className={`inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/95 border border-line text-primary shadow-card hover:border-accent hover:scale-105 transition ${className}`}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill={saved ? '#1F6B12' : 'none'} stroke="#1F6B12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>
    </button>
  );
}

export type Density = 'sparse' | 'medium' | 'dense';

export function ArticleCard({ a, density = 'medium', index = 0 }: { a: Article; density?: Density; index?: number }) {
  const { lang } = useApp();
  if (density === 'sparse') {
    return (
      <motion.article initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(index * 0.05, 0.4), duration: 0.45 }}
        className="group bg-white border border-line rounded-2xl overflow-hidden shadow-card hover:shadow-lift transition-shadow">
        <Link to={`/bai-viet/${a.slug}`} className="flex flex-col md:flex-row">
          <div className="img-zoom relative md:w-[42%] shrink-0">
            <SafeImage src={a.heroImage} alt={loc(lang, a.title)} ratioClass="aspect-[16/10] md:aspect-auto md:h-full" className="w-full h-full object-cover" />
            <div className="absolute left-3 top-3"><Badges a={a} /></div>
          </div>
          <div className="flex-1 p-5 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-serif text-[22px] sm:text-[26px] leading-snug font-bold text-ink"><span className="link-underline">{loc(lang, a.title)}</span></h3>
              <BookmarkBtn id={a.id} className="shrink-0 mt-1" />
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-meta line-clamp-3">{loc(lang, a.excerpt)}</p>
            <dl className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-2 text-[13.5px] text-ink/80">
              <div className="flex gap-2"><MapPin size={15} className="text-accent mt-0.5 shrink-0" /><span><b>{t(lang, 'address')}:</b> {a.address}</span></div>
              <div className="flex gap-2"><Clock size={15} className="text-accent mt-0.5 shrink-0" /><span><b>{t(lang, 'openingHours')}:</b> {loc(lang, a.openingHours)}</span></div>
              <div className="flex gap-2"><Ticket size={15} className="text-accent mt-0.5 shrink-0" /><span><b>{t(lang, 'ticketPrice')}:</b> {loc(lang, a.priceNote)}</span></div>
              <div className="flex gap-2"><Sparkles size={15} className="text-accent mt-0.5 shrink-0" /><span>{displayDates(a.dates, lang)}</span></div>
            </dl>
            <span className="mt-5 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-wider text-primary">{lang === 'vi' ? 'Xem chi tiết' : 'View details'} <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
          </div>
        </Link>
      </motion.article>
    );
  }

  const dense = density === 'dense';
  return (
    <motion.article initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(index * 0.04, 0.35), duration: 0.4 }}
      className="group bg-white border border-line rounded-2xl overflow-hidden shadow-card hover:shadow-lift transition-shadow flex flex-col">
      <Link to={`/bai-viet/${a.slug}`} className="flex flex-col h-full">
        <div className="img-zoom relative">
          <SafeImage src={a.heroImage} alt={loc(lang, a.title)} ratioClass={dense ? 'aspect-[3/2]' : 'aspect-[4/3]'} className="w-full h-full object-cover" />
          <div className="absolute left-3 top-3"><Badges a={a} small={dense} /></div>
          {!dense && <div className="absolute right-3 top-3"><BookmarkBtn id={a.id} /></div>}
        </div>
        <div className={`flex-1 flex flex-col ${dense ? 'p-3.5' : 'p-5'}`}>
          <div className="flex items-start justify-between gap-2">
            <h3 className={`font-serif font-bold text-ink leading-snug ${dense ? 'text-[16px] line-clamp-2' : 'text-[19px] line-clamp-2'}`}><span className="link-underline">{loc(lang, a.title)}</span></h3>
            {dense && <BookmarkBtn id={a.id} className="shrink-0 !w-8 !h-8 mt-0.5" />}
          </div>
          {!dense && <p className="mt-2 text-[13.5px] leading-relaxed text-meta line-clamp-2">{loc(lang, a.excerpt)}</p>}
          <div className={`mt-auto ${dense ? 'pt-2.5' : 'pt-3.5'} flex flex-col gap-1 text-[12px] text-meta`}>
            <span className="inline-flex items-center gap-1.5"><MapPin size={13} className="text-accent" />{a.district} · {displayDates(a.dates, lang)}</span>
            {!dense && <span className="inline-flex items-center gap-1.5"><Clock size={13} className="text-accent" />{loc(lang, a.openingHours)}</span>}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export function Hero({ showcase, highlights, onExplore }: { showcase: Article[]; highlights: Article[]; onExplore: (kind: 'ongoing' | 'museum') => void }) {
  const { lang, store } = useApp();
  const S = store.settings;
  const stripItems = showcase.length ? showcase : highlights;
  const track = [...stripItems, ...stripItems];
  const polaroidPoses = [
    '-rotate-[5deg] translate-y-4 z-10',
    'rotate-[2deg] -translate-y-4 z-20',
    'rotate-[4deg] translate-y-3 z-10',
    '-rotate-[2deg] -translate-y-3 z-30',
    'rotate-[6deg] translate-y-6 z-20',
    'rotate-[3deg] -translate-y-4 z-30',
    '-rotate-[5deg] translate-y-4 z-20',
    'rotate-[6deg] translate-y-1 z-10',
  ];

  return (
    <section className="pt-5 sm:pt-8 pb-10 border-b border-line overflow-x-clip">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <PagesTracesBanner className="mb-7 sm:mb-9" />
        <div className="max-w-4xl">
          <h1 className="font-brand uppercase text-[30px] leading-[1.16] sm:text-[44px] font-normal text-primaryDark">{stext(S, lang, 'heroHeadline', 'heroHeadline')}</h1>
          <p className="mt-3 text-[15px] sm:text-[17px] leading-relaxed text-meta max-w-2xl">{stext(S, lang, 'heroSubtitle', 'heroSubtitle')}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={() => onExplore('ongoing')} className="inline-flex items-center gap-2 bg-primary text-white rounded-full px-6 py-3 text-[14px] font-semibold hover:bg-primaryDark transition-colors shadow-card">
              <Sparkles size={17} /> {stext(S, lang, 'ctaExplore', 'ctaExplore')}
            </button>
            <button onClick={() => onExplore('museum')} className="inline-flex items-center gap-2 bg-white border border-primary/30 text-primary rounded-full px-6 py-3 text-[14px] font-semibold hover:border-accent hover:text-accent transition-colors">
              {stext(S, lang, 'ctaDirectory', 'ctaDirectory')} <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {stripItems.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="mt-6 sm:mt-8 w-full">
          <div className="ctd-marquee no-scrollbar py-10 sm:py-12" aria-label={lang === 'vi' ? 'Dải ảnh điểm đến văn hoá Hà Nội' : 'Hanoi cultural destinations photo strip'}>
            <div className="ctd-marquee-track">
              {track.map((a, idx) => (
                <Link key={`${a.id}-${idx}`} to={`/bai-viet/${a.slug}`}
                  className={`group relative w-[220px] sm:w-[258px] shrink-0 -ml-6 sm:-ml-8 rounded-[6px] bg-white p-2.5 sm:p-3 pb-4 sm:pb-5 border border-[#D9E5C4] shadow-[0_10px_28px_rgba(13,81,7,0.13)] transition-all duration-300 ease-out ${polaroidPoses[idx % polaroidPoses.length]} hover:z-40 focus-visible:z-40 hover:rotate-0 hover:-translate-y-3 hover:scale-[1.04] hover:shadow-[0_18px_38px_rgba(13,81,7,0.22)]`}>
                  <div className="img-zoom rounded-[3px] overflow-hidden border border-[#E5ECD9] bg-beige2">
                    <SafeImage src={a.heroImage} alt={loc(lang, a.title)} ratioClass="aspect-[1/1.02]" className="w-full h-full object-cover" />
                  </div>
                  <div className="mt-2.5 px-0.5 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary truncate">{CATEGORY_LABELS[a.category]?.[lang]} · {a.district}</p>
                    <h2 className="mt-1 font-serif text-[13.5px] sm:text-[14.5px] leading-snug font-bold text-ink truncate">{loc(lang, a.title)}</h2>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {highlights.length > 0 && (
        <div className="mx-auto max-w-7xl px-4 sm:px-6 w-full max-w-full box-border">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 w-full max-w-full box-border overflow-hidden rounded-3xl border border-line bg-white p-4 sm:p-6 shadow-card">
            <div className="flex flex-wrap items-baseline justify-between gap-2 sm:gap-3">
              <div className="min-w-0">
                <h2 className="font-serif text-[20px] font-bold text-primary break-words">{stext(S, lang, 'weekTitle', 'weekTitle')}</h2>
                <p className="mt-0.5 text-[12px] text-meta italic break-words">{stext(S, lang, 'weekSub', 'weekSub')}</p>
              </div>
              <button onClick={() => onExplore('ongoing')} className="shrink-0 inline-flex items-center gap-1.5 text-[12.5px] font-bold uppercase tracking-wider text-primary hover:text-accent transition-colors">
                {stext(S, lang, 'ctaExplore', 'ctaExplore')} <ArrowRight size={15} />
              </button>
            </div>
            <ul className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-5 w-full max-w-full">
              {highlights.slice(0, 3).map((a) => (
                <li key={a.id} className="min-w-0 max-w-full">
                  <Link to={`/bai-viet/${a.slug}`} className="group flex w-full max-w-full min-w-0 box-border overflow-hidden gap-3 sm:gap-3.5 rounded-2xl border border-line/80 bg-beige/55 p-3 hover:border-sage hover:bg-beige transition-colors h-full">
                    <div className="img-zoom w-[80px] h-[64px] sm:w-[92px] sm:h-[72px] shrink-0 rounded-xl overflow-hidden border border-line">
                      <SafeImage src={a.heroImage} alt="" className="w-full h-full object-cover" ratioClass="aspect-[4/3]" />
                    </div>
                    <div className="min-w-0 flex-1 overflow-hidden">
                      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-accent truncate">{CATEGORY_LABELS[a.category]?.[lang]} · {a.district}</p>
                      <h3 className="mt-1 font-serif text-[14.5px] sm:text-[15px] leading-snug font-bold text-ink line-clamp-2 break-words"><span className="link-underline">{loc(lang, a.title)}</span></h3>
                      <p className="mt-1 text-[11.5px] text-meta truncate">{displayDates(a.dates, lang)}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      )}
    </section>
  );
}

export default Hero;
