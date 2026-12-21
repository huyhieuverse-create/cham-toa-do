import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bookmark, CalendarDays, ChevronDown, ChevronLeft, ChevronRight, Clock, ExternalLink, MapPin, Ticket, X } from 'lucide-react';
import type { Article } from '../types';
import { useApp } from '../context/AppContext';
import { t, loc, CATEGORY_LABELS, COST_LABELS, TIME_LABELS } from '../i18n';
import { SafeImage } from './Logo';
import { COSTS, DISTRICTS, type Filters } from './FilterBar';

/* ---------- date helpers (ISO yyyy-mm-dd string compare works lexicographically) ---------- */
const pad = (n: number) => String(n).padStart(2, '0');
const toISO = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseISO = (s: string) => { const [y, m, dd] = s.split('-').map(Number); return new Date(y, m - 1, dd); };
const addDays = (d: Date, n: number) => { const c = new Date(d); c.setDate(c.getDate() + n); return c; };
const sameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const mondayOf = (d: Date) => addDays(d, -((d.getDay() + 6) % 7));
function fmtDate(iso: string, lang: string) {
  const d = parseISO(iso);
  return lang === 'vi' ? `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}` : `${d.toLocaleString('en', { month: 'short' })} ${d.getDate()}, ${d.getFullYear()}`;
}
const MONTHS_VI = ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'];
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS = { vi: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] } as const;

