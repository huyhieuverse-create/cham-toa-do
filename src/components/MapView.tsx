import { useEffect, useRef, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import type { Article } from '../types';
import { loc, CATEGORY_LABELS, COST_LABELS, TIME_LABELS, displayDates } from '../i18n';
import { coordsFor } from '../data/geo';

const PIN_COLORS: Record<string, string> = {
  'bao-tang': '#92CF83',
  'trien-lam-workshop': '#C2410C',
  'su-kien-van-hoa': '#1B5E20',
  'khac': '#FFFFFF',
};

const HANOI_MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o+t%C3%A0ng+v%C3%A0+%C4%91%E1%BB%8Ba+%C4%91i%E1%BB%83m+v%C4%83n+ho%C3%A1+H%C3%A0+N%E1%BB%99i';

function escapeHtml(s: string): string {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function googleMapsHref(a: Article): string {
  if (a.mapsUrl && /^https?:\/\//i.test(a.mapsUrl)) return a.mapsUrl;
  const [lat, lng] = coordsFor(a);
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}

function isActiveEvent(a: Article): boolean {
  if (a.category !== 'su-kien-van-hoa' && a.category !== 'trien-lam-workshop') return false;
  if (!a.startDate) return false;
  const today = new Date();
  const iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  return a.startDate <= iso && (a.endDate || a.startDate) >= iso;
}

/** Lightweight Leaflet map view (lazy-loaded, light CARTO tiles). */
export default function MapView({ articles, lang, selectedId, onSelect }: {
  articles: Article[];
  lang: 'vi' | 'en';
  selectedId: string | null;
  onSelect: (a: Article) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const layerRef = useRef<any>(null);
  const markersRef = useRef<Map<string, any>>(new Map());
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const selectRef = useRef(onSelect);
  selectRef.current = onSelect;

  // init once
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const L = (await import('leaflet')).default;
        await import('leaflet/dist/leaflet.css');
        if (cancelled || !containerRef.current || mapRef.current) return;
        const map = L.map(containerRef.current, { scrollWheelZoom: true }).setView([21.0285, 105.835], 12);
        L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
          subdomains: 'abcd',
          maxZoom: 19,
        }).addTo(map);
        layerRef.current = L.layerGroup().addTo(map);
        mapRef.current = map;
        setReady(true);
        window.setTimeout(() => map.invalidateSize(), 250);
      } catch { if (!cancelled) setFailed(true); }
    })();
    return () => {
      cancelled = true;
      if (mapRef.current) { mapRef.current.remove(); mapRef.current = null; }
    };
  }, []);

  // rebuild markers when the filtered list or language changes
  useEffect(() => {
    if (!ready || !mapRef.current || !layerRef.current) return;
    let cancelled = false;
    (async () => {
      const L = (await import('leaflet')).default;
      if (cancelled) return;
      layerRef.current.clearLayers();
      markersRef.current.clear();
      articles.forEach((a) => {
        const [lat, lng] = coordsFor(a);
        const active = isActiveEvent(a);
        const color = PIN_COLORS[a.category] || '#1F6B12';
        const border = a.category === 'khac' ? '#1F6B12' : '#FFFFFF';
        const icon = L.divIcon({
          className: 'ctd-pin-wrap',
          html: `<div class="ctd-pin ${active ? 'ctd-pin-active' : ''}" style="--pin:${color};--pin-border:${border}"><span></span></div>`,
          iconSize: [26, 26],
          iconAnchor: [13, 24],
          popupAnchor: [0, -22],
        });
        const marker = L.marker([lat, lng], { icon }).addTo(layerRef.current);
        const title = escapeHtml(loc(lang, a.title));
        const metaLine = escapeHtml(`${CATEGORY_LABELS[a.category]?.[lang] || ''} · ${a.district} · ${COST_LABELS[a.costType]?.[lang] || ''}`);
        const dateLine = escapeHtml(displayDates(a.dates, lang) || TIME_LABELS[a.timeStatus]?.[lang] || '');
        const detailUrl = `${import.meta.env.BASE_URL}bai-viet/${a.slug}`;
        const mapsHref = escapeHtml(googleMapsHref(a));
        marker.bindPopup(
          `<div style="min-width:200px;max-width:250px;font-family:'Be Vietnam Pro',sans-serif">
             <b style="font-size:13px;color:#0D5107">${title}</b><br/>
             <span style="font-size:11px;color:#4A594A">${metaLine}<br/>${dateLine}</span>
             <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:8px;align-items:center">
               <a href="${detailUrl}" style="color:#1B5E20;font-weight:700;font-size:12px">${lang === 'vi' ? 'Đọc bài chi tiết' : 'Read article'} →</a>
               <a href="${mapsHref}" target="_blank" rel="noopener noreferrer" style="color:#0F766E;font-weight:700;font-size:12px">Google Maps ↗</a>
             </div>
           </div>`,
        );
        marker.on('click', () => selectRef.current(a));
        markersRef.current.set(a.id, marker);
      });
    })();
    return () => { cancelled = true; };
  }, [ready, articles, lang]);

  // highlight + pan when a card in the list is clicked
  useEffect(() => {
    if (!ready || !selectedId) return;
    const marker = markersRef.current.get(selectedId);
    const map = mapRef.current;
    if (marker && map) {
      const ll = marker.getLatLng();
      map.panTo(ll, { animate: true });
      marker.openPopup();
    }
  }, [selectedId, ready]);

  if (failed) {
    return <div className="flex h-[360px] items-center justify-center rounded-3xl border border-line bg-beige px-6 text-center text-[13px] text-meta">{lang === 'vi' ? 'Không tải được bản đồ. Vui lòng xem dạng danh sách.' : 'Map failed to load. Please use the list view.'}</div>;
  }

  const selectedArticle = selectedId ? articles.find((a) => a.id === selectedId) : undefined;
  const activeMapsUrl = selectedArticle ? googleMapsHref(selectedArticle) : HANOI_MAPS_URL;
  const activeMapsLabel = selectedArticle
    ? (lang === 'vi' ? `Mở "${loc(lang, selectedArticle.title)}" trên Google Maps` : `Open "${loc(lang, selectedArticle.title)}" on Google Maps`)
    : (lang === 'vi' ? 'Mở bản đồ trên Google Maps' : 'Open map on Google Maps');

  return (
    <div className="relative">
      <style>{`
        .ctd-pin-wrap { background: transparent; border: none; }
        .ctd-pin { position: relative; width: 22px; height: 22px; margin: 2px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); background: var(--pin); border: 2px solid var(--pin-border); box-shadow: 0 2px 6px rgba(13,81,7,.4); display:flex; align-items:center; justify-content:center; cursor: pointer; }
        .ctd-pin span { width: 7px; height: 7px; border-radius: 999px; background: #fff; box-shadow: inset 0 0 0 1px rgba(13,81,7,.25); }
        .ctd-pin-active::after { content:''; position:absolute; inset:-9px; border-radius:999px; border:2px solid #1B5E20; opacity:.55; animation: ctd-ping 1.6s cubic-bezier(0,0,.2,1) infinite; }
        @keyframes ctd-ping { 0%{transform:scale(.55);opacity:.7} 80%,100%{transform:scale(1.25);opacity:0} }
        .leaflet-popup-content-wrapper { border-radius: 14px; }
      `}</style>
      <div ref={containerRef} className="h-[380px] lg:h-[560px] w-full rounded-3xl border border-sage/60 overflow-hidden shadow-card z-0" role="application" aria-label={lang === 'vi' ? 'Bản đồ địa điểm văn hoá Hà Nội' : 'Hanoi cultural map'} />
      <div className="pointer-events-none absolute left-3 top-3 z-[500] flex flex-wrap gap-1.5 pr-3">
        {(Object.keys(PIN_COLORS) as (keyof typeof PIN_COLORS)[]).map((k) => (
          <span key={k} className="inline-flex items-center gap-1.5 rounded-full bg-white/92 backdrop-blur border border-sage/60 px-2.5 py-1 text-[10.5px] font-bold text-primaryDark shadow-sm">
            <span className="inline-block h-2.5 w-2.5 rounded-full border border-primaryDark/30" style={{ backgroundColor: PIN_COLORS[k] }} />
            {CATEGORY_LABELS[k as keyof typeof CATEGORY_LABELS]?.[lang]}
          </span>
        ))}
      </div>
      <a
        href={activeMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-3 left-3 z-[500] inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur border border-primary/40 px-3.5 py-2 text-[12px] font-bold text-primaryDark shadow-md hover:bg-primaryAccessible hover:text-white hover:border-primaryAccessible transition-colors max-w-[calc(100%-64px)]"
      >
        <ExternalLink size={13} className="shrink-0" />
        <span className="truncate">{activeMapsLabel}</span>
      </a>
    </div>
  );
}
