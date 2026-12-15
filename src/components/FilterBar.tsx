import { Search, X, List, LayoutGrid, Grip, ArrowUpDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t, CATEGORY_LABELS, TIME_LABELS, COST_LABELS } from '../i18n';
import type { CategoryKey, TimeStatusKey, CostTypeKey } from '../types';
import type { Density } from './Hero';

export type SortKey = 'newest' | 'popular' | 'ending';
export interface Filters { query: string; category: string; time: string; district: string; cost: string; sort: SortKey; density: Density; }
export const defaultFilters: Filters = { query: '', category: '', time: '', district: '', cost: '', sort: 'newest', density: 'medium' };

export const CATEGORIES: CategoryKey[] = ['bao-tang', 'trien-lam-workshop', 'su-kien-van-hoa', 'khac'];
export const TIMES: TimeStatusKey[] = ['dang-dien-ra', 'sap-dien-ra', 'mo-quanh-nam'];
export const DISTRICTS = ['Ba Đình', 'Hoàn Kiếm', 'Đống Đa', 'Cầu Giấy', 'Tây Hồ', 'Nam Từ Liêm', 'Hai Bà Trưng', 'Thanh Xuân'];
export const COSTS: CostTypeKey[] = ['mien-phi', 'co-ban-ve'];

function ChipRow({ label, options, value, onChange, allLabel, translate }: { label: string; options: string[]; value: string; onChange: (v: string) => void; allLabel: string; translate?: (v: string) => string }) {
  const opts = [{ v: '', l: allLabel }, ...options.map((o) => ({ v: o, l: translate ? translate(o) : o }))];
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary w-[92px] shrink-0">{label}</span>
      <div className="flex flex-wrap gap-1.5">
        {opts.map((o) => (
          <button key={o.v || '__all'} onClick={() => onChange(o.v)} aria-pressed={value === o.v}
            className={`px-3 py-1.5 rounded-full text-[12.5px] font-medium border transition-colors ${value === o.v ? 'bg-primary text-white border-primary' : 'bg-white text-primaryDark border-sage/50 hover:border-primary hover:text-primary'}`}>
            {o.l}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function FilterBar({ filters, onChange, count }: { filters: Filters; onChange: (f: Filters) => void; count: number }) {
  const { lang } = useApp();
  const set = (patch: Partial<Filters>) => onChange({ ...filters, ...patch });
  const activeCount = [filters.category, filters.time, filters.district, filters.cost].filter(Boolean).length + (filters.query ? 1 : 0);

  const densityBtn = (d: Density, label: string, Icon: typeof List) => (
    <button onClick={() => set({ density: d })} aria-pressed={filters.density === d} title={label}
      className={`inline-flex items-center gap-1.5 px-3 py-2 text-[12px] font-bold transition-colors ${filters.density === d ? 'bg-primary text-white' : 'text-meta hover:text-primary'}`}>
      <Icon size={15} /><span className="hidden sm:inline">{label}</span>
    </button>
  );

  const activeChips: { label: string; clear: () => void }[] = [];
  if (filters.query) activeChips.push({ label: `“${filters.query}”`, clear: () => set({ query: '' }) });
  if (filters.category) activeChips.push({ label: CATEGORY_LABELS[filters.category as CategoryKey]?.[lang] || filters.category, clear: () => set({ category: '' }) });
  if (filters.time) activeChips.push({ label: TIME_LABELS[filters.time as TimeStatusKey]?.[lang] || filters.time, clear: () => set({ time: '' }) });
  if (filters.district) activeChips.push({ label: filters.district, clear: () => set({ district: '' }) });
  if (filters.cost) activeChips.push({ label: COST_LABELS[filters.cost as CostTypeKey]?.[lang] || filters.cost, clear: () => set({ cost: '' }) });

  return (
    <div className="sticky top-[72px] z-30 bg-beige/95 backdrop-blur border-b border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          <label className="relative flex-1 min-w-[220px]">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-meta" />
            <input value={filters.query} onChange={(e) => set({ query: e.target.value })} placeholder={t(lang, 'searchPlaceholder')}
              className="w-full rounded-full border border-line bg-white pl-11 pr-10 py-3 text-[14px] outline-none focus:border-accent focus:ring-2 focus:ring-accentLight/30 transition" />
            {filters.query && <button onClick={() => set({ query: '' })} className="absolute right-3 top-1/2 -translate-y-1/2 text-meta hover:text-primary" aria-label="Xoá tìm kiếm"><X size={16} /></button>}
          </label>

          <div className="flex items-center gap-3 flex-wrap">
            <label className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wide text-primary">
              <ArrowUpDown size={14} /> {t(lang, 'sort')}
              <select value={filters.sort} onChange={(e) => set({ sort: e.target.value as SortKey })}
                className="rounded-full border border-line bg-white px-3 py-2.5 text-[13px] font-semibold normal-case tracking-normal text-ink outline-none focus:border-accent">
                <option value="newest">{t(lang, 'newest')}</option>
                <option value="popular">{t(lang, 'popular')}</option>
                <option value="ending">{t(lang, 'endingSoon')}</option>
              </select>
            </label>
            <div className="flex items-center rounded-full border border-line bg-white overflow-hidden" role="group" aria-label="Mật độ hiển thị / Density">
              {densityBtn('sparse', t(lang, 'sparse'), List)}
              {densityBtn('medium', t(lang, 'medium'), LayoutGrid)}
              {densityBtn('dense', t(lang, 'dense'), Grip)}
            </div>
          </div>
        </div>

        <div className="mt-3.5 grid gap-2.5">
          <ChipRow label={t(lang, 'category')} options={CATEGORIES} value={filters.category} onChange={(v) => set({ category: v })} allLabel={t(lang, 'all')} translate={(v) => CATEGORY_LABELS[v as CategoryKey]?.[lang] || v} />
          <ChipRow label={t(lang, 'time')} options={TIMES} value={filters.time} onChange={(v) => set({ time: v })} allLabel={t(lang, 'all')} translate={(v) => TIME_LABELS[v as TimeStatusKey]?.[lang] || v} />
          <ChipRow label={t(lang, 'district')} options={DISTRICTS} value={filters.district} onChange={(v) => set({ district: v })} allLabel={t(lang, 'all')} />
          <ChipRow label={t(lang, 'cost')} options={COSTS} value={filters.cost} onChange={(v) => set({ cost: v })} allLabel={t(lang, 'all')} translate={(v) => COST_LABELS[v as CostTypeKey]?.[lang] || v} />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-[12.5px] text-meta"><b className="text-primary tabular">{count}</b> {t(lang, 'results')}</span>
          {activeChips.map((c, i) => (
            <button key={i} onClick={c.clear} className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 text-primary border border-primary/25 px-2.5 py-1 text-[11.5px] font-semibold hover:bg-primary hover:text-white transition-colors">
              {c.label} <X size={12} />
            </button>
          ))}
          {activeCount > 0 && (
            <button onClick={() => onChange({ ...defaultFilters, sort: filters.sort, density: filters.density })} className="text-[12px] font-bold underline underline-offset-2 text-accent hover:text-primary">
              {t(lang, 'reset')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
