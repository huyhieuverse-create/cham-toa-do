import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, Check, Crop, Maximize2, RectangleHorizontal, RectangleVertical, RotateCcw, Square, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { ImageOrientation } from '../types';
import { resolveAssetUrl } from './Logo';

export type CropPreset =
  | 'original'
  | 'portrait-3-4'
  | 'portrait-4-5'
  | 'landscape-16-9'
  | 'landscape-4-3'
  | 'square-1-1'
  | 'free';

export interface CropResult {
  file: File;
  dataUrl: string;
  orientation: Exclude<ImageOrientation, 'auto'>;
  width: number;
  height: number;
}

export interface ImageCropModalProps {
  source: File | string | null;
  fileName?: string;
  initialPreset?: CropPreset;
  queueInfo?: { current: number; total: number };
  onSkipAll?: () => void;
  onCancel: () => void;
  onConfirm: (result: CropResult) => void;
}

interface CropBox {
  x: number; // 0..1
  y: number; // 0..1
  w: number; // 0..1
  h: number; // 0..1
}

type DragMode = 'move' | 'nw' | 'ne' | 'sw' | 'se' | 'n' | 's' | 'e' | 'w';

const PRESET_RATIOS: Record<CropPreset, number | null> = {
  original: null,
  'portrait-3-4': 3 / 4,
  'portrait-4-5': 4 / 5,
  'landscape-16-9': 16 / 9,
  'landscape-4-3': 4 / 3,
  'square-1-1': 1,
  free: null,
};

const MIN_SIZE = 0.08;

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

export function detectOrientation(width: number, height: number): Exclude<ImageOrientation, 'auto'> {
  if (height > width * 1.05) return 'portrait';
  if (width > height * 1.05) return 'landscape';
  return 'square';
}

function buildPresetBox(preset: CropPreset, natW: number, natH: number): CropBox {
  if (natW <= 0 || natH <= 0) return { x: 0, y: 0, w: 1, h: 1 };
  const ratio = PRESET_RATIOS[preset];
  if (ratio === null) {
    if (preset === 'free') {
      return { x: 0.05, y: 0.05, w: 0.9, h: 0.9 };
    }
    return { x: 0, y: 0, w: 1, h: 1 };
  }
  const normRatio = ratio * (natH / natW);
  let w = 1;
  let h = 1;
  if (normRatio >= 1) {
    w = 1;
    h = 1 / normRatio;
  } else {
    h = 1;
    w = normRatio;
  }
  return {
    x: (1 - w) / 2,
    y: (1 - h) / 2,
    w,
    h,
  };
}

function orientationLabel(o: Exclude<ImageOrientation, 'auto'>, lang: 'vi' | 'en'): string {
  if (o === 'portrait') return lang === 'vi' ? 'Khổ dọc' : 'Portrait';
  if (o === 'landscape') return lang === 'vi' ? 'Khổ ngang' : 'Landscape';
  return lang === 'vi' ? 'Khổ vuông' : 'Square';
}