/** High-contrast WCAG AA category colour tokens (Task 1). */
function catColor(a: Article): string {
  return a.category === 'su-kien-van-hoa' ? '#1B5E20' : '#C2410C';
}
function googleCalUrl(a: Article, lang: string): string {
  if (!a.startDate) return '#';
  const start = a.startDate.replace(/-/g, '');
  const endPlus = toISO(addDays(parseISO(a.endDate || a.startDate), 1)).replace(/-/g, '');
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: loc(lang as 'vi' | 'en', a.title),
    dates: `${start}/${endPlus}`,
    details: `${loc(lang as 'vi' | 'en', a.excerpt)}\n${loc(lang as 'vi' | 'en', a.priceNote)}`,
    location: a.address || a.district,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

type View = 'month' | 'week' | 'agenda';

export default function EventsCalendar({ filters, onFiltersChange }: { filters: Filters; onFiltersChange: (f: Filters) => void }) {
  const { lang, store, isBookmarked, toggleBookmark, showToast } = useApp();
  const today = useMemo(() => new Date(), []);
  const todayISO = toISO(today);
  const [monthCursor, setMonthCursor] = useState<Date>(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [weekCursor, setWeekCursor] = useState<Date>(() => mondayOf(today));
  const [view, setView] = useState<View>('month');
  const [selectedISO, setSelectedISO] = useState<string>(todayISO);
  const [detail, setDetail] = useState<Article | null>(null);
  const [dayModalISO, setDayModalISO] = useState<string | null>(null);
  const [showLong, setShowLong] = useState(true);

  const events = useMemo(() => store.articles.filter((a) => {
    if (!a.startDate) return false;
    if (filters.category === 'su-kien-van-hoa') {
      if (a.category !== 'su-kien-van-hoa') return false;
    } else {
      if (a.category !== 'su-kien-van-hoa' && a.category !== 'trien-lam-workshop') return false;
    }
    if (filters.district && a.district !== filters.district) return false;
    if (filters.cost && a.costType !== filters.cost) return false;
    if (filters.time && a.timeStatus !== filters.time) return false;
    return true;
  }).sort((x, y) => String(x.startDate).localeCompare(String(y.startDate))), [store, filters]);

  const isLong = (a: Article) => !!a.startDate && !!a.endDate && (parseISO(a.endDate).getTime() - parseISO(a.startDate).getTime()) / 86400000 > 14;
  const longEvents = useMemo(() => events.filter(isLong), [events]);
  const gridEvents = useMemo(() => events.filter((a) => !isLong(a)), [events]);

  const eventsOn = (iso: string, list: Article[] = gridEvents) => list.filter((a) => a.startDate && a.startDate <= iso && (a.endDate || a.startDate) >= iso);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setDetail(null); setDayModalISO(null); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const shift = (dir: 1 | -1) => {
    if (view === 'week') setWeekCursor((c) => addDays(c, dir * 7));
    else setMonthCursor((c) => new Date(c.getFullYear(), c.getMonth() + dir, 1));
  };
  const goToday = () => {
    setMonthCursor(new Date(today.getFullYear(), today.getMonth(), 1));
    setWeekCursor(mondayOf(today));
    setSelectedISO(todayISO);
  };

  const monthTitle = lang === 'vi' ? `${MONTHS_VI[monthCursor.getMonth()]}, ${monthCursor.getFullYear()}` : `${MONTHS_EN[monthCursor.getMonth()]} ${monthCursor.getFullYear()}`;

  const monthCells = useMemo(() => {
    const first = new Date(monthCursor.getFullYear(), monthCursor.getMonth(), 1);
    const offset = (first.getDay() + 6) % 7;
    return Array.from({ length: 42 }, (_, i) => addDays(first, -offset + i));
  }, [monthCursor]);

  const weekDays = useMemo(() => Array.from({ length: 7 }, (_, i) => addDays(weekCursor, i)), [weekCursor]);

  const pillCls = (a: Article, iso: string) => {
    const start = a.startDate || iso;
    const end = a.endDate || start;
    const isMulti = start !== end;
    const contL = isMulti && start < iso;
    const contR = isMulti && end > iso;
    return {
      style: { backgroundColor: catColor(a), color: '#FFFFFF' },
      cls: `flex w-full items-center gap-1 truncate text-left text-[10.5px] leading-tight font-semibold px-1.5 py-[3px] ${contL ? 'rounded-l-none' : 'rounded-l-md'} ${contR ? 'rounded-r-none' : 'rounded-r-md'} -ml-px hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage transition`,
    };
  };

  const saveBtn = (a: Article) => {
    const saved = isBookmarked(a.id);
    return (
      <button onClick={() => { toggleBookmark(a.id); showToast(saved ? (lang === 'vi' ? 'Đã bỏ lưu sự kiện' : 'Removed') : t(lang, 'savedPlace')); }}
        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[12px] font-semibold transition-colors ${saved ? 'border-primaryAccessible bg-sage/30 text-primaryDark' : 'border-sage/60 bg-white text-primaryDark hover:border-primaryAccessible'}`}>
        <Bookmark size={13} className={saved ? 'fill-primaryDark' : ''} /> {saved ? t(lang, 'savedPlace') : t(lang, 'saveEvent')}
      </button>
    );
  };

  const costChip = (a: Article) => (
    <span className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide border ${
      a.costType === 'mien-phi'
        ? 'bg-[#CCFBF1] text-[#0F766E] border-[#5EEAD4]'
        : 'bg-[#EDE9FE] text-[#6D28D9] border-[#C4B5FD]'
    }`}>
      {a.costType === 'mien-phi'
        ? <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#0F766E]" />
        : <Ticket size={11} className="shrink-0" />}
      {COST_LABELS[a.costType]?.[lang]}
    </span>
  );

  const eventCard = (a: Article) => (
    <div key={a.id} className="group flex gap-3.5 rounded-2xl border border-line bg-white p-3 shadow-card hover:shadow-lift transition-shadow">
      <Link to={`/bai-viet/${a.slug}`} className="img-zoom w-[92px] h-[72px] shrink-0 rounded-xl overflow-hidden border border-line">
        <SafeImage src={a.heroImage} alt="" className="w-full h-full object-cover" ratioClass="aspect-[4/3]" />
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap gap-1.5">
          <span className="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white" style={{ backgroundColor: catColor(a) }}>{CATEGORY_LABELS[a.category]?.[lang]}</span>
          {costChip(a)}
        </div>
        <Link to={`/bai-viet/${a.slug}`} className="mt-1.5 block font-sans text-[15px] font-bold leading-snug line-clamp-2 text-ink"><span className="link-underline">{loc(lang, a.title)}</span></Link>
        <p className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[11.5px] text-meta">
          <span className="inline-flex items-center gap-1"><CalendarDays size={12} className="text-primary" />{fmtDate(a.startDate!, lang)}{a.endDate && a.endDate !== a.startDate ? ` – ${fmtDate(a.endDate, lang)}` : ''}</span>
          <span className="inline-flex items-center gap-1"><MapPin size={12} className="text-primary" />{a.district}</span>
        </p>
      </div>
    </div>
  );

  const popover = (a: Article, alignRight: boolean) => (
    <div className={`pointer-events-none absolute bottom-full z-40 mb-1.5 hidden w-56 rounded-2xl border border-sage/60 bg-white p-3 shadow-lift group-hover:block group-focus-within:block ${alignRight ? 'right-0' : 'left-0'}`} role="tooltip">
      <div className="flex flex-wrap gap-1.5">
        <span className="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white" style={{ backgroundColor: catColor(a) }}>{CATEGORY_LABELS[a.category]?.[lang]}</span>
        {costChip(a)}
      </div>
      <p className="mt-2 font-sans text-[13.5px] font-bold leading-snug text-ink">{loc(lang, a.title)}</p>
      <p className="mt-1.5 flex items-center gap-1.5 text-[11.5px] text-meta"><CalendarDays size={12} className="text-primary shrink-0" />{a.startDate ? fmtDate(a.startDate, lang) : ''}{a.endDate && a.endDate !== a.startDate ? ` – ${fmtDate(a.endDate, lang)}` : ''}</p>
      <p className="mt-1 flex items-center gap-1.5 text-[11.5px] text-meta"><MapPin size={12} className="text-primary shrink-0" />{a.district}</p>
    </div>
  );

  const localSelectCls = "rounded-full border border-sage/60 bg-white px-3 py-2 text-[12.5px] font-semibold text-primaryDark outline-none focus:border-primaryAccessible";

  return (
    <section id="su-kien" className="scroll-mt-[140px] border-t border-line bg-beige2/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-brand text-[36px] sm:text-[42px] leading-none text-primaryDark">{t(lang, 'calendarTitle')}</h2>
            <p className="mt-2 text-[13.5px] text-meta max-w-xl">{lang === 'vi' ? 'Lịch sự kiện văn hoá và triển lãm / workshop theo tháng, lọc nhanh theo Khu vực hoặc Chi phí ngay tại đây, bấm vào sự kiện để xem chi tiết.' : 'Monthly calendar of cultural events and exhibitions / workshops, with quick district and cost filters right here; click an event for details.'}</p>
          </div>
          <div className="flex rounded-full border border-sage/60 bg-white p-1 shadow-card" role="tablist" aria-label="Calendar view">
            {([['month', t(lang, 'monthView')], ['week', lang === 'vi' ? 'Lịch tuần' : 'Week view'], ['agenda', t(lang, 'listView')]] as [View, string][]).map(([v, label]) => (
              <button key={v} role="tab" aria-selected={view === v} onClick={() => setView(v)}
                className={`px-3.5 sm:px-4 py-2 rounded-full text-[12px] sm:text-[12.5px] font-bold transition-colors ${view === v ? 'bg-primaryAccessible text-white' : 'text-primaryDark hover:text-primary'}`}>{label}</button>
            ))}
          </div>
        </div>

        {/* long-running exhibitions strip */}
        {longEvents.length > 0 && (
          <div className="mt-6 rounded-3xl border border-sage/60 bg-white p-4 shadow-card">
            <button onClick={() => setShowLong((v) => !v)} aria-expanded={showLong} className="flex w-full items-center justify-between gap-3 text-left">
              <span className="inline-flex items-center gap-2 font-sans text-[15px] font-bold text-primaryDark">
                <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: longEvents.some((e) => e.category === 'trien-lam-workshop') ? '#C2410C' : '#1B5E20' }} />
                {longEvents.some((e) => e.category === 'trien-lam-workshop')
                  ? (lang === 'vi' ? 'Triển lãm dài ngày đang diễn ra' : 'Ongoing long-running exhibitions')
                  : (lang === 'vi' ? 'Sự kiện dài ngày đang diễn ra' : 'Ongoing multi-week events')}
                <span className="rounded-full bg-sage/30 px-2 py-0.5 text-[11px] font-bold text-primaryDark tabular">{longEvents.length}</span>
              </span>
              <ChevronDown size={18} className={`text-primaryDark transition-transform ${showLong ? 'rotate-180' : ''}`} />
            </button>
            {showLong && (
              <div className="mt-3 flex gap-3 overflow-x-auto no-scrollbar pb-1">
                {longEvents.map((a) => <div key={a.id} className="w-[300px] shrink-0">{eventCard(a)}</div>)}
              </div>
            )}
          </div>
        )}

        {view !== 'agenda' && (
          <>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button onClick={goToday} className="rounded-full border border-sage/70 bg-white px-4 py-2 text-[12.5px] font-bold text-primaryDark hover:border-primaryAccessible hover:text-primary transition-colors">{t(lang, 'today')}</button>
              <div className="flex items-center gap-1">
                <button onClick={() => shift(-1)} aria-label={lang === 'vi' ? 'Trước' : 'Previous'} className="w-9 h-9 rounded-full border border-line bg-white flex items-center justify-center text-primaryDark hover:border-primaryAccessible hover:text-primary transition-colors"><ChevronLeft size={17} /></button>
                <button onClick={() => shift(1)} aria-label={lang === 'vi' ? 'Sau' : 'Next'} className="w-9 h-9 rounded-full border border-line bg-white flex items-center justify-center text-primaryDark hover:border-primaryAccessible hover:text-primary transition-colors"><ChevronRight size={17} /></button>
              </div>
              <h3 className="font-brand text-[26px] sm:text-[30px] leading-none text-primaryDark">{view === 'week'
                ? `${fmtDate(toISO(weekDays[0]), lang)} – ${fmtDate(toISO(weekDays[6]), lang)}`
                : monthTitle}</h3>
              <div className="ml-auto flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-primaryDark">{t(lang, 'district')}
                  <select value={filters.district} onChange={(e) => onFiltersChange({ ...filters, district: e.target.value })} className={localSelectCls} aria-label={t(lang, 'district')}>
                    <option value="">{t(lang, 'all')}</option>
                    {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </label>
                <label className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-primaryDark">{t(lang, 'cost')}
                  <select value={filters.cost} onChange={(e) => onFiltersChange({ ...filters, cost: e.target.value })} className={localSelectCls} aria-label={t(lang, 'cost')}>
                    <option value="">{t(lang, 'all')}</option>
                    {COSTS.map((c) => <option key={c} value={c}>{COST_LABELS[c][lang]}</option>)}
                  </select>
                </label>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2.5 text-[11.5px] font-bold">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#1B5E20] px-2.5 py-1 text-white">
                <span className="h-2 w-2 rounded-full bg-white/80 inline-block" />{CATEGORY_LABELS['su-kien-van-hoa']?.[lang]}
              </span>
              {filters.category !== 'su-kien-van-hoa' && (
                <span className="inline-flex items-center gap-1.5 rounded-md bg-[#C2410C] px-2.5 py-1 text-white">
                  <span className="h-2 w-2 rounded-full bg-white/80 inline-block" />{CATEGORY_LABELS['trien-lam-workshop']?.[lang]}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#CCFBF1] px-2.5 py-1 text-[#0F766E] border border-[#5EEAD4]">
                <span className="inline-block h-2 w-2 rounded-full bg-[#0F766E]" />{COST_LABELS['mien-phi']?.[lang]}
              </span>
              <span className="inline-flex items-center gap-1 rounded-md bg-[#EDE9FE] px-2.5 py-1 text-[#6D28D9] border border-[#C4B5FD]">
                <Ticket size={12} />{COST_LABELS['co-ban-ve']?.[lang]}
              </span>
            </div>

            {view === 'month' ? (
              <>
                <div className="mt-4 grid grid-cols-7 rounded-t-2xl border border-line bg-white overflow-hidden">
                  {WEEKDAYS[lang].map((d) => <div key={d} className="py-2 text-center text-[11px] font-bold uppercase tracking-wider text-primaryDark border-b border-line">{d}</div>)}
                </div>
                {/* desktop grid */}
                <div className="hidden md:grid grid-cols-7 rounded-b-2xl border border-t-0 border-line bg-white overflow-hidden">
                  {monthCells.map((day, idx) => {
                    const iso = toISO(day);
                    const inMonth = day.getMonth() === monthCursor.getMonth();
                    const isToday = sameDay(day, today);
                    const isSelected = iso === selectedISO;
                    const dayEvents = eventsOn(iso);
                    const alignRight = idx % 7 >= 5;
                    return (
                      <div key={iso} onClick={() => setSelectedISO(iso)} role="button" tabIndex={0} aria-label={`${fmtDate(iso, lang)} · ${dayEvents.length} ${t(lang, 'eventsOnDay')}`}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedISO(iso); } }}
                        className={`min-h-[108px] cursor-pointer border-b border-r border-line p-1.5 [&:nth-child(7n)]:border-r-0 transition-colors hover:bg-sage/15 ${isSelected ? 'bg-sage/25 ring-1 ring-inset ring-primaryAccessible' : inMonth ? 'bg-white' : 'bg-beige'}`}>
                        <div className="flex justify-end">
                          <span className={`inline-flex h-6 min-w-6 px-1 items-center justify-center rounded-full text-[12px] font-bold tabular ${isToday ? 'bg-primaryAccessible text-white' : inMonth ? 'text-ink' : 'text-meta/50'}`}>{day.getDate()}</span>
                        </div>
                        <div className="mt-1 space-y-1">
                          {dayEvents.slice(0, 3).map((a) => {
                            const p = pillCls(a, iso);
                            return (
                              <div key={a.id} className="group relative">
                                {popover(a, alignRight)}
                                <button style={p.style} className={p.cls} onClick={(e) => { e.stopPropagation(); setDetail(a); }} aria-label={loc(lang, a.title)}>
                                  {a.costType === 'mien-phi'
                                    ? <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#99F6E4] inline-block" />
                                    : <Ticket size={10} className="shrink-0 text-[#EDE9FE]" />}
                                  <span className="truncate">{loc(lang, a.title)}</span>
                                </button>
                              </div>
                            );
                          })}
                          {dayEvents.length > 3 && (
                            <button onClick={(e) => { e.stopPropagation(); setDayModalISO(iso); }} className="text-[10.5px] font-bold text-primary hover:text-primaryDark">+{dayEvents.length - 3} {t(lang, 'eventsOnDay')}</button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
                {/* desktop selected-day agenda */}
                <div className="hidden md:block mt-4">
                  <div className="rounded-2xl border border-sage/60 bg-white p-4 shadow-card">
                    <p className="text-[12px] font-bold uppercase tracking-wider text-primaryDark">{fmtDate(selectedISO, lang)} · {eventsOn(selectedISO).length} {t(lang, 'eventsOnDay')}</p>
                    {eventsOn(selectedISO).length === 0
                      ? <p className="mt-2 text-[13px] text-meta italic">{lang === 'vi' ? 'Ngày này chưa có sự kiện ngắn hạn nào (triển lãm dài ngày nằm ở mục phía trên).' : 'No short-term events this day (long exhibitions are listed above).'}</p>
                      : <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">{eventsOn(selectedISO).map(eventCard)}</div>}
                  </div>
                </div>
                {/* mobile grid */}
                <div className="md:hidden rounded-b-2xl border border-t-0 border-line bg-white overflow-hidden">
                  <div className="grid grid-cols-7">
                    {monthCells.map((day) => {
                      const iso = toISO(day);
                      const inMonth = day.getMonth() === monthCursor.getMonth();
                      const isToday = sameDay(day, today);
                      const dayEvents = eventsOn(iso);
                      const selected = iso === selectedISO;
                      return (
                        <button key={iso} onClick={() => setSelectedISO(iso)} aria-pressed={selected} aria-label={`${fmtDate(iso, lang)} · ${dayEvents.length} ${t(lang, 'eventsOnDay')}`}
                          className={`flex flex-col items-center gap-1 py-2 border-b border-r border-line [&:nth-child(7n)]:border-r-0 ${selected ? 'bg-sage/25' : inMonth ? 'bg-white' : 'bg-beige'}`}>
                          <span className={`inline-flex h-7 min-w-7 px-1 items-center justify-center rounded-full text-[13px] font-bold tabular ${isToday ? 'bg-primaryAccessible text-white' : inMonth ? 'text-ink' : 'text-meta/50'}`}>{day.getDate()}</span>
                          <span className="flex gap-1 h-2">
                            {dayEvents.slice(0, 3).map((a) => <span key={a.id} className="h-1.5 w-1.5 rounded-full inline-block" style={{ backgroundColor: catColor(a) }} />)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="p-4 bg-beige">
                    <p className="text-[12px] font-bold uppercase tracking-wider text-primaryDark">{fmtDate(selectedISO, lang)} · {eventsOn(selectedISO).length} {t(lang, 'eventsOnDay')}</p>
                    <div className="mt-3 space-y-3">
                      {eventsOn(selectedISO).length === 0
                        ? <p className="text-[13px] text-meta italic">{lang === 'vi' ? 'Ngày này chưa có sự kiện ngắn hạn nào.' : 'No short-term events this day.'}</p>
                        : eventsOn(selectedISO).map(eventCard)}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
                {weekDays.map((day) => {
                  const iso = toISO(day);
                  const dayEvents = eventsOn(iso);
                  return (
                    <div key={iso} className={`rounded-2xl border p-3 ${sameDay(day, today) ? 'border-primaryAccessible bg-white shadow-card' : 'border-line bg-white'}`}>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-meta">{WEEKDAYS[lang][(day.getDay() + 6) % 7]}</span>
                        <span className={`inline-flex h-7 min-w-7 px-1 items-center justify-center rounded-full text-[13px] font-bold tabular ${sameDay(day, today) ? 'bg-primaryAccessible text-white' : ''}`}>{day.getDate()}</span>
                      </div>
                      <div className="mt-2.5 space-y-2">
                        {dayEvents.length === 0 ? <p className="text-[11.5px] text-meta italic py-1">—</p> : dayEvents.map((a) => (
                          <button key={a.id} onClick={() => setDetail(a)} className="block w-full text-left rounded-xl border border-line bg-beige p-2.5 hover:border-primaryAccessible transition-colors">
                            <span className="flex items-center gap-1.5">
                              <span className="h-2 w-2 shrink-0 rounded-full inline-block" style={{ backgroundColor: catColor(a) }} />
                              <span className="text-[10px] font-bold uppercase tracking-wide text-primaryDark truncate">{CATEGORY_LABELS[a.category]?.[lang]}</span>
                              {costChip(a)}
                            </span>
                            <span className="mt-1 block font-sans text-[13.5px] font-bold leading-snug line-clamp-2 text-ink">{loc(lang, a.title)}</span>
                            <span className="mt-1 block text-[11px] text-meta">{a.district} · {TIME_LABELS[a.timeStatus]?.[lang]}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}

        {view === 'agenda' && (
          <div className="mt-6 space-y-3 max-w-3xl">
            {events.length === 0
              ? <div className="rounded-2xl border border-dashed border-line bg-white py-12 text-center text-[14px] text-meta">{t(lang, 'noResult')}</div>
              : events.map(eventCard)}
          </div>
        )}
      </div>

      <AnimatePresence>
        {dayModalISO && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-primaryDark/50" onClick={() => setDayModalISO(null)} />
            <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} className="relative w-full max-w-lg max-h-[86vh] overflow-y-auto rounded-3xl bg-white border border-line shadow-lift p-6" role="dialog" aria-modal="true" aria-label={fmtDate(dayModalISO, lang)}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-brand text-[26px] leading-none text-primaryDark">{fmtDate(dayModalISO, lang)}</h3>
                  <p className="mt-1 text-[12.5px] text-meta">{eventsOn(dayModalISO).length} {t(lang, 'eventsOnDay')}</p>
                </div>
                <button onClick={() => setDayModalISO(null)} aria-label={t(lang, 'close')} className="p-2 text-meta hover:text-primaryDark"><X size={19} /></button>
              </div>
              <div className="mt-4 space-y-3">{eventsOn(dayModalISO).map(eventCard)}</div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {detail && (
          <div className="fixed inset-0 z-[72] flex items-end sm:items-center justify-center sm:p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-primaryDark/50" onClick={() => setDetail(null)} />
            <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[560px] max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white border border-line shadow-lift" role="dialog" aria-modal="true" aria-label={loc(lang, detail.title)}>
              <div className="relative">
                <SafeImage src={detail.heroImage} alt={loc(lang, detail.title)} ratioClass="aspect-[16/8]" className="w-full h-full object-cover" />
                <button onClick={() => setDetail(null)} aria-label={t(lang, 'close')} className="absolute right-3 top-3 w-9 h-9 rounded-full bg-white/95 border border-line flex items-center justify-center text-primaryDark shadow-card"><X size={17} /></button>
                <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
                  <span className="rounded-md px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-sm" style={{ backgroundColor: catColor(detail) }}>{CATEGORY_LABELS[detail.category]?.[lang]}</span>
                  <span className="rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-primaryDark border border-line shadow-sm">{TIME_LABELS[detail.timeStatus]?.[lang]}</span>
                  {costChip(detail)}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-sans text-[22px] leading-snug font-bold text-ink">{loc(lang, detail.title)}</h3>
                <dl className="mt-4 space-y-2.5 text-[13.5px] text-ink/85">
                  <div className="flex gap-2.5"><CalendarDays size={16} className="text-primary mt-0.5 shrink-0" /><span>{detail.startDate ? fmtDate(detail.startDate, lang) : detail.dates}{detail.endDate && detail.endDate !== detail.startDate ? ` – ${fmtDate(detail.endDate, lang)}` : ''}</span></div>
                  <div className="flex gap-2.5"><MapPin size={16} className="text-primary mt-0.5 shrink-0" /><span><b>{detail.district}</b> · {detail.address}</span></div>
                  <div className="flex gap-2.5"><Ticket size={16} className="text-primary mt-0.5 shrink-0" /><span>{loc(lang, detail.priceNote)}</span></div>
                  <div className="flex gap-2.5"><Clock size={16} className="text-primary mt-0.5 shrink-0" /><span>{loc(lang, detail.openingHours)}</span></div>
                </dl>
                <p className="mt-4 text-[14px] leading-relaxed text-meta">{loc(lang, detail.excerpt)}</p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {saveBtn(detail)}
                  <a href={googleCalUrl(detail, lang)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-primaryAccessible text-white px-4 py-2 text-[12.5px] font-semibold hover:bg-primaryDark transition-colors">
                    <CalendarDays size={13} /> {t(lang, 'addToGoogleCal')} <ExternalLink size={12} />
                  </a>
                  <Link to={`/bai-viet/${detail.slug}`} onClick={() => setDetail(null)} className="inline-flex items-center gap-1.5 rounded-full border border-sage/70 bg-beige px-4 py-2 text-[12.5px] font-semibold text-primaryDark hover:border-primaryAccessible transition-colors">
                    {t(lang, 'readFullArticle')} →
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
