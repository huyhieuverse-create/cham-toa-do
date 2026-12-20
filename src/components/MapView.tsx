import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import type { Article } from '../types';
import { loc } from '../i18n';
import { coordsFor } from '../data/geo';

const HANOI_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=B%E1%BA%A3o+t%C3%A0ng+v%C3%A0+%C4%91%E1%BB%8Ba+%C4%91i%E1%BB%83m+v%C4%83n+ho%C3%A1+H%C3%A0+N%E1%BB%99i';

function embedQuery(a: Article): string {
  if (a.mapsUrl && /^https?:\/\//i.test(a.mapsUrl)) {
    try {
      const q = new URL(a.mapsUrl).searchParams.get('query');
      if (q && q.trim()) return q.trim();
    } catch {
      /* fall back below */
    }
  }
  if (a.address && a.address.trim()) return a.address.trim();
  const [lat, lng] = coordsFor(a);
  return `${lat},${lng}`;
}

function googleMapsHref(a: Article): string {
  if (a.mapsUrl && /^https?:\/\//i.test(a.mapsUrl)) return a.mapsUrl;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(embedQuery(a))}`;
}

function directionsHref(a: Article): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(embedQuery(a))}`;
}

/** Direct embedded Google Maps view synced with the selected article. */
export default function MapView({
  articles,
  lang,
  selectedId,
  onSelect,
}: {
  articles: Article[];
  lang: 'vi' | 'en';
  selectedId: string | null;
  onSelect: (a: Article) => void;
}) {
  const activeArticle =
    (selectedId ? articles.find((a) => a.id === selectedId) : undefined) || articles[0];

  const embedSrc = activeArticle
    ? `https://maps.google.com/maps?q=${encodeURIComponent(embedQuery(activeArticle))}&hl=${lang}&z=15&output=embed`
    : `https://maps.google.com/maps?q=H%C3%A0+N%E1%BB%99i&hl=${lang}&z=12&output=embed`;

  const openHref = activeArticle ? googleMapsHref(activeArticle) : HANOI_MAPS_URL;
  const dirHref = activeArticle ? directionsHref(activeArticle) : HANOI_MAPS_URL;
  const quickList = articles.slice(0, 8);

  return (
    <div className="rounded-3xl border border-sage/60 bg-white overflow-hidden shadow-card">
      {/* Top bar above iframe so nothing overlaps Google Maps controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-beige/70 px-4 py-3">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primaryAccessible text-white">
            <MapPin size={15} />
          </span>
          <div className="min-w-0">
            <p className="text-[13.5px] font-bold text-primaryDark truncate">
              {activeArticle
                ? loc(lang, activeArticle.title)
                : lang === 'vi'
                  ? 'Bản đồ văn hoá Hà Nội'
                  : 'Hanoi cultural map'}
            </p>
            <p className="text-[11.5px] text-meta truncate">
              {activeArticle
                ? activeArticle.address || activeArticle.district
                : lang === 'vi'
                  ? 'Chọn địa điểm từ danh sách để xem vị trí'
                  : 'Select a place from the list to inspect its location'}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {activeArticle && (
            <a
              href={dirHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-sage/70 bg-white px-3 py-1.5 text-[12px] font-bold text-primaryDark hover:border-primary hover:text-primary transition-colors"
            >
              <Navigation size={13} />
              {lang === 'vi' ? 'Chỉ đường' : 'Directions'}
            </a>
          )}
          <a
            href={openHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-primaryAccessible px-3.5 py-1.5 text-[12px] font-bold text-white hover:bg-primaryDark transition-colors"
          >
            <ExternalLink size={13} />
            {lang === 'vi' ? 'Mở Google Maps' : 'Open Google Maps'}
          </a>
        </div>
      </div>

      {/* Embedded Google Maps iframe */}
      <iframe
        key={embedSrc}
        title={
          activeArticle
            ? `Google Maps: ${loc(lang, activeArticle.title)}`
            : lang === 'vi'
              ? 'Bản đồ Google Maps Hà Nội'
              : 'Hanoi Google Maps'
        }
        src={embedSrc}
        className="h-[380px] lg:h-[520px] w-full border-0 block bg-beige"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />

      {/* Quick place switcher chips */}
      {quickList.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto border-t border-line bg-beige/40 px-3 py-2.5">
          {quickList.map((a) => {
            const isActive = activeArticle?.id === a.id;
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => onSelect(a)}
                className={`shrink-0 rounded-full border px-3 py-1 text-[11.5px] font-semibold transition-colors max-w-[190px] truncate ${
                  isActive
                    ? 'border-primaryAccessible bg-primaryAccessible text-white'
                    : 'border-line bg-white text-primaryDark hover:border-primary'
                }`}
                title={loc(lang, a.title)}
              >
                {loc(lang, a.title)}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
