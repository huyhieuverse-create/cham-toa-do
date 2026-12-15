import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Clock, MapPin, Sparkles, Ticket } from 'lucide-react';
import type { Article } from '../types';
import { useApp } from '../context/AppContext';
import { loc, t, CATEGORY_LABELS, TIME_LABELS, COST_LABELS, stext, displayDates } from '../i18n';
import { SafeImage } from './Logo';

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
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleBookmark(id); showToast(saved ? (lang === 'vi' ? 'Đã bỏ lưu địa điểm' : 'Removed from saved') : (lang === 'vi' ? 'Đã lưu địa điểm — xem ở mục Đã lưu trên đầu trang' : 'Saved — find it in Saved (top bar)')); }}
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

export function Hero({ featured, highlights, onExplore }: { featured: Article | undefined; highlights: Article[]; onExplore: (kind: 'ongoing' | 'museum') => void }) {
  const { lang, store } = useApp();
  const S = store.settings;
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-8 sm:pt-12">
      <div className="max-w-3xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-accent">{lang === 'vi' ? 'Cẩm nang số du lịch văn hoá Hà Nội' : 'Digital cultural tourism handbook for Hanoi'}</p>
        <h1 className="mt-3 font-brand text-[32px] leading-[1.12] sm:text-[46px] font-normal text-primaryDark">{stext(S, lang, 'heroHeadline', 'heroHeadline')}</h1>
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

      <div className="mt-10 grid lg:grid-cols-12 gap-6 lg:gap-8 pb-12 border-b border-line">
        {featured && (
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }} className="lg:col-span-8 group">
            <Link to={`/bai-viet/${featured.slug}`} className="block">
              <div className="img-zoom relative rounded-3xl overflow-hidden border border-line">
                <SafeImage src={featured.heroImage} alt={loc(lang, featured.title)} ratioClass="aspect-[16/9]" className="w-full h-full object-cover" />
                <div className="absolute left-4 top-4"><Badges a={featured} /></div>
                <div className="absolute right-4 top-4 hidden sm:block"><BookmarkBtn id={featured.id} /></div>
              </div>
              <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.25em] text-accent">{lang === 'vi' ? 'Bài nổi bật' : 'Featured story'} · {featured.district} · {displayDates(featured.dates, lang)}</p>
              <h2 className="mt-2 font-serif text-[26px] sm:text-[36px] leading-tight font-bold text-ink max-w-3xl"><span className="link-underline">{loc(lang, featured.title)}</span></h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-meta max-w-2xl line-clamp-2">{loc(lang, featured.excerpt)}</p>
            </Link>
          </motion.div>
        )}

        <motion.aside initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.12 }} className="lg:col-span-4">
          <div className="rounded-3xl border border-line bg-white p-5 sm:p-6 shadow-card h-full">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-serif text-[20px] font-bold text-primary">{stext(S, lang, 'weekTitle', 'weekTitle')}</h2>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">{lang === 'vi' ? 'Tuyển chọn' : 'Editors\' picks'}</span>
            </div>
            <p className="mt-1 text-[12px] text-meta italic">{stext(S, lang, 'weekSub', 'weekSub')}</p>
            <ul className="mt-4 divide-y divide-line">
              {highlights.slice(0, 3).map((a) => (
                <li key={a.id}>
                  <Link to={`/bai-viet/${a.slug}`} className="group flex gap-3.5 py-3.5">
                    <div className="img-zoom w-[92px] h-[68px] shrink-0 rounded-xl overflow-hidden border border-line">
                      <SafeImage src={a.heroImage} alt="" className="w-full h-full object-cover" ratioClass="aspect-[4/3]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent">{CATEGORY_LABELS[a.category]?.[lang]} · {a.district}</p>
                      <h3 className="mt-1 font-serif text-[15.5px] leading-snug font-bold text-ink line-clamp-2"><span className="link-underline">{loc(lang, a.title)}</span></h3>
                      <p className="mt-1 text-[11.5px] text-meta">{displayDates(a.dates, lang)}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
            <button onClick={() => onExplore('ongoing')} className="mt-4 inline-flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-wider text-primary hover:text-accent transition-colors">
              {stext(S, lang, 'ctaExplore', 'ctaExplore')} <ArrowRight size={15} />
            </button>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

export default Hero;
