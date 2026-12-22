import React, { useEffect, useRef, useState } from 'react';

/** Resolves relative public asset paths (e.g. "assets/articles/x.jpg") safely under any Vite BASE_URL. */
export function resolveAssetUrl(src: string): string {
  if (!src) return '';
  if (/^(https?:|data:|blob:)/i.test(src)) return src;
  const base = import.meta.env.BASE_URL || '/';
  if (src.startsWith(base)) return src;
  return `${base}${src.replace(/^\/+/, '')}`;
}

/** CHẤM TOẠ ĐỘ coordinate mark — isolated component, easy to swap later. */
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Chấm Toạ Độ logo" className="shrink-0">
      <rect width="64" height="64" rx="14" fill="#F5F8EC" stroke="#92CF83" strokeOpacity="0.45" />
      <circle cx="32" cy="32" r="17" fill="none" stroke="#1F6B12" strokeWidth="3" />
      <circle cx="32" cy="32" r="5.5" fill="#1F6B12" />
      <path d="M32 7v7M32 50v7M7 32h7M50 32h7" stroke="#1F6B12" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M41 14c4 5 4 12 0 18" fill="none" stroke="#92CF83" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/** Brand lockup (stacked “CHẤM / TOẠ ĐỘ”): colour on light backgrounds, white on dark. Falls back to the SVG mark + text if the PNG fails to load. */
export function Wordmark({ lang = 'vi', light = false, large = false }: { lang?: string; light?: boolean; large?: boolean }) {
  const [err, setErr] = useState(false);
  const src = `${import.meta.env.BASE_URL}assets/brand/${light ? 'logo-trang-ctd.png' : 'logo-mau-ctd.png'}`;
  if (err) {
    return (
      <span className="flex items-center gap-3">
        <LogoMark />
        <span className="leading-none">
          <span className={`block font-serif text-[19px] sm:text-[21px] font-bold tracking-[0.08em] ${light ? 'text-beige' : 'text-primary'}`}>
            {lang === 'vi' ? 'CHẤM TOẠ ĐỘ' : 'CHAM TOA DO'}
          </span>
        </span>
      </span>
    );
  }
  return (
    <span className="flex items-center">
      <img src={src} alt={lang === 'vi' ? 'CHẤM TOẠ ĐỘ' : 'CHAM TOA DO'} onError={() => setErr(true)}
        style={light ? undefined : { filter: 'saturate(1.3) contrast(1.12) drop-shadow(0 1px 2px rgba(13,81,7,0.35))' }}
        className={`${large ? 'h-[64px] w-[100px]' : 'h-[54px] w-[84px]'} object-contain shrink-0`} />
    </span>
  );
}

/** Image with graceful editorial fallback if the remote URL fails. */
export function SafeImage({
  src,
  alt = '',
  className = '',
  ratioClass = '',
  loading = 'lazy',
  onNaturalLoad,
}: {
  src: string;
  alt?: string;
  className?: string;
  ratioClass?: string;
  loading?: 'lazy' | 'eager';
  onNaturalLoad?: (dims: { width: number; height: number }) => void;
}) {
  const resolved = resolveAssetUrl(src);
  const imgRef = useRef<HTMLImageElement>(null);
  const [err, setErr] = useState(false);
  const [retry, setRetry] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const isInline = /^(data:|blob:)/i.test(resolved);

  useEffect(() => {
    setErr(false);
    setRetry(0);
    setLoaded(false);
  }, [resolved]);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
      onNaturalLoad?.({ width: el.naturalWidth, height: el.naturalHeight });
    }
  }, [resolved, retry, onNaturalLoad]);

  const imgSrc =
    retry === 1 && resolved && !isInline
      ? `${resolved}${resolved.includes('?') ? '&' : '?'}r=1`
      : resolved;

  if (err || !resolved) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-primary via-accent to-accentLight ${ratioClass} ${className}`} aria-label={alt}>
        <svg width="56" height="56" viewBox="0 0 64 64" opacity="0.85"><circle cx="32" cy="32" r="17" fill="none" stroke="#F5F8EC" strokeWidth="3" /><circle cx="32" cy="32" r="5.5" fill="#F5F8EC" /></svg>
      </div>
    );
  }
  return (
    <div className={`bg-beige2 ${ratioClass} overflow-hidden`}>
      <img
        key={`${resolved}-${retry}`}
        ref={imgRef}
        src={imgSrc}
        alt={alt}
        loading={loading}
        onError={() => {
          if (retry === 0 && !isInline) setRetry(1);
          else setErr(true);
        }}
        onLoad={(e) => {
          setLoaded(true);
          onNaturalLoad?.({ width: e.currentTarget.naturalWidth, height: e.currentTarget.naturalHeight });
        }}
        className={`${className} ${loaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}
      />
    </div>
  );
}

export default SafeImage;
