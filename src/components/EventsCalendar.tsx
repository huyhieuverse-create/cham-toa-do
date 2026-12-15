import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bookmark, CalendarDays, ChevronLeft, ChevronRight, Clock, ExternalLink, MapPin, Ticket, X } from 'lucide-react';
import type { Article } from '../types';
import { useApp } from '../context/AppContext';
import { t, loc, CATEGORY_LABELS, COST_LABELS } from '../i18n';
import { SafeImage } from './Logo';
import { Badges } from './Hero';
import type { Filters } from './FilterBar';

/* ---------- date helpers (ISO yyyy-mm-dd string compare works lexicographically) ---------- */
const pad = (n: number) => String(n).padStart(2, '0');
const toISO = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseISO = (s: string) => { const [y, m, dd] = s.split('-').map(Number); return new Date(y, m - 1, dd); };
const addDays = (d: Date, n: number) => { const c = new Date(d); c.setDate(c.getDate() + n); return c; };
const sameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
function fmtDate(iso: string, lang: string) {
  const d = parseISO(iso);
  return lang === 'vi' ? `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}` : `${d.toLocaleString('en', { month: 'short' })} ${d.getDate()}, ${d.getFullYear()}`;
}
const MONTHS_VI = ['Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6', 'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'];
const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAYS = { vi: ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] } as const;

