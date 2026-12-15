import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { SearchX } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t, CATEGORY_LABELS, TIME_LABELS } from '../i18n';
import type { ExploreSignal, CategoryKey } from '../types';
import Hero, { ArticleCard } from '../components/Hero';
import FilterBar, { defaultFilters, type Filters } from '../components/FilterBar';
import { PhotoEssaysSection, FanpageFeed } from '../components/PhotoSections';
import EventsCalendar from '../components/EventsCalendar';

const strip = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

function endScore(a: { endDate: string | null; dates: string; timeStatus: string }): number {
  if (a.endDate) return new Date(a.endDate + 'T23:59:59').getTime();
  const ms = [...a.dates.matchAll(/(\d{1,2})\/(\d{1,2})\/(\d{4})/g)];
  if (ms.length) { const last = ms[ms.length - 1]; return new Date(+last[3], +last[2] - 1, +last[1]).getTime(); }
  if (a.timeStatus === 'dang-dien-ra') return Date.now() + 86400000 * 30;
  if (a.timeStatus === 'sap-dien-ra') return Date.now() + 86400000 * 60;
  return Date.now() + 86400000 * 365;
}

export default function Home({ explore }: { explore: ExploreSignal | null }) {
  const { lang, store } = useApp();
  const [params] = useSearchParams();
  const [filters, setFilters] = useState<Filters>(() => ({
    ...defaultFilters,
    query: params.get('q') || '',
    category: (['bao-tang', 'trien-lam-workshop', 'su-kien-van-hoa', 'khac'] as CategoryKey[]).includes(params.get('category') as CategoryKey) ? (params.get('category') as string) : '',
    district: params.get('district') || '',
  }));
  const [visible, setVisible] = useState(9);
  const listingRef = useRef<HTMLElement>(null);

  useEffect(() => { setVisible(filters.density === 'dense' ? 12 : filters.density === 'sparse' ? 6 : 9); }, [filters.query, filters.category, filters.time, filters.district, filters.cost, filters.density, filters.sort]);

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
      filters.sort === 'ending' ? endScore(x) - endScore(y) :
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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
          {results.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-line bg-white py-16 px-6 text-center">
              <SearchX size={40} className="mx-auto text-primary" />
              <p className="mt-4 font-serif text-[20px] font-bold text-primary">{t(lang, 'noResult')}</p>
              <button onClick={() => setFilters({ ...defaultFilters, density: filters.density, sort: filters.sort })} className="mt-5 rounded-full bg-primary text-white px-6 py-2.5 text-[13.5px] font-semibold hover:bg-accent transition-colors">{t(lang, 'reset')}</button>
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

      <EventsCalendar filters={filters} />

      <PhotoEssaysSection limit={6} />
      <FanpageFeed />
    </main>
  );
}
