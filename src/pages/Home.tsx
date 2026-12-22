import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, Camera, LayoutGrid, Map as MapIcon, MessageSquareHeart, SearchX } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t, CATEGORY_LABELS, COST_LABELS, TIME_LABELS, displayDates, loc } from '../i18n';
import type { ActiveTab, ExploreSignal, CategoryKey } from '../types';
import Hero, { ArticleCard } from '../components/Hero';
import FilterBar, { CATEGORIES, COSTS, TIMES, defaultFilters, type Filters } from '../components/FilterBar';
import { FanpageFeed } from '../components/PhotoSections';
import EventsCalendar from '../components/EventsCalendar';
import MapView from '../components/MapView';
import { SafeImage } from '../components/Logo';
import { getArticleViews, subscribeViews } from '../services/contentStore';

const strip = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

function endScore(a: { endDate: string | null; dates: string; timeStatus: string }): number {
  const now = new Date();
  const todayISO = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  // Concrete future end dates first (ascending); recurring/undated/year-round items go last.
  if (a.endDate && a.endDate >= todayISO) return new Date(a.endDate + 'T23:59:59').getTime();
  return Number.MAX_SAFE_INTEGER / 4;
}

export default function Home({ explore, onActiveTabChange }: { explore: ExploreSignal | null; onActiveTabChange?: (tab: ActiveTab) => void }) {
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
  const [viewsTick, setViewsTick] = useState(0);
  const listingRef = useRef<HTMLElement>(null);

  useEffect(() => subscribeViews(() => setViewsTick((n) => n + 1)), []);

  useEffect(() => {
    const tab: ActiveTab = (CATEGORIES as string[]).includes(filters.category) ? (filters.category as ActiveTab) : 'home';
    onActiveTabChange?.(tab);
  }, [filters.category, onActiveTabChange]);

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
    if (explore.kind === 'home') { setFilters((f) => ({ ...defaultFilters, sort: f.sort, density: f.density })); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    else if (explore.kind === 'ongoing') { setFilters((f) => ({ ...f, category: '', time: 'dang-dien-ra', cost: '', district: '' })); scrollTo('dia-diem'); }
    else if (explore.kind === 'category' && explore.category) { setFilters((f) => ({ ...f, category: explore.category as string, time: '', cost: '', district: '' })); scrollTo('dia-diem'); }
    else if (explore.kind === 'district' && explore.district) { setFilters((f) => ({ ...f, district: explore.district as string, category: '', time: '', cost: '' })); scrollTo('dia-diem'); }
    else if (explore.kind === 'events') { setFilters((f) => ({ ...f, category: 'su-kien-van-hoa', time: '', cost: '', district: '' })); scrollTo('dia-diem'); }
  }, [explore]);

  // Balanced multi-category showcase strip so no single museum dominates the hero
  const showcase = useMemo(() => {
    const order: CategoryKey[] = ['su-kien-van-hoa', 'bao-tang', 'trien-lam-workshop', 'khac'];
    const buckets = order.map((cat) => store.articles.filter((a) => a.category === cat).sort((x, y) => getArticleViews(y.slug) - getArticleViews(x.slug)));
    const picked: typeof store.articles = [];
    for (let round = 0; picked.length < 8; round++) {
      let added = false;
      for (const b of buckets) {
        if (b[round] && picked.length < 8) { picked.push(b[round]); added = true; }
      }
      if (!added) break;
    }
    return picked;
  }, [store, viewsTick]);

  const highlights = useMemo(() => {
    const weekIds = store.settings?.weekIds || [];
    if (weekIds.length) {
      const picked = weekIds.map((id) => store.articles.find((x) => x.id === id)).filter(Boolean) as typeof store.articles;
      if (picked.length) return picked.slice(0, 3);
    }
    const timely = store.articles.filter((a) => a.timeStatus === 'dang-dien-ra' || a.timeStatus === 'sap-dien-ra');
    const rest = store.articles.filter((a) => !timely.includes(a));
    // Ensure balanced variety across categories
    const pool = [...timely.sort((x, y) => getArticleViews(y.slug) - getArticleViews(x.slug)), ...rest.sort((x, y) => getArticleViews(y.slug) - getArticleViews(x.slug))];
    const out: typeof store.articles = [];
    const seenCat = new Set<string>();
    for (const a of pool) {
      if (out.length >= 3) break;
      if (!seenCat.has(a.category)) { out.push(a); seenCat.add(a.category); }
    }
    for (const a of pool) {
      if (out.length >= 3) break;
      if (!out.includes(a)) out.push(a);
    }
    return out;
  }, [store, viewsTick]);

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
      filters.sort === 'popular' ? (getArticleViews(y.slug) - getArticleViews(x.slug) || y.createdAt - x.createdAt) :
      filters.sort === 'ending' ? (endScore(x) - endScore(y) || y.createdAt - x.createdAt) :
      y.createdAt - x.createdAt);
    return list;
  }, [store, filters, viewsTick]);

  const shown = results.slice(0, visible);
  const step = filters.density === 'dense' ? 12 : filters.density === 'sparse' ? 4 : 6;

  return (
    <main>
      <div id="hero-scale" className="will-change-transform origin-top">
        <Hero showcase={showcase} highlights={highlights} onExplore={(kind) => {
          if (kind === 'ongoing') setFilters((f) => ({ ...f, category: '', time: 'dang-dien-ra', cost: '', district: '' }));
          if (kind === 'museum') setFilters((f) => ({ ...f, category: 'bao-tang', time: '', cost: '', district: '' }));
          window.setTimeout(() => listingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
        }} />
      </div>

      <section ref={listingRef} id="dia-diem" className="scroll-mt-[76px]">
        {filters.category === 'khac' ? (
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
            <div className="mb-7">
              <h2 className="font-brand text-[32px] sm:text-[38px] leading-none text-primaryDark">
                {CATEGORY_LABELS['khac'][lang]}
              </h2>
              <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-meta">
                {lang === 'vi'
                  ? 'Khám phá ba chuyên mục nội dung độc lập của Chấm Toạ Độ. Nhấn vào từng thẻ để mở trang riêng.'
                  : 'Explore three dedicated editorial sections of Cham Toa Do. Select any card to open its page.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              <Link to="/chuyen-van-hoa" className="group rounded-3xl border border-line bg-white p-6 shadow-card hover:shadow-lift hover:border-sage transition-all flex flex-col">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-beige2 border border-sage/60 text-primaryAccessible">
                  <Camera size={22} />
                </span>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <h3 className="font-serif text-[19px] font-bold text-primaryDark">{lang === 'vi' ? 'Chuyện văn hoá' : 'Cultural Stories'}</h3>
                  <span className="rounded-full bg-sage/25 border border-sage/60 px-2.5 py-0.5 text-[10.5px] font-bold text-primaryDark">
                    {store.photoEssays.length > 0
                      ? `${store.photoEssays.length} ${lang === 'vi' ? 'bài viết' : 'stories'}`
                      : (lang === 'vi' ? 'Đang tổng hợp, ra mắt sớm' : 'Coming soon')}
                  </span>
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-meta flex-1">
                  {lang === 'vi' ? 'Không gian lưu trữ các câu chuyện văn hoá, bộ ảnh và góc nhìn Hà Nội do đội ngũ Chấm Toạ Độ thực hiện.' : 'Curated cultural stories, photo sets and perspectives across Hanoi by Cham Toa Do.'}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-primary group-hover:text-primaryDark">
                  {lang === 'vi' ? 'Xem chuyện văn hoá' : 'View cultural stories'} <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>

              <Link to="/cam-nang" className="group rounded-3xl border border-line bg-white p-6 shadow-card hover:shadow-lift hover:border-sage transition-all flex flex-col">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-beige2 border border-sage/60 text-primaryAccessible">
                  <BookOpen size={22} />
                </span>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <h3 className="font-serif text-[19px] font-bold text-primaryDark">{lang === 'vi' ? 'Cẩm nang' : 'City Guides'}</h3>
                  <span className="rounded-full bg-sage/25 border border-sage/60 px-2.5 py-0.5 text-[10.5px] font-bold text-primaryDark">
                    {store.articles.filter((a) => a.category === 'khac').length} {lang === 'vi' ? 'bài viết' : 'guides'}
                  </span>
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-meta flex-1">
                  {lang === 'vi' ? 'Tổng hợp không gian sáng tạo, điểm hẹn sách nghệ thuật và kinh nghiệm tham quan thực tế tại Thủ đô.' : 'Creative hubs, art bookshops and practical cultural tips around Hanoi.'}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-primary group-hover:text-primaryDark">
                  {lang === 'vi' ? 'Xem cẩm nang' : 'View guides'} <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>

              <Link to="/review" className="group rounded-3xl border border-line bg-white p-6 shadow-card hover:shadow-lift hover:border-sage transition-all flex flex-col">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-beige2 border border-sage/60 text-primaryAccessible">
                  <MessageSquareHeart size={22} />
                </span>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <h3 className="font-serif text-[19px] font-bold text-primaryDark">{lang === 'vi' ? 'Review / Đánh giá' : 'Reviews & Ratings'}</h3>
                  <span className="rounded-full bg-sage/25 border border-sage/60 px-2.5 py-0.5 text-[10.5px] font-bold text-primaryDark">
                    {(store.reviews || []).length} {lang === 'vi' ? 'đánh giá' : 'reviews'}
                  </span>
                </div>
                <p className="mt-2 text-[13.5px] leading-relaxed text-meta flex-1">
                  {lang === 'vi' ? 'Góc đọc và chia sẻ trải nghiệm, đánh giá chân thực từ cộng đồng yêu văn hoá Hà Nội.' : 'Browse and share honest impressions from the Hanoi cultural community.'}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-primary group-hover:text-primaryDark">
                  {lang === 'vi' ? 'Xem & gửi review' : 'Read & write reviews'} <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </div>
          </div>
        ) : (
          <>
            <FilterBar filters={filters} onChange={setFilters} count={results.length} />
            <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-brand text-[28px] leading-none text-primaryDark">
                  {filters.category ? CATEGORY_LABELS[filters.category as CategoryKey]?.[lang] : (lang === 'vi' ? 'Địa điểm & sự kiện' : 'Places & events')}
                </h2>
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
            filters.category === 'su-kien-van-hoa' ? (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sage/60 bg-white px-5 py-4">
                <p className="text-[14px] text-meta">
                  {lang === 'vi' ? 'Chưa có sự kiện văn hoá trùng với bộ lọc phụ này.' : 'No cultural events match these sub-filters.'}
                </p>
                <button onClick={() => setFilters({ ...defaultFilters, category: 'su-kien-van-hoa', density: filters.density, sort: filters.sort })}
                  className="rounded-full bg-primaryAccessible text-white px-5 py-2 text-[13px] font-semibold hover:bg-primaryDark transition-colors">
                  {lang === 'vi' ? 'Xem tất cả sự kiện văn hoá' : 'Show all cultural events'}
                </button>
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-line bg-white py-16 px-6 text-center">
                <SearchX size={40} className="mx-auto text-primary" />
                <p className="mt-4 font-serif text-[20px] font-bold text-primary">{t(lang, 'noResult')}</p>
                <button onClick={() => setFilters({ ...defaultFilters, density: filters.density, sort: filters.sort })} className="mt-5 rounded-full bg-primary text-white px-6 py-2.5 text-[13.5px] font-semibold hover:bg-accent transition-colors">{t(lang, 'reset')}</button>
              </div>
            )
          ) : viewMode === 'map' ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              <div className="min-w-0 lg:sticky lg:top-[176px]">
                <MapView articles={results} lang={lang} selectedId={highlightId} onSelect={(a) => {
                  setHighlightId(a.id);
                  window.setTimeout(() => document.getElementById(`mapcard-${a.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
                }} />
                <p className="mt-2 text-[11.5px] text-meta italic">{lang === 'vi' ? 'Bấm vào bất kỳ địa điểm nào ở danh sách bên cạnh để xem trực tiếp trên Google Maps, hoặc nhấn "Chỉ đường" / "Mở Google Maps".' : 'Click any place in the list to view it directly on Google Maps, or use "Directions" / "Open Google Maps".'}</p>
              </div>
              <div className="min-w-0 space-y-3">
                {results.map((a) => (
                  <div key={a.id} id={`mapcard-${a.id}`} onClick={() => setHighlightId(a.id)}
                    className={`flex cursor-pointer gap-3.5 rounded-2xl border bg-white p-3 shadow-card transition-shadow hover:shadow-lift scroll-mt-[190px] ${highlightId === a.id ? 'border-primary ring-2 ring-primary/50' : 'border-line'}`}>
                    <div className="img-zoom w-[96px] h-[74px] shrink-0 rounded-xl overflow-hidden border border-line">
                      <SafeImage src={a.heroImage} alt="" className="w-full h-full object-cover" ratioClass="aspect-[4/3]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10.5px] font-bold uppercase tracking-wide">
                        <span className="inline-flex items-center gap-1 text-primaryDark"><span className="inline-block h-2 w-2 rounded-full" style={{ backgroundColor: a.category === 'su-kien-van-hoa' ? '#1B5E20' : a.category === 'trien-lam-workshop' ? '#C2410C' : a.category === 'bao-tang' ? '#92CF83' : '#FFFFFF', border: '1px solid #0D5107' }} />{CATEGORY_LABELS[a.category]?.[lang]}</span>
                        <span className="text-meta normal-case font-semibold">{COST_LABELS[a.costType]?.[lang]}</span>
                      </p>
                      <h3 className="mt-1 font-sans text-[15px] font-bold leading-snug line-clamp-2 text-ink">{loc(lang, a.title)}</h3>
                      <p className="mt-1 text-[12px] text-meta line-clamp-1">{a.district} · {displayDates(a.dates, lang)} · {loc(lang, a.priceNote)}</p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                        <Link to={`/bai-viet/${a.slug}`} onClick={(e) => e.stopPropagation()} className="inline-block text-[12px] font-bold text-primary hover:text-primaryDark">{lang === 'vi' ? 'Đọc bài chi tiết' : 'Read article'} →</Link>
                        <a
                          href={a.mapsUrl && /^https?:\/\//i.test(a.mapsUrl) ? a.mapsUrl : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a.address || loc(lang, a.title))}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-[12px] font-bold text-[#0F766E] hover:text-primaryDark"
                        >
                          {lang === 'vi' ? 'Mở Google Maps' : 'Google Maps'} ↗
                        </a>
                      </div>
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
            <div className={filters.density === 'dense' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5' : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'}>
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
          </>
        )}
      </section>

      {(!filters.category || filters.category === 'su-kien-van-hoa') && (
        <EventsCalendar filters={filters} onFiltersChange={setFilters} />
      )}

      <FanpageFeed />
    </main>
  );
}
