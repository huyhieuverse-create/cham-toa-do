import { useState } from 'react';
import { Search, X, List, LayoutGrid, Grip, ArrowUpDown, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t, CATEGORY_LABELS, TIME_LABELS, COST_LABELS } from '../i18n';
import type { CategoryKey, TimeStatusKey, CostTypeKey } from '../types';
import type { Density } from './Hero';

export type SortKey = 'newest' | 'popular' | 'ending';
export interface Filters { query: string; category: string; time: string; district: string; cost: string; sort: SortKey; density: Density; }
export const defaultFilters: Filters = { query: '', category: '', time: '', district: '', cost: '', sort: 'newest', density: 'medium' };

export const CATEGORIES: CategoryKey[] = ['bao-tang', 'trien-lam-workshop', 'su-kien-van-hoa', 'khac'];
export const TIMES: TimeStatusKey[] = ['dang-dien-ra', 'sap-dien-ra', 'mo-quanh-nam'];
export const DISTRICTS = ['Ba Đình', 'Hoàn Kiếm', 'Đống Đa', 'Cầu Giấy', 'Tây Hồ', 'Nam Từ Liêm', 'Hai Bà Trưng', 'Thanh Xuân', 'Đông Anh', 'Sơn Tây'];
export const COSTS: CostTypeKey[] = ['mien-phi', 'co-ban-ve'];