export default function ImageCropModal({
  source,
  fileName,
  initialPreset = 'original',
  queueInfo,
  onSkipAll,
  onCancel,
  onConfirm,
}: ImageCropModalProps) {
  const { lang } = useApp();
  const stageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const [imgUrl, setImgUrl] = useState('');
  const [isRemote, setIsRemote] = useState(false);
  const [natDims, setNatDims] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const [preset, setPreset] = useState<CropPreset>(initialPreset);
  const [crop, setCrop] = useState<CropBox>({ x: 0, y: 0, w: 1, h: 1 });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const dragRef = useRef<{
    mode: DragMode;
    startX: number;
    startY: number;
    startBox: CropBox;
    rectW: number;
    rectH: number;
  } | null>(null);

  useEffect(() => {
    if (!source) {
      setImgUrl('');
      setNatDims({ w: 0, h: 0 });
      setError('');
      return;
    }
    setError('');
    setPreset(initialPreset);
    setCrop({ x: 0, y: 0, w: 1, h: 1 });
    if (typeof source === 'string') {
      const resolved = resolveAssetUrl(source);
      setIsRemote(/^https?:\/\//i.test(resolved));
      setImgUrl(resolved);
      return;
    }
    const objUrl = URL.createObjectURL(source);
    setIsRemote(false);
    setImgUrl(objUrl);
    return () => URL.revokeObjectURL(objUrl);
  }, [source, initialPreset]);

  useEffect(() => {
    if (!source) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [source, onCancel]);

  const applyPreset = useCallback(
    (next: CropPreset) => {
      setPreset(next);
      setError('');
      setCrop(buildPresetBox(next, natDims.w, natDims.h));
    },
    [natDims.w, natDims.h],
  );

  const handleImgLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const w = e.currentTarget.naturalWidth;
    const h = e.currentTarget.naturalHeight;
    setNatDims({ w, h });
    setCrop(buildPresetBox(initialPreset, w, h));
  };

  const lockedNormRatio = useMemo(() => {
    const ratio = PRESET_RATIOS[preset];
    if (ratio === null || !natDims.w || !natDims.h) return null;
    return ratio * (natDims.h / natDims.w);
  }, [preset, natDims.w, natDims.h]);

  const beginDrag = (mode: DragMode) => (e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = {
      mode,
      startX: e.clientX,
      startY: e.clientY,
      startBox: { ...crop },
      rectW: rect.width,
      rectH: rect.height,
    };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    e.preventDefault();
    const dx = (e.clientX - d.startX) / d.rectW;
    const dy = (e.clientY - d.startY) / d.rectH;
    const s = d.startBox;

    if (d.mode === 'move') {
      setCrop({
        x: clamp(s.x + dx, 0, 1 - s.w),
        y: clamp(s.y + dy, 0, 1 - s.h),
        w: s.w,
        h: s.h,
      });
      return;
    }

    if (lockedNormRatio !== null) {
      // Corner resize with locked aspect ratio
      const right = s.x + s.w;
      const bottom = s.y + s.h;
      let nextW = s.w;
      let nextH = s.h;
      let nextX = s.x;
      let nextY = s.y;

      const anchorRight = d.mode === 'nw' || d.mode === 'sw';
      const anchorBottom = d.mode === 'nw' || d.mode === 'ne';

      const maxW = anchorRight ? right : 1 - s.x;
      const maxH = anchorBottom ? bottom : 1 - s.y;

      const rawW = anchorRight ? s.w - dx : s.w + dx;
      const rawH = anchorBottom ? s.h - dy : s.h + dy;

      if (Math.abs(dx) >= Math.abs(dy)) {
        nextW = rawW;
        nextH = nextW / lockedNormRatio;
      } else {
        nextH = rawH;
        nextW = nextH * lockedNormRatio;
      }

      if (nextW > maxW) {
        nextW = maxW;
        nextH = nextW / lockedNormRatio;
      }
      if (nextH > maxH) {
        nextH = maxH;
        nextW = nextH * lockedNormRatio;
      }
      const minW = Math.max(MIN_SIZE, MIN_SIZE * lockedNormRatio);
      const minH = minW / lockedNormRatio;
      if (nextW < minW || nextH < minH) {
        nextW = Math.min(maxW, Math.max(minW, maxH * lockedNormRatio));
        nextH = nextW / lockedNormRatio;
      }

      nextX = anchorRight ? right - nextW : s.x;
      nextY = anchorBottom ? bottom - nextH : s.y;
      setCrop({
        x: clamp(nextX, 0, 1 - nextW),
        y: clamp(nextY, 0, 1 - nextH),
        w: nextW,
        h: nextH,
      });
      return;
    }

    // Free / original resize
    let left = s.x;
    let right = s.x + s.w;
    let top = s.y;
    let bottom = s.y + s.h;

    if (d.mode.includes('w')) left = clamp(s.x + dx, 0, right - MIN_SIZE);
    if (d.mode.includes('e')) right = clamp(s.x + s.w + dx, left + MIN_SIZE, 1);
    if (d.mode.includes('n')) top = clamp(s.y + dy, 0, bottom - MIN_SIZE);
    if (d.mode.includes('s')) bottom = clamp(s.y + s.h + dy, top + MIN_SIZE, 1);

    setCrop({
      x: left,
      y: top,
      w: right - left,
      h: bottom - top,
    });
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch { /* ignore */ }
    dragRef.current = null;
  };

  const outDims = useMemo(() => {
    if (!natDims.w || !natDims.h) return { w: 0, h: 0, orient: 'landscape' as const };
    const w = Math.max(1, Math.round(crop.w * natDims.w));
    const h = Math.max(1, Math.round(crop.h * natDims.h));
    return { w, h, orient: detectOrientation(w, h) };
  }, [crop, natDims]);

  const handleConfirm = async () => {
    const img = imgRef.current;
    if (!img || !natDims.w || !natDims.h) return;
    setBusy(true);
    setError('');
    try {
      const sx = Math.round(crop.x * natDims.w);
      const sy = Math.round(crop.y * natDims.h);
      const sw = Math.max(1, Math.round(crop.w * natDims.w));
      const sh = Math.max(1, Math.round(crop.h * natDims.h));

      const maxSide = 1600;
      const scale = Math.min(1, maxSide / Math.max(sw, sh));
      const dw = Math.max(1, Math.round(sw * scale));
      const dh = Math.max(1, Math.round(sh * scale));

      const canvas = document.createElement('canvas');
      canvas.width = dw;
      canvas.height = dh;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error(lang === 'vi' ? 'Không khởi tạo được bộ xử lý ảnh.' : 'Canvas unavailable.');

      const origFile = source instanceof File ? source : null;
      const keepPng = !!origFile && origFile.type === 'image/png' && origFile.size <= 1_200_000;
      const mime = keepPng ? 'image/png' : 'image/jpeg';
      if (!keepPng) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, dw, dh);
      }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, dw, dh);

      const dataUrl = keepPng ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', 0.88);
      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (b) => (b ? resolve(b) : reject(new Error('toBlob failed'))),
          mime,
          keepPng ? undefined : 0.88,
        );
      });

      const baseName = (fileName || origFile?.name || 'image')
        .replace(/\.[^.]+$/, '')
        .replace(/[^a-zA-Z0-9_-]+/g, '-') || 'image';
      const ext = keepPng ? 'png' : 'jpg';
      const outFile = new File([blob], `${baseName}.${ext}`, { type: mime });
      const orientation = detectOrientation(dw, dh);

      onConfirm({
        file: outFile,
        dataUrl,
        orientation,
        width: dw,
        height: dh,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (/tainted|security/i.test(msg) || isRemote) {
        setError(
          lang === 'vi'
            ? 'Ảnh từ liên kết ngoài không cho phép cắt trực tiếp do bảo mật trình duyệt (CORS). Hãy tải file ảnh từ máy lên để cắt, hoặc chọn chế độ Ngang / Dọc / Vuông bên ngoài.'
            : 'This external image blocks direct cropping due to browser CORS policy. Upload the file from your computer to crop, or switch orientation directly.',
        );
      } else {
        setError(lang === 'vi' ? `Không thể cắt ảnh: ${msg}` : `Failed to crop image: ${msg}`);
      }
    } finally {
      setBusy(false);
    }
  };

  if (!source) return null;

  const presets: { key: CropPreset; label: string; Icon: typeof Crop }[] = [
    { key: 'original', label: lang === 'vi' ? 'Ảnh gốc' : 'Original', Icon: Maximize2 },
    { key: 'portrait-3-4', label: lang === 'vi' ? 'Khổ dọc 3:4' : 'Portrait 3:4', Icon: RectangleVertical },
    { key: 'portrait-4-5', label: lang === 'vi' ? 'Khổ dọc 4:5' : 'Portrait 4:5', Icon: RectangleVertical },
    { key: 'landscape-16-9', label: lang === 'vi' ? 'Khổ ngang 16:9' : 'Landscape 16:9', Icon: RectangleHorizontal },
    { key: 'landscape-4-3', label: lang === 'vi' ? 'Khổ ngang 4:3' : 'Landscape 4:3', Icon: RectangleHorizontal },
    { key: 'square-1-1', label: lang === 'vi' ? 'Vuông 1:1' : 'Square 1:1', Icon: Square },
    { key: 'free', label: lang === 'vi' ? 'Tự cắt (Tự do)' : 'Custom crop', Icon: Crop },
  ];

  const isFree = lockedNormRatio === null;
  const cornerCls =
    'absolute h-4 w-4 rounded-full bg-white border-2 border-primary shadow-md touch-none z-20';
  const edgeCls =
    'absolute bg-white/95 border border-primary rounded-full shadow touch-none z-20';

  return createPortal(
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-primaryDark/75 backdrop-blur-sm p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'vi' ? 'Chọn khổ & cắt ảnh' : 'Choose ratio & crop image'}
      onClick={(e) => { if (e.target === e.currentTarget) onCancel(); }}
    >
      <div className="flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-line bg-beige shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-line bg-white px-5 py-3.5">
          <div className="min-w-0">
            <h2 className="font-serif text-[20px] font-bold text-primaryDark flex items-center gap-2">
              <Crop size={18} className="text-primary shrink-0" />
              <span className="truncate">{lang === 'vi' ? 'Chọn khổ & cắt ảnh' : 'Choose ratio & crop'}</span>
              {queueInfo && queueInfo.total > 1 && (
                <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-sans font-bold text-primary tabular">
                  {queueInfo.current}/{queueInfo.total}
                </span>
              )}
            </h2>
            <p className="text-[12px] text-meta truncate">
              {lang === 'vi'
                ? 'Chọn Ảnh gốc để giữ nguyên tỷ lệ dọc/ngang, chọn khổ chuẩn, hoặc kéo khung để tự cắt.'
                : 'Keep Original ratio, pick a preset, or drag the frame to crop freely.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label={lang === 'vi' ? 'Đóng' : 'Close'}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-white text-meta hover:border-primaryDark hover:text-primaryDark transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Presets bar */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-line bg-white/80 px-4 sm:px-5 py-2.5">
          {presets.map(({ key, label, Icon }) => {
            const active = preset === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => applyPreset(key)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                  active
                    ? 'border-primary bg-primary text-white shadow-sm'
                    : 'border-line bg-white text-primaryDark hover:border-accent hover:text-primary'
                }`}
              >
                <Icon size={13} /> {label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => applyPreset(preset)}
            className="ml-auto inline-flex items-center gap-1 rounded-full border border-line bg-beige px-3 py-1.5 text-[12px] font-semibold text-meta hover:text-primaryDark"
            title={lang === 'vi' ? 'Đặt lại khung cắt' : 'Reset crop'}
          >
            <RotateCcw size={13} /> {lang === 'vi' ? 'Đặt lại' : 'Reset'}
          </button>
        </div>

        {/* Crop stage */}
        <div className="flex-1 min-h-0 overflow-auto p-4 sm:p-6 flex flex-col items-center justify-center bg-[#10230D]/90">
          {error ? (
            <div className="mb-3 flex max-w-xl items-start gap-2 rounded-2xl border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3 text-[12.5px] text-[#991B1B]">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          ) : null}

          <div
            ref={stageRef}
            className="relative inline-block max-w-full select-none touch-none shadow-2xl"
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <img
              ref={imgRef}
              src={imgUrl}
              crossOrigin={isRemote ? 'anonymous' : undefined}
              alt=""
              draggable={false}
              onLoad={handleImgLoad}
              onError={() =>
                setError(
                  lang === 'vi'
                    ? 'Không tải được ảnh để cắt. Kiểm tra lại file hoặc đường dẫn URL.'
                    : 'Could not load image for cropping.',
                )
              }
              className="block max-h-[54vh] max-w-full w-auto h-auto pointer-events-none rounded-sm"
            />

            {natDims.w > 0 && (
              <>
                {/* 4 dim overlays outside crop box */}
                <div className="pointer-events-none absolute left-0 right-0 top-0 bg-black/55" style={{ height: `${crop.y * 100}%` }} />
                <div className="pointer-events-none absolute left-0 right-0 bottom-0 bg-black/55" style={{ height: `${(1 - crop.y - crop.h) * 100}%` }} />
                <div className="pointer-events-none absolute left-0 bg-black/55" style={{ top: `${crop.y * 100}%`, height: `${crop.h * 100}%`, width: `${crop.x * 100}%` }} />
                <div className="pointer-events-none absolute right-0 bg-black/55" style={{ top: `${crop.y * 100}%`, height: `${crop.h * 100}%`, width: `${(1 - crop.x - crop.w) * 100}%` }} />

                {/* Interactive crop frame */}
                <div
                  onPointerDown={beginDrag('move')}
                  className="absolute cursor-move border-2 border-white shadow-[0_0_0_1px_rgba(0,0,0,0.35)] touch-none z-10"
                  style={{
                    left: `${crop.x * 100}%`,
                    top: `${crop.y * 100}%`,
                    width: `${crop.w * 100}%`,
                    height: `${crop.h * 100}%`,
                  }}
                >
                  {/* Rule-of-thirds grid */}
                  <div className="pointer-events-none absolute inset-0">
                    <div className="absolute left-1/3 top-0 bottom-0 w-px bg-white/45" />
                    <div className="absolute left-2/3 top-0 bottom-0 w-px bg-white/45" />
                    <div className="absolute top-1/3 left-0 right-0 h-px bg-white/45" />
                    <div className="absolute top-2/3 left-0 right-0 h-px bg-white/45" />
                  </div>

                  {/* Corner handles */}
                  <button type="button" aria-label="nw" onPointerDown={beginDrag('nw')} className={`${cornerCls} -left-2 -top-2 cursor-nwse-resize`} />
                  <button type="button" aria-label="ne" onPointerDown={beginDrag('ne')} className={`${cornerCls} -right-2 -top-2 cursor-nesw-resize`} />
                  <button type="button" aria-label="sw" onPointerDown={beginDrag('sw')} className={`${cornerCls} -left-2 -bottom-2 cursor-nesw-resize`} />
                  <button type="button" aria-label="se" onPointerDown={beginDrag('se')} className={`${cornerCls} -right-2 -bottom-2 cursor-nwse-resize`} />

                  {/* Edge midpoint handles in free/original modes */}
                  {isFree && (
                    <>
                      <button type="button" aria-label="n" onPointerDown={beginDrag('n')} className={`${edgeCls} left-1/2 -top-1.5 -translate-x-1/2 h-2.5 w-8 cursor-ns-resize`} />
                      <button type="button" aria-label="s" onPointerDown={beginDrag('s')} className={`${edgeCls} left-1/2 -bottom-1.5 -translate-x-1/2 h-2.5 w-8 cursor-ns-resize`} />
                      <button type="button" aria-label="w" onPointerDown={beginDrag('w')} className={`${edgeCls} top-1/2 -left-1.5 -translate-y-1/2 w-2.5 h-8 cursor-ew-resize`} />
                      <button type="button" aria-label="e" onPointerDown={beginDrag('e')} className={`${edgeCls} top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-8 cursor-ew-resize`} />
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-white px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-meta">
            {natDims.w > 0 && (
              <>
                <span className="inline-flex items-center gap-1 rounded-full bg-sage/30 px-2.5 py-1 font-bold text-primaryDark">
                  {orientationLabel(outDims.orient, lang)}
                </span>
                <span className="tabular font-medium">
                  {outDims.w} × {outDims.h} px
                </span>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onSkipAll && queueInfo && queueInfo.total > 1 && (
              <button
                type="button"
                onClick={onSkipAll}
                disabled={busy}
                className="rounded-full border border-line bg-beige px-4 py-2 text-[12.5px] font-semibold text-primaryDark hover:border-primary disabled:opacity-50"
              >
                {lang === 'vi' ? 'Giữ gốc tất cả ảnh còn lại' : 'Keep original for rest'}
              </button>
            )}
            <button
              type="button"
              onClick={onCancel}
              disabled={busy}
              className="rounded-full border border-line bg-white px-4 py-2 text-[12.5px] font-semibold text-meta hover:border-primaryDark hover:text-primaryDark disabled:opacity-50"
            >
              {lang === 'vi' ? 'Huỷ' : 'Cancel'}
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={busy || !natDims.w}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-[13px] font-semibold text-white hover:bg-primaryDark transition-colors disabled:opacity-50"
            >
              <Check size={15} />
              {busy ? (lang === 'vi' ? 'Đang xử lý…' : 'Processing…') : (lang === 'vi' ? 'Áp dụng' : 'Apply')}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
