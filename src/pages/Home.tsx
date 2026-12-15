import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { LayoutGrid, Map as MapIcon, SearchX } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t, CATEGORY_LABELS, COST_LABELS, TIME_LABELS, displayDates, loc } from '../i18n';
import type { ExploreSignal, CategoryKey, TimeStatusKey, CostTypeKey } from '../types';
import Hero, { ArticleCard } from '../components/Hero';
import FilterBar, { CATEGORIES, COSTS, TIMES, defaultFilters, type Filters } from '../components/FilterBar';
import { PhotoEssaysSection, FanpageFeed } from '../components/PhotoSections';
import EventsCalendar from '../components/EventsCalendar';
import MapView from '../components/MapView';
import { SafeImage } from '../components/Logo';

const strip = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

function endScore(a: { endDate: string | null; dates: string; timeStatus: string }): number {
  const now = new Date();
  const todayISO = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  // Concrete future end dates first (ascending); recurring/undated/year-round items go last.
  if (a.endDate && a.endDate >= todayISO) return new Date(a.endDate + 'T23:59:59').getTime();
  return Number.MAX_SAFE_INTEGER / 4;
}

export default function Home({ explore }: { explore: ExploreSignal | null }) {
  const { lang, store } = useApp();
  const location = useLocation();
  const [params] = useSearchParams();
  const [filters, setFilters] = useState<Filters>(() => ({
    ...defaultFilters,
    query: params.get('q') || '',
    category: (['bao-tang', 'trien-lam-workshop', 'su-kien-van-hoa', 'khac'] as CategoryKey[]).includes(params.get('category') as CategoryKey) ? (params.get('category') as string) : '',
    district: params.get('district') || '',
  }));
  const [visible, setVisible] = useState(9);
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [highlightId, setHighlightId] = useState<string | null>(null);
  const listingRef = useRef<HTMLElement>(null);

  useEffect(() => { setVisible(filters.density === 'dense' ? 12 : filters.density === 'sparse' ? 6 : 9); }, [filters.query, filters.category, filters.time, filters.district, filters.cost, filters.density, filters.sort]);

  // Sync URL query (badge/tag clicks: ?category= ?time= ?cost= ?q= ?district=) into filters + scroll to listing
  useEffect(() => {
    const q = params.get('q') || '';
    const catRaw = params.get('category') || '';
    const cat = (CATEGORIES as string[]).includes(catRaw) ? catRaw : '';
    const timeRaw = params.get('time') || '';
    const time = (TIMES as string[]).includes(timeRaw) ? timeRaw : '';
    const costRaw = params.get('cost') || '';
    const cost = (COSTS as string[]).includes(costRaw) ? costRaw : '';
    const dist = params.get('district') || '';
    if (!q && !cat && !time && !cost && !dist) return;
    setFilters((f) => ({ ...f, query: q, category: cat, time, cost, district: dist }));
    const t = window.setTimeout(() => listingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  // Hash targets from announcement bar / saved-plan CTA (/#dia-diem, /#su-kien)
  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
    return () => window.clearTimeout(t);
  }, [location.hash, location.pathname]);

  useEffect(() => {
    if (!explore) return;
    const scrollTo = (id: string) => window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    if (explore.kind === 'ongoing') { setFilters((f) => ({ ...f, category: '', time: 'dang-dien-ra', cost: '', district: '' })); scrollTo('dia-diem'); }
    else if (explore.kind === 'category' && explore.category) { setFilters((f) => ({ ...f, category: explore.category as string, time: '', cost: '', district: '' })); scrollTo('dia-diem'); }
    else if (explore.kind === 'district' && explore.district) { setFilters((f) => ({ ...f, district: explore.district as string, category: '', time: '', cost: '' })); scrollTo('dia-diem'); }
    else if (explore.kind === 'events') { scrollTo('su-kien'); }
  }, [explore]);

  const featured = store.articles.find((a) => a.featured) || store.articles[0];
  const highlights = useMemo(() => {
    const weekIds = store.settings?.weekIds || [];
    if (weekIds.length) {
      const picked = weekIds.map((id) => store.articles.find((x) => x.id === id)).filter(Boolean) as typeof store.articles;
      if (picked.length) return picked.slice(0, 3);
    }
    const pool = store.articles.filter((a) => a.id !== featured?.id);
    const timely = pool.filter((a) => a.timeStatus === 'dang-dien-ra' || a.timeStatus === 'sap-dien-ra');
    return [...timely.sort((x, y) => y.views - x.views), ...pool.filter((a) => !timely.includes(a)).sort((x, y) => y.views - x.views)].slice(0, 3);
  }, [store, featured]);

  const results = useMemo(() => {
    const q = strip(filters.query.trim());
    let list = store.articles.filter((a) => {
      if (filters.category && a.category !== filters.category) return false;
      if (filters.district && a.district !== filters.district) return false;
      if (filters.time && a.timeStatus !== filters.time) return false;
      if (filters.cost && a.costType !== filters.cost) return false;
      if (q) {
        const hay = strip([a.title.vi, a.title.en, a.excerpt.vi, a.excerpt.en, a.address, a.district, CATEGORY_LABELS[a.category]?.vi, CATEGORY_LABELS[a.category]?.en, TIME_LABELS[a.timeStatus]?.vi, ...a.tags].join(' '));
        if (!q.split(/\s+/).every((w) => hay.includes(w))) return false;
      }
      return true;
    });
    list = [...list].sort((x, y) =>
      filters.sort === 'popular' ? y.views - x.views :
      filters.sort === 'ending' ? (endScore(x) - endScore(y) || y.createdAt - x.createdAt) :
      y.createdAt - x.createdAt);
    return list;
  }, [store, filters]);

  const shown = results.slice(0, visible);
  const step = filters.density === 'dense' ? 12 : filters.density === 'sparse' ? 4 : 6;

  return (
    <main>
      <div id="hero-scale" className="will-change-transform origin-top">
        <Hero featured={featured} highlights={highlights} onExplore={(kind) => {
          if (kind === 'ongoing') setFilters((f) => ({ ...f, category: '', time: 'dang-dien-ra', cost: '', district: '' }));
          if (kind === 'museum') setFilters((f) => ({ ...f, category: 'bao-tang', time: '', cost: '', district: '' }));
          window.setTimeout(() => listingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
        }} />
      </div>

      <section ref={listingRef} id="dia-diem" className="scroll-mt-[76px]">
        <FilterBar filters={filters} onChange={setFilters} count={results.length} />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-brand text-[28px] leading-none text-primaryDark">{lang === 'vi' ? 'Địa điểm & sự kiện' : 'Places & events'}</h2>
            <div className="flex rounded-full border border-sage/70 bg-white p-1 shadow-card" role="group" aria-label={lang === 'vi' ? 'Chế độ xem' : 'View mode'}>
              <button onClick={() => setViewMode('grid')} aria-pressed={viewMode === 'grid'} className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-bold transition-colors ${viewMode === 'grid' ? 'bg-primaryAccessible text-white' : 'text-primaryDark hover:text-primary'}`}>
                <LayoutGrid size={14} />{lang === 'vi' ? 'Lưới' : 'Grid'}
              </button>
              <button onClick={() => setViewMode('map')} aria-pressed={viewMode === 'map'} className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-bold transition-colors ${viewMode === 'map' ? 'bg-primaryAccessible text-white' : 'text-primaryDark hover:text-primary'}`}>
                <MapIcon size={14} />{lang === 'vi' ? 'Bản đồ' : 'Map'}
              </button>
            </div>
          </div>
          {results.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-line bg-white py-16 px-6 text-center">
              <SearchX size={40} className="mx-auto text-primary" />
              <p className="mt-4 font-serif text-[20px] font-bold text-primary">{t(lang, 'noResult')}</p>
              <button onClick={() => setFilters({ ...defaultFilters, density: filters.density, sort: filters.sort })} className="mt-5 rounded-full bg-primary text-white px-6 py-2.5 text-[13.5px] font-semibold hover:bg-accent transition-colors">{t(lang, 'reset')}</button>
            </div>
          ) : viewMode === 'map' ? (
            <div className="grid lg:grid-cols-2 gap-6 items-start">
              <div className="lg:sticky lg:top-[176px]">
                <MapView articles={results} lang={lang} selectedId={highlightId} onSelect={(a) => {
                  setHighlightId(a.id);
                  window.setTimeout(() => document.getElementById(`mapcard-${a.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
                }} />
                <p className="mt-2 text-[11.5px] text-meta italic">{lang === 'vi' ? 'Ghim có vòng lan toả = sự kiện/triển lãm đang diễn ra. Bấm ghim để đánh dấu địa điểm trong danh sách.' : 'Pulsing pins = currently running events/exhibitions. Click a pin to highlight it in the list.'}</p>
              </div>
              <div className="space-y-3">
                {results.map((a) => (
                  <div key={a.id} id={`mapcard-${a.id}`} onClick={() => setHighlightId(a.id)}
                    className={`flex cursor-pointer gap-3.5 rounded-2xl border bg-white p-3 shadow-card transition-shadow hover:shadow-lift scroll-mt-[190px] ${highlightId === a.id ? 'border-primary ring-2 ring-primary/50' : 'border-line'}`}>
                    <div className="img-zoom w-[96px] h-[74px] shrink-0 rounded-xl overflow-hidden border border-line">
                      <SafeImage src={a.heroImage} alt="" className="w-full h-full object-cover" ratioClass="aspect-[4/3]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10.5px] font-bold uppercase tracking-wide">
                        <span className="inline-flex items-center gap-1 text-primaryDark"><span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: a.category === 'su-kien-van-hoa' ? '#1F6B12' : a.category === 'trien-lam-workshop' ? '#0D5107' : a.category === 'bao-tang' ? '#92CF83' : '#FFFFFF', border: '1px solid #0D5107' }} />{CATEGORY_LABELS[a.category]?.[lang]}</span>
                        <span className="text-meta normal-case font-semibold">{COST_LABELS[a.costType]?.[lang]}</span>
                      </p>
                      <h3 className="mt-1 font-sans text-[15px] font-bold leading-snug line-clamp-2 text-ink">{loc(lang, a.title)}</h3>
                      <p className="mt-1 text-[12px] text-meta line-clamp-1">{a.district} · {displayDates(a.dates, lang)} · {loc(lang, a.priceNote)}</p>
                      <Link to={`/bai-viet/${a.slug}`} className="mt-1.5 inline-block text-[12px] font-bold text-primary hover:text-primaryDark">{lang === 'vi' ? 'Đọc bài chi tiết' : 'Read article'} →</Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : filters.density === 'sparse' ? (
            <div className="space-y-5 max-w-5xl mx-auto">
              <AnimatePresence mode="popLayout">{shown.map((a, i) => <ArticleCard key={a.id} a={a} density="sparse" index={i} />)}</AnimatePresence>
            </div>
          ) : (
            <div className={filters.density === 'dense' ? 'grid sm:grid-cols-2 lg:grid-cols-4 gap-5' : 'grid sm:grid-cols-2 lg:grid-cols-3 gap-6'}>
              <AnimatePresence mode="popLayout">{shown.map((a, i) => <ArticleCard key={a.id} a={a} density={filters.density} index={i} />)}</AnimatePresence>
            </div>
          )}

          {visible < results.length && (
            <div className="mt-12 text-center">
              <p className="text-[12.5px] text-meta tabular">{t(lang, 'showing')} {shown.length} {t(lang, 'of')} {results.length}</p>
              <button onClick={() => setVisible((v) => v + step)}
                className="mt-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white px-8 py-3 text-[14px] font-semibold text-primary hover:border-accent hover:text-accent transition-colors">
                {t(lang, 'loadMore')} <motion.span animate={{ y: [0, 3, 0] }} transition={{ repeat: Infinity, duration: 1.4 }}>↓</motion.span>
              </button>
            </div>
          )}
        </div>
      </section>

      <EventsCalendar filters={filters} onFiltersChange={setFilters} />

      <PhotoEssaysSection limit={6} />
      <FanpageFeed />
    </main>
  );
}