function ChipRow({ label, options, value, onChange, allLabel, translate }: { label: string; options: string[]; value: string; onChange: (v: string) => void; allLabel: string; translate?: (v: string) => string }) {
  const opts = [{ v: '', l: allLabel }, ...options.map((o) => ({ v: o, l: translate ? translate(o) : o }))];
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-primaryDark w-[92px] shrink-0">{label}</span>
      <div className="flex flex-wrap gap-1.5">
        {opts.map((o) => (
          <button key={o.v || '__all'} onClick={() => onChange(o.v)} aria-pressed={value === o.v}
            className={`px-3 py-1.5 rounded-full text-[12.5px] font-medium border transition-colors ${value === o.v ? 'bg-primaryAccessible text-white border-primaryAccessible' : 'bg-white text-primaryDark border-sage/50 hover:border-primary hover:text-primary'}`}>
            {o.l}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function FilterBar({ filters, onChange, count }: { filters: Filters; onChange: (f: Filters) => void; count: number }) {
  const { lang } = useApp();
  const [expanded, setExpanded] = useState(false);
  const set = (patch: Partial<Filters>) => onChange({ ...filters, ...patch });
  const activeDimCount = [filters.category, filters.time, filters.district, filters.cost].filter(Boolean).length;

  const densityBtn = (d: Density, label: string, Icon: typeof List) => (
    <button onClick={() => set({ density: d })} aria-pressed={filters.density === d} aria-label={label} title={label}
      className={`inline-flex items-center justify-center px-3 py-2 text-[12px] font-bold transition-colors ${filters.density === d ? 'bg-primaryAccessible text-white' : 'text-meta hover:text-primaryDark'}`}>
      <Icon size={15} />
    </button>
  );

  const activeChips: { label: string; clear: () => void }[] = [];
  if (filters.query) activeChips.push({ label: `“${filters.query}”`, clear: () => set({ query: '' }) });
  if (filters.category) activeChips.push({ label: CATEGORY_LABELS[filters.category as CategoryKey]?.[lang] || filters.category, clear: () => set({ category: '' }) });
  if (filters.time) activeChips.push({ label: TIME_LABELS[filters.time as TimeStatusKey]?.[lang] || filters.time, clear: () => set({ time: '' }) });
  if (filters.district) activeChips.push({ label: filters.district, clear: () => set({ district: '' }) });
  if (filters.cost) activeChips.push({ label: COST_LABELS[filters.cost as CostTypeKey]?.[lang] || filters.cost, clear: () => set({ cost: '' }) });

  const resetAll = () => onChange({ ...defaultFilters, sort: filters.sort, density: filters.density });

  const rows = (
    <div className="grid gap-2.5">
      <ChipRow label={t(lang, 'category')} options={CATEGORIES} value={filters.category} onChange={(v) => set({ category: v })} allLabel={t(lang, 'all')} translate={(v) => CATEGORY_LABELS[v as CategoryKey]?.[lang] || v} />
      <ChipRow label={t(lang, 'time')} options={TIMES} value={filters.time} onChange={(v) => set({ time: v })} allLabel={t(lang, 'all')} translate={(v) => TIME_LABELS[v as TimeStatusKey]?.[lang] || v} />
      <ChipRow label={t(lang, 'district')} options={DISTRICTS} value={filters.district} onChange={(v) => set({ district: v })} allLabel={t(lang, 'all')} />
      <ChipRow label={t(lang, 'cost')} options={COSTS} value={filters.cost} onChange={(v) => set({ cost: v })} allLabel={t(lang, 'all')} translate={(v) => COST_LABELS[v as CostTypeKey]?.[lang] || v} />
    </div>
  );

  return (
    <div className="sticky top-[72px] z-30 bg-beige/95 backdrop-blur border-b border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-2.5">
        {/* compact single row */}
        <div className="flex items-center gap-2 sm:gap-3">
          <label className="relative flex-1 min-w-[140px]">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-meta" />
            <input value={filters.query} onChange={(e) => set({ query: e.target.value })} placeholder={t(lang, 'searchPlaceholder')}
              className="w-full rounded-full border border-line bg-white pl-10 pr-9 py-2.5 text-[13.5px] outline-none focus:border-primary focus:ring-2 focus:ring-sage/40 transition" />
            {filters.query && <button onClick={() => set({ query: '' })} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-meta hover:text-primaryDark" aria-label="Xoá tìm kiếm"><X size={15} /></button>}
          </label>

          <label className="hidden md:inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-primaryDark shrink-0">
            <ArrowUpDown size={13} /> {t(lang, 'sort')}
            <div className="relative inline-flex items-center">
              <select value={filters.sort} onChange={(e) => set({ sort: e.target.value as SortKey })} aria-label={t(lang, 'sort')}
                className="appearance-none rounded-full border border-line bg-white pl-3.5 pr-8 py-2 text-[12.5px] font-semibold normal-case tracking-normal text-ink outline-none focus:border-primary cursor-pointer">
                <option value="newest">{t(lang, 'newest')}</option>
                <option value="popular">{t(lang, 'popular')}</option>
                <option value="ending">{t(lang, 'endingSoon')}</option>
              </select>
              <ChevronDown size={14} className="pointer-events-none absolute right-2.5 text-primaryDark" />
            </div>
          </label>

          <div className="flex items-center rounded-full border border-line bg-white overflow-hidden shrink-0" role="group" aria-label="Mật độ hiển thị / Density">
            {densityBtn('sparse', t(lang, 'sparse'), List)}
            {densityBtn('medium', t(lang, 'medium'), LayoutGrid)}
            {densityBtn('dense', t(lang, 'dense'), Grip)}
          </div>

          <button onClick={() => setExpanded((v) => !v)} aria-expanded={expanded} aria-label={lang === 'vi' ? 'Bộ lọc' : 'Filters'}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2.5 text-[12.5px] font-bold shrink-0 transition-colors ${expanded ? 'bg-primaryDark text-white' : 'bg-white border border-sage/70 text-primaryDark hover:border-primary'}`}>
            <SlidersHorizontal size={15} />
            <span className="hidden xs:inline sm:inline whitespace-nowrap">{lang === 'vi' ? 'Bộ lọc' : 'Filters'}{activeDimCount > 0 ? ` (${activeDimCount})` : ''}</span>
            <span className="sm:hidden whitespace-nowrap">{lang === 'vi' ? 'Lọc' : 'Filter'}{activeDimCount > 0 ? ` (${activeDimCount})` : ''}</span>
            <ChevronDown size={14} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* active chips strip */}
        {(activeChips.length > 0 || true) && (
          <div className="mt-2 flex items-center gap-2">
            <span className="text-[12px] text-meta shrink-0"><b className="text-primaryDark tabular">{count}</b> {t(lang, 'results')}</span>
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
              {activeChips.map((c, i) => (
                <button key={i} onClick={c.clear} className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-sage/25 text-primaryDark border border-sage/60 px-2.5 py-1 text-[11.5px] font-semibold hover:bg-primaryAccessible hover:text-white hover:border-primaryAccessible transition-colors">
                  {c.label} <X size={12} />
                </button>
              ))}
              {activeChips.length > 0 && (
                <button onClick={resetAll} className="shrink-0 text-[12px] font-bold underline underline-offset-2 text-primary hover:text-primaryDark whitespace-nowrap">
                  {t(lang, 'reset')}
                </button>
              )}
            </div>
            <label className="md:hidden inline-flex items-center gap-1 ml-auto shrink-0 text-[11px] font-bold uppercase text-primaryDark">
              <ArrowUpDown size={12} />
              <div className="relative inline-flex items-center">
                <select value={filters.sort} onChange={(e) => set({ sort: e.target.value as SortKey })} aria-label={t(lang, 'sort')}
                  className="appearance-none rounded-full border border-line bg-white pl-3 pr-7 py-1.5 text-[12px] font-semibold normal-case text-ink outline-none cursor-pointer">
                  <option value="newest">{t(lang, 'newest')}</option>
                  <option value="popular">{t(lang, 'popular')}</option>
                  <option value="ending">{t(lang, 'endingSoon')}</option>
                </select>
                <ChevronDown size={13} className="pointer-events-none absolute right-2 text-primaryDark" />
              </div>
            </label>
          </div>
        )}

        {/* expanded panel — desktop inline */}
        {expanded && (
          <div className="hidden sm:block mt-3 rounded-2xl border border-sage/50 bg-white p-4 shadow-card">
            {rows}
            <div className="mt-3 flex items-center justify-end gap-3 border-t border-line pt-3">
              <button onClick={resetAll} className="text-[12.5px] font-bold text-meta hover:text-primaryDark underline underline-offset-2">{t(lang, 'reset')}</button>
              <button onClick={() => setExpanded(false)} className="rounded-full bg-primaryAccessible text-white px-5 py-2 text-[12.5px] font-bold hover:bg-primaryDark transition-colors">
                {lang === 'vi' ? `Xem ${count} kết quả` : `Show ${count} results`}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* expanded panel — mobile bottom sheet */}
      {expanded && (
        <div className="sm:hidden">
          <div className="fixed inset-0 z-[64] bg-primaryDark/45" onClick={() => setExpanded(false)} aria-hidden="true" />
          <div className="fixed inset-x-0 bottom-0 z-[65] max-h-[82vh] overflow-y-auto rounded-t-3xl bg-beige border-t border-sage/60 p-5 pb-7 shadow-lift" role="dialog" aria-modal="true" aria-label={lang === 'vi' ? 'Bộ lọc' : 'Filters'}>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-sans text-[17px] font-bold text-primaryDark flex items-center gap-2"><SlidersHorizontal size={17} className="text-primary" />{lang === 'vi' ? 'Bộ lọc' : 'Filters'}{activeDimCount > 0 ? ` (${activeDimCount})` : ''}</h3>
              <button onClick={() => setExpanded(false)} aria-label={t(lang, 'close')} className="p-2 text-meta hover:text-primaryDark"><X size={19} /></button>
            </div>
            {rows}
            <div className="mt-5 flex items-center gap-3">
              <button onClick={resetAll} className="rounded-full border border-line bg-white px-5 py-3 text-[13px] font-bold text-primaryDark">{t(lang, 'reset')}</button>
              <button onClick={() => setExpanded(false)} className="flex-1 rounded-full bg-primaryAccessible text-white px-5 py-3 text-[13px] font-bold hover:bg-primaryDark transition-colors">
                {lang === 'vi' ? `Xem ${count} kết quả` : `Show ${count} results`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
