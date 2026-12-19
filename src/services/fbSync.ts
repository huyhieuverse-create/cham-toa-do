import { getAccessToken, supaConfig } from './supabase';
import type { FanPost, StoreData } from '../types';

export const FB_PAGE_ID = '61582685186613';
export const FB_PAGE_URL = 'https://www.facebook.com/profile.php?id=61582685186613';

export interface FbSyncResult {
  ok: boolean;
  mode?: 'publish' | 'draft';
  synced?: number;
  skipped?: number;
  lastSyncedAt?: string;
  storeData?: StoreData;
  error?: string;
}

export interface FbDraftRow {
  id: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  post: FanPost;
}

export function getWebhookEndpointUrl(): string | null {
  const cfg = supaConfig();
  if (!cfg) return null;
  return `${cfg.url}/functions/v1/fb-sync?source=webhook`;
}

export async function triggerFacebookSync(mode: 'publish' | 'draft', limit = 10): Promise<FbSyncResult> {
  const cfg = supaConfig();
  if (!cfg) {
    return { ok: false, error: 'Chưa cấu hình Supabase Cloud. Không thể đồng bộ từ client.' };
  }
  const token = await getAccessToken();
  if (!token) {
    return { ok: false, error: 'Bạn cần đăng nhập tài khoản Admin (Supabase Auth) trước khi đồng bộ.' };
  }
  try {
    const res = await fetch(`${cfg.url}/functions/v1/fb-sync`, {
      method: 'POST',
      headers: {
        apikey: cfg.anonKey,
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ mode, limit }),
    });
    const data = await res.json().catch(() => ({} as Record<string, unknown>));
    if (!res.ok || !data?.ok) {
      if (res.status === 404) {
        return {
          ok: false,
          error: 'Edge Function `fb-sync` chưa được deploy lên Supabase. Chạy `supabase functions deploy fb-sync` và đặt secret FB_PAGE_ACCESS_TOKEN.',
        };
      }
      return { ok: false, error: String(data?.error || `Lỗi đồng bộ (HTTP ${res.status}).`) };
    }
    return data as unknown as FbSyncResult;
  } catch {
    return {
      ok: false,
      error: 'Không kết nối được tới Edge Function `fb-sync`. Kiểm tra mạng hoặc đảm bảo function đã được deploy lên Supabase.',
    };
  }
}
