import type { GalleryImage } from '../types';
import { cloudEnabled, getAccessToken, supaConfig } from './supabase';
import { fileToCompressedDataUrl } from './contentStore';

export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const ACCEPTED_VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/quicktime'];
export const ACCEPTED_MEDIA_ATTR = [...ACCEPTED_IMAGE_TYPES, ...ACCEPTED_VIDEO_TYPES].join(',');

export const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB
export const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50 MB

export function isVideoMedia(item: { src?: string; type?: string; mimeType?: string }): boolean {
  if (item.type === 'video') return true;
  if (item.mimeType?.startsWith('video/')) return true;
  if (!item.src) return false;
  if (item.src.startsWith('data:video/')) return true;
  return /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(item.src);
}

export function formatFileSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function validateMediaFile(file: File): { ok: true; kind: 'image' | 'video' } | { ok: false; error: string } {
  const type = (file.type || '').toLowerCase();
  const isImg = ACCEPTED_IMAGE_TYPES.includes(type) || /\.(jpe?g|png|webp)$/i.test(file.name);
  const isVid = ACCEPTED_VIDEO_TYPES.includes(type) || /\.(mp4|webm|mov)$/i.test(file.name);

  if (!isImg && !isVid) {
    return {
      ok: false,
      error: `Định dạng file “${file.name}” không được hỗ trợ. Chỉ chấp nhận ảnh (JPG, PNG, WebP) hoặc video (MP4, WebM, MOV).`,
    };
  }
  if (isVid && file.size > MAX_VIDEO_BYTES) {
    return {
      ok: false,
      error: `Video “${file.name}” (${formatFileSize(file.size)}) vượt quá giới hạn tối đa 50 MB.`,
    };
  }
  if (isImg && file.size > MAX_IMAGE_BYTES) {
    return {
      ok: false,
      error: `Ảnh “${file.name}” (${formatFileSize(file.size)}) vượt quá giới hạn tối đa 10 MB.`,
    };
  }
  return { ok: true, kind: isVid ? 'video' : 'image' };
}

function sanitizeFileName(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'media';
}

export async function uploadMediaFile(file: File, onProgress?: (pct: number) => void): Promise<GalleryImage> {
  const check = validateMediaFile(file);
  if (!check.ok) throw new Error(check.error);

  const cfg = supaConfig();
  const token = cloudEnabled() ? await getAccessToken() : null;

  if (cfg && token) {
    const bucket = import.meta.env.VITE_STORAGE_BUCKET || 'media';
    const path = `${check.kind}s/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${sanitizeFileName(file.name)}`;
    const uploadUrl = `${cfg.url}/storage/v1/object/${encodeURIComponent(bucket)}/${path}`;

    await new Promise<void>((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', uploadUrl, true);
      xhr.setRequestHeader('apikey', cfg.anonKey);
      xhr.setRequestHeader('Authorization', `Bearer ${token}`);
      xhr.setRequestHeader('x-upsert', 'true');
      xhr.setRequestHeader('Content-Type', file.type || (check.kind === 'video' ? 'video/mp4' : 'image/jpeg'));

      xhr.upload.onprogress = (ev) => {
        if (ev.lengthComputable && onProgress) {
          onProgress(Math.round((ev.loaded / ev.total) * 100));
        }
      };
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          onProgress?.(100);
          resolve();
        } else if (xhr.status === 404 || xhr.responseText?.toLowerCase().includes('bucket')) {
          reject(new Error(`Bucket Storage “${bucket}” chưa được tạo trên Supabase. Hãy chạy lại file supabase/schema.sql trong SQL Editor.`));
        } else {
          reject(new Error(`Tải lên thất bại (HTTP ${xhr.status}). Kiểm tra quyền Admin hoặc dung lượng file.`));
        }
      };
      xhr.onerror = () => reject(new Error('Lỗi mạng khi tải file lên Supabase Storage.'));
      xhr.send(file);
    });

    const publicUrl = `${cfg.url}/storage/v1/object/public/${encodeURIComponent(bucket)}/${path}`;
    return {
      src: publicUrl,
      caption: '',
      type: check.kind,
      mimeType: file.type,
      sizeBytes: file.size,
    };
  }

  // Local fallback: images only (never store base64 videos in localStorage)
  if (check.kind === 'video') {
    throw new Error('Không lưu video base64 vào localStorage. Vui lòng đăng nhập Supabase Admin (để tải lên bucket `media`) hoặc dán trực tiếp URL video (.mp4 / .webm).');
  }

  onProgress?.(30);
  const dataUrl = await fileToCompressedDataUrl(file);
  onProgress?.(100);
  return {
    src: dataUrl,
    caption: '',
    type: 'image',
    mimeType: 'image/jpeg',
    sizeBytes: file.size,
  };
}