function catColor(a: Article): string {
  return a.category === 'su-kien-van-hoa' ? '#328E1F' : '#0D5107';
}
function googleCalUrl(a: Article, lang: string): string {
  if (!a.startDate) return '#';
  const start = a.startDate.replace(/-/g, '');
  const endBase = a.endDate || a.startDate;
  const endPlus = toISO(addDays(parseISO(endBase), 1)).replace(/-/g, '');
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

export default function EventsCalendar({ filters }: { filters: Filters }) {
  const { lang, store, isBookmarked, toggleBookmark, showToast } = useApp();
  const today = useMemo(() => new Date(), []);
  const todayISO = toISO(today);
  const [cursor, setCursor] = useState<Date>(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [view, setView] = useState<View>('month');
  const [selectedISO, setSelectedISO] = useState<string>(todayISO);
  const [detail, setDetail] = useState<Article | null>(null);
  const [dayModalISO, setDayModalISO] = useState<string | null>(null);

  const events = useMemo(() => store.articles.filter((a) => {
    if (!a.startDate) return false;
    if (a.category !== 'su-kien-van-hoa' && a.category !== 'trien-lam-workshop') return false;
    if (filters.district && a.district !== filters.district) return false;
    if (filters.cost && a.costType !== filters.cost) return false;
    if (filters.time && a.timeStatus !== filters.time) return false;
    return true;
  }).sort((x, y) => String(x.startDate).localeCompare(String(y.startDate))), [store, filters]);

  const eventsOn = (iso: string) => events.filter((a) => a.startDate && a.startDate <= iso && (a.endDate || a.startDate) >= iso);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setDetail(null); setDayModalISO(null); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const shift = (dir: 1 | -1) => {
    setCursor((c) => {
      if (view === 'week') return addDays(c, dir * 7);
      return new Date(c.getFullYear(), c.getMonth() + dir, 1);
    });
  };
  const goToday = () => {
    setCursor(view === 'week' ? addDays(today, -((today.getDay() + 6) % 7)) : new Date(today.getFullYear(), today.getMonth(), 1));
    setSelectedISO(todayISO);
  };

  const monthTitle = lang === 'vi' ? `${MONTHS_VI[cursor.getMonth()]}, ${cursor.getFullYear()}` : `${MONTHS_EN[cursor.getMonth()]} ${cursor.getFullYear()}`;

  const monthCells = useMemo(() => {
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
    const offset = (first.getDay() + 6) % 7;
    const start = addDays(first, -offset);
    return Array.from({ length: 42 }, (_, i) => addDays(start, i));
  }, [cursor]);

  const weekDays = useMemo(() => {
    const base = view === 'week' ? cursor : addDays(today, -((today.getDay() + 6) % 7));
    return Array.from({ length: 7 }, (_, i) => addDays(base, i));
  }, [cursor, view, today]);

  const pillCls = (a: Article, iso: string) => {
    const start = a.startDate || iso;
    const end = a.endDate || start;
    const isMulti = start !== end;
    const contL = isMulti && start < iso;
    const contR = isMulti && end > iso;
    const free = a.costType === 'mien-phi';
    return {
      style: free
        ? { backgroundColor: '#92CF83', color: '#0D5107' }
        : { backgroundColor: catColor(a), color: '#FFFFFF' },
      cls: `block w-full truncate text-left text-[10.5px] leading-tight font-semibold px-1.5 py-[3px] ${contL ? 'rounded-l-none' : 'rounded-l-md'} ${contR ? 'rounded-r-none' : 'rounded-r-md'} -ml-px hover:opacity-85 transition-opacity`,
    };
  };

  const saveBtn = (a: Article) => {
    const saved = isBookmarked(a.id);
    return (
      <button onClick={() => { toggleBookmark(a.id); showToast(saved ? (lang === 'vi' ? 'Đã bỏ lưu sự kiện' : 'Removed') : t(lang, 'savedPlace')); }}
        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[12px] font-semibold transition-colors ${saved ? 'border-primary bg-primary/10 text-primaryDark' : 'border-sage/60 bg-white text-primaryDark hover:border-primary'}`}>
        <Bookmark size={13} className={saved ? 'fill-primaryDark' : ''} /> {saved ? t(lang, 'savedPlace') : t(lang, 'saveEvent')}
      </button>
    );
  };

  const eventCard = (a: Article) => (
    <div key={a.id} className="group flex gap-3.5 rounded-2xl border border-line bg-white p-3 shadow-card hover:shadow-lift transition-shadow">
      <Link to={`/bai-viet/${a.slug}`} className="img-zoom w-[92px] h-[72px] shrink-0 rounded-xl overflow-hidden border border-line">
        <SafeImage src={a.heroImage} alt="" className="w-full h-full object-cover" ratioClass="aspect-[4/3]" />
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap gap-1.5">
          <span className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white" style={{ backgroundColor: catColor(a) }}>{CATEGORY_LABELS[a.category]?.[lang]}</span>
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${a.costType === 'mien-phi' ? 'bg-sage/30 text-primaryDark' : 'bg-beige2 text-primaryDark border border-line'}`}>{COST_LABELS[a.costType]?.[lang]}</span>
        </div>
        <Link to={`/bai-viet/${a.slug}`} className="mt-1.5 block font-serif text-[15.5px] font-bold leading-snug line-clamp-2"><span className="link-underline">{loc(lang, a.title)}</span></Link>
        <p className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[11.5px] text-meta">
          <span className="inline-flex items-center gap-1"><CalendarDays size={12} className="text-primary" />{fmtDate(a.startDate!, lang)}{a.endDate && a.endDate !== a.startDate ? ` – ${fmtDate(a.endDate, lang)}` : ''}</span>
          <span className="inline-flex items-center gap-1"><MapPin size={12} className="text-primary" />{a.district}</span>
        </p>
      </div>
    </div>
  );

  return (
    <section id="su-kien" className="scroll-mt-[140px] border-t border-line bg-beige2/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.28em] text-primary"><CalendarDays size={14} /> {t(lang, 'calendarTitle')}</p>
            <h2 className="mt-2 font-brand text-[34px] sm:text-[40px] leading-none text-primaryDark">{t(lang, 'navCulture')}</h2>
            <p className="mt-2 text-[13.5px] text-meta max-w-xl">{lang === 'vi' ? 'Lịch sự kiện văn hoá & triển lãm - workshop theo tháng — lọc theo Khu vực / Chi phí ở bộ lọc phía trên, bấm vào sự kiện để xem chi tiết.' : 'Monthly calendar of cultural events and exhibitions - workshops — use the filters above, click an event for details.'}</p>
          </div>
          <div className="flex rounded-full border border-sage/60 bg-white p-1 shadow-card" role="tablist" aria-label="Calendar view">
            {([['month', t(lang, 'monthView')], ['week', lang === 'vi' ? 'Lịch tuần' : 'Week view'], ['agenda', t(lang, 'listView')]] as [View, string][]).map(([v, label]) => (
              <button key={v} role="tab" aria-selected={view === v} onClick={() => setView(v)}
                className={`px-3.5 sm:px-4 py-2 rounded-full text-[12px] sm:text-[12.5px] font-bold transition-colors ${view === v ? 'bg-primary text-white' : 'text-primaryDark hover:text-primary'}`}>{label}</button>
            ))}
          </div>
        </div>

        {view !== 'agenda' && (
          <>
            {/* controls */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button onClick={goToday} className="rounded-full border border-sage/70 bg-white px-4 py-2 text-[12.5px] font-bold text-primaryDark hover:border-primary hover:text-primary transition-colors">{t(lang, 'today')}</button>
              <div className="flex items-center gap-1">
                <button onClick={() => shift(-1)} aria-label="Tháng trước" className="w-9 h-9 rounded-full border border-line bg-white flex items-center justify-center text-primaryDark hover:border-primary hover:text-primary transition-colors"><ChevronLeft size={17} /></button>
                <button onClick={() => shift(1)} aria-label="Tháng sau" className="w-9 h-9 rounded-full border border-line bg-white flex items-center justify-center text-primaryDark hover:border-primary hover:text-primary transition-colors"><ChevronRight size={17} /></button>
              </div>
              <h3 className="font-brand text-[24px] sm:text-[28px] text-primaryDark">{view === 'week'
                ? `${fmtDate(toISO(weekDays[0]), lang)} – ${fmtDate(toISO(weekDays[6]), lang)}`
                : monthTitle}</h3>
              <span className="ml-auto hidden md:inline-flex items-center gap-4 text-[11.5px] font-semibold text-meta">
                <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-primary inline-block" />{CATEGORY_LABELS['su-kien-van-hoa']?.[lang]}</span>
                <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-primaryDark inline-block" />{CATEGORY_LABELS['trien-lam-workshop']?.[lang]}</span>
                <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-sage inline-block" />{COST_LABELS['mien-phi']?.[lang]}</span>
              </span>
            </div>

            {view === 'month' ? (
              <>
                {/* weekday header */}
                <div className="mt-4 grid grid-cols-7 rounded-t-2xl border border-line bg-white overflow-hidden">
                  {WEEKDAYS[lang].map((d) => <div key={d} className="py-2 text-center text-[11px] font-bold uppercase tracking-wider text-primaryDark border-b border-line">{d}</div>)}
                </div>
                {/* desktop grid */}
                <div className="hidden md:grid grid-cols-7 rounded-b-2xl border border-t-0 border-line bg-white overflow-hidden">
                  {monthCells.map((day) => {
                    const iso = toISO(day);
                    const inMonth = day.getMonth() === cursor.getMonth();
                    const isToday = sameDay(day, today);
                    const dayEvents = eventsOn(iso);
                    return (
                      <div key={iso} className={`min-h-[108px] border-b border-r border-line p-1.5 [&:nth-child(7n)]:border-r-0 ${inMonth ? 'bg-white' : 'bg-beige/70'}`}>
                        <div className="flex justify-end">
                          <span className={`inline-flex h-6 min-w-6 px-1 items-center justify-center rounded-full text-[12px] font-bold tabular ${isToday ? 'bg-primary text-white' : inMonth ? 'text-ink' : 'text-meta/50'}`}>{day.getDate()}</span>
                        </div>
                        <div className="mt-1 space-y-1">
                          {dayEvents.slice(0, 3).map((a) => {
                            const p = pillCls(a, iso);
                            return <button key={a.id} style={p.style} className={p.cls} onClick={() => setDetail(a)} title={loc(lang, a.title)}>{loc(lang, a.title)}</button>;
                          })}
                          {dayEvents.length > 3 && (
                            <button onClick={() => setDayModalISO(iso)} className="text-[10.5px] font-bold text-primary hover:text-primaryDark">+{dayEvents.length - 3} {t(lang, 'eventsOnDay')}</button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
                {/* mobile grid */}
                <div className="md:hidden rounded-b-2xl border border-t-0 border-line bg-white overflow-hidden">
                  <div className="grid grid-cols-7">
                    {monthCells.map((day) => {
                      const iso = toISO(day);
                      const inMonth = day.getMonth() === cursor.getMonth();
                      const isToday = sameDay(day, today);
                      const dayEvents = eventsOn(iso);
                      const selected = iso === selectedISO;
                      return (
                        <button key={iso} onClick={() => setSelectedISO(iso)} aria-pressed={selected}
                          className={`flex flex-col items-center gap-1 py-2 border-b border-r border-line [&:nth-child(7n)]:border-r-0 ${selected ? 'bg-sage/25' : inMonth ? 'bg-white' : 'bg-beige/70'}`}>
                          <span className={`inline-flex h-7 min-w-7 px-1 items-center justify-center rounded-full text-[13px] font-bold tabular ${isToday ? 'bg-primary text-white' : inMonth ? 'text-ink' : 'text-meta/50'}`}>{day.getDate()}</span>
                          <span className="flex gap-1 h-2">
                            {dayEvents.slice(0, 3).map((a) => <span key={a.id} className="h-1.5 w-1.5 rounded-full inline-block" style={{ backgroundColor: a.costType === 'mien-phi' ? '#92CF83' : catColor(a) }} />)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="p-4 bg-beige/60">
                    <p className="text-[12px] font-bold uppercase tracking-wider text-primaryDark">{fmtDate(selectedISO, lang)} · {eventsOn(selectedISO).length} {t(lang, 'eventsOnDay')}</p>
                    <div className="mt-3 space-y-3">
                      {eventsOn(selectedISO).length === 0
                        ? <p className="text-[13px] text-meta italic">{lang === 'vi' ? 'Ngày này chưa có sự kiện nào trong lịch.' : 'No events on this day yet.'}</p>
                        : eventsOn(selectedISO).map(eventCard)}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              /* week view */
              <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-7 gap-3">
                {weekDays.map((day) => {
                  const iso = toISO(day);
                  const dayEvents = eventsOn(iso);
                  return (
                    <div key={iso} className={`rounded-2xl border p-3 ${sameDay(day, today) ? 'border-primary bg-white shadow-card' : 'border-line bg-white'}`}>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-meta">{WEEKDAYS[lang][(day.getDay() + 6) % 7]}</span>
                        <span className={`inline-flex h-7 min-w-7 px-1 items-center justify-center rounded-full text-[13px] font-bold tabular ${sameDay(day, today) ? 'bg-primary text-white' : ''}`}>{day.getDate()}</span>
                      </div>
                      <div className="mt-2.5 space-y-2">
                        {dayEvents.length === 0 ? <p className="text-[11.5px] text-meta italic py-1">—</p> : dayEvents.map((a) => (
                          <button key={a.id} onClick={() => setDetail(a)} className="block w-full text-left rounded-xl border border-line bg-beige/70 p-2.5 hover:border-primary transition-colors">
                            <span className="block font-serif text-[13.5px] font-bold leading-snug line-clamp-2">{loc(lang, a.title)}</span>
                            <span className="mt-1 block text-[11px] text-meta">{a.district} · {COST_LABELS[a.costType]?.[lang]}</span>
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

      {/* day overflow modal */}
      <AnimatePresence>
        {dayModalISO && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-ink/45" onClick={() => setDayModalISO(null)} />
            <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} className="relative w-full max-w-lg max-h-[86vh] overflow-y-auto rounded-3xl bg-white border border-line shadow-lift p-6" role="dialog" aria-modal="true">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-brand text-[24px] text-primaryDark">{fmtDate(dayModalISO, lang)}</h3>
                  <p className="text-[12.5px] text-meta">{eventsOn(dayModalISO).length} {t(lang, 'eventsOnDay')}</p>
                </div>
                <button onClick={() => setDayModalISO(null)} aria-label={t(lang, 'close')} className="p-2 text-meta hover:text-primaryDark"><X size={19} /></button>
              </div>
              <div className="mt-4 space-y-3">{eventsOn(dayModalISO).map(eventCard)}</div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* event detail modal */}
      <AnimatePresence>
        {detail && (
          <div className="fixed inset-0 z-[72] flex items-end sm:items-center justify-center sm:p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-ink/50" onClick={() => setDetail(null)} />
            <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[560px] max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white border border-line shadow-lift" role="dialog" aria-modal="true">
              <div className="relative">
                <SafeImage src={detail.heroImage} alt={loc(lang, detail.title)} ratioClass="aspect-[16/8]" className="w-full h-full object-cover" />
                <button onClick={() => setDetail(null)} aria-label={t(lang, 'close')} className="absolute right-3 top-3 w-9 h-9 rounded-full bg-white/95 border border-line flex items-center justify-center text-primaryDark shadow-card"><X size={17} /></button>
                <div className="absolute left-4 top-4"><Badges a={detail} small /></div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-[24px] leading-snug font-bold text-ink">{loc(lang, detail.title)}</h3>
                <dl className="mt-4 space-y-2.5 text-[13.5px] text-ink/85">
                  <div className="flex gap-2.5"><CalendarDays size={16} className="text-primary mt-0.5 shrink-0" /><span>{detail.startDate ? fmtDate(detail.startDate, lang) : detail.dates}{detail.endDate && detail.endDate !== detail.startDate ? ` – ${fmtDate(detail.endDate, lang)}` : ''}</span></div>
                  <div className="flex gap-2.5"><MapPin size={16} className="text-primary mt-0.5 shrink-0" /><span><b>{detail.district}</b> · {detail.address}</span></div>
                  <div className="flex gap-2.5"><Ticket size={16} className="text-primary mt-0.5 shrink-0" /><span>{loc(lang, detail.priceNote)}</span></div>
                  <div className="flex gap-2.5"><Clock size={16} className="text-primary mt-0.5 shrink-0" /><span>{loc(lang, detail.openingHours)}</span></div>
                </dl>
                <p className="mt-4 text-[14px] leading-relaxed text-meta">{loc(lang, detail.excerpt)}</p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {saveBtn(detail)}
                  <a href={googleCalUrl(detail, lang)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-primary text-white px-4 py-2 text-[12.5px] font-semibold hover:bg-primaryDark transition-colors">
                    <CalendarDays size={13} /> {t(lang, 'addToGoogleCal')} <ExternalLink size={12} />
                  </a>
                  <Link to={`/bai-viet/${detail.slug}`} onClick={() => setDetail(null)} className="inline-flex items-center gap-1.5 rounded-full border border-sage/70 bg-beige px-4 py-2 text-[12.5px] font-semibold text-primaryDark hover:border-primary transition-colors">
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
