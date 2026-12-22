/**
 * Supabase REST adapter (no SDK dependency — plain PostgREST/Auth REST calls).
 *
 * Activated only when both env vars are present at build time:
 *   VITE_SUPABASE_URL        e.g. https://abcdxyz.supabase.co
 *   VITE_SUPABASE_ANON_KEY   the project's anon/public key (safe to expose; RLS protects writes)
 * Without them the app runs in localStorage mode, exactly as before.
 *
 * Tables (see supabase/schema.sql):
 *   site_store   (id=1, data jsonb, updated_at)   — whole StoreData blob; public read, authed write
 *   submissions  (id text, kind, status, payload jsonb, created_at) — public insert, authed read/update
 */

export interface SupaConfig { url: string; anonKey: string; }

export function supaConfig(): SupaConfig | null {
  const url = (import.meta.env.VITE_SUPABASE_URL || '').replace(/\/$/, '');
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';
  return url && anonKey ? { url, anonKey } : null;
}
export const cloudEnabled = () => !!supaConfig();

const SESSION_KEY = 'ctd.sb.session';
export interface SupaSession { access_token: string; refresh_token?: string; expires_at?: number; user?: { id: string; email?: string }; }

export function getSession(): SupaSession | null {
  try { const raw = localStorage.getItem(SESSION_KEY); return raw ? JSON.parse(raw) as SupaSession : null; } catch { return null; }
}
function saveSession(s: SupaSession | null) {
  try { if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s)); else localStorage.removeItem(SESSION_KEY); } catch { /* ignore */ }
}
function tokenExpired(s: SupaSession): boolean {
  if (!s.expires_at) return false;
  return Date.now() / 1000 > s.expires_at - 30;
}
async function refreshSession(s: SupaSession): Promise<SupaSession | null> {
  const cfg = supaConfig(); if (!cfg || !s.refresh_token) return null;
  try {
    const r = await fetch(`${cfg.url}/auth/v1/token?grant_type=refresh_token`, {
      method: 'POST',
      headers: { apikey: cfg.anonKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: s.refresh_token }),
    });
    if (!r.ok) return null;
    const j = await r.json();
    const next: SupaSession = { access_token: j.access_token, refresh_token: j.refresh_token || s.refresh_token, expires_at: j.expires_at, user: j.user };
    saveSession(next);
    return next;
  } catch { return null; }
}
/** current valid access token (refreshes if needed or forced), or null when signed out */
export async function getAccessToken(forceRefresh = false): Promise<string | null> {
  const s = getSession();
  if (!s?.access_token) return null;
  if (forceRefresh || tokenExpired(s)) {
    const next = await refreshSession(s);
    return next?.access_token ?? (forceRefresh ? null : s.access_token);
  }
  return s.access_token;
}
export async function signIn(email: string, password: string): Promise<{ ok: boolean; error?: string; user?: { id: string; email?: string } }> {
  const cfg = supaConfig();
  if (!cfg) return { ok: false, error: 'Cloud chưa được cấu hình (thiếu VITE_SUPABASE_URL / ANON_KEY).' };
  try {
    const r = await fetch(`${cfg.url}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: { apikey: cfg.anonKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const j = await r.json().catch(() => ({} as any));
    if (!r.ok) return { ok: false, error: j?.error_description || j?.msg || 'Đăng nhập thất bại. Kiểm tra email/mật khẩu.' };
    const s: SupaSession = { access_token: j.access_token, refresh_token: j.refresh_token, expires_at: j.expires_at, user: j.user };
    saveSession(s);
    return { ok: true, user: j.user };
  } catch { return { ok: false, error: 'Không kết nối được tới Supabase.' }; }
}
export function signOut() { saveSession(null); }

function restHeaders(cfg: SupaConfig, token?: string | null) {
  return {
    apikey: cfg.anonKey,
    Authorization: `Bearer ${token || cfg.anonKey}`,
    'Content-Type': 'application/json',
  };
}

export async function fetchStoreRow(): Promise<any | null> {
  const cfg = supaConfig(); if (!cfg) return null;
  const r = await fetch(`${cfg.url}/rest/v1/site_store?id=eq.1&select=data,updated_at`, {
    headers: restHeaders(cfg),
    cache: 'no-store',
  });
  if (!r.ok) return null;
  const rows = await r.json().catch(() => []);
  return Array.isArray(rows) && rows[0]?.data ? rows[0].data : null;
}
export async function pushStoreRow(data: any): Promise<boolean> {
  const cfg = supaConfig(); if (!cfg) return false;
  let token = await getAccessToken();
  if (!token) return false; // writes require an authenticated admin (RLS)
  const payload = JSON.stringify({ id: 1, data, updated_at: new Date().toISOString() });
  const send = (tok: string) => fetch(`${cfg.url}/rest/v1/site_store?on_conflict=id`, {
    method: 'POST',
    headers: { ...restHeaders(cfg, tok), Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: payload,
    cache: 'no-store',
  });
  try {
    let r = await send(token);
    if (r.status === 401) {
      const refreshed = await getAccessToken(true);
      if (refreshed) r = await send(refreshed);
    }
    return r.ok;
  } catch { return false; }
}

export interface CloudSubmissionRow { id: string; kind: string; status: string; payload: any; created_at: string; }

export async function insertSubmission(row: { id: string; kind: string; status: string; payload: any }): Promise<boolean> {
  const cfg = supaConfig(); if (!cfg) return false;
  try {
    const r = await fetch(`${cfg.url}/rest/v1/submissions`, {
      method: 'POST',
      headers: { ...restHeaders(cfg), Prefer: 'return=minimal' },
      body: JSON.stringify(row),
    });
    return r.ok;
  } catch { return false; }
}
export interface FetchSubmissionsOpts {
  kinds?: string[];
  status?: string;
  limit?: number;
}
export async function fetchSubmissions(opts?: FetchSubmissionsOpts): Promise<CloudSubmissionRow[]> {
  const cfg = supaConfig(); if (!cfg) return [];
  const token = await getAccessToken();
  if (!token) return [];
  const params = new URLSearchParams();
  params.set('select', 'id,kind,status,payload,created_at');
  params.set('order', 'created_at.desc');
  params.set('limit', String(opts?.limit ?? 150));
  if (opts?.kinds?.length === 1) params.set('kind', `eq.${opts.kinds[0]}`);
  else if (opts?.kinds && opts.kinds.length > 1) params.set('kind', `in.(${opts.kinds.join(',')})`);
  if (opts?.status) params.set('status', `eq.${opts.status}`);
  const send = (tok: string) => fetch(`${cfg.url}/rest/v1/submissions?${params.toString()}`, {
    headers: restHeaders(cfg, tok),
    cache: 'no-store',
  });
  try {
    let r = await send(token);
    if (r.status === 401) {
      const refreshed = await getAccessToken(true);
      if (refreshed) r = await send(refreshed);
    }
    if (!r.ok) return [];
    const j = await r.json();
    return Array.isArray(j) ? j : [];
  } catch { return []; }
}
export async function updateSubmissionStatus(id: string, status: string): Promise<boolean> {
  const cfg = supaConfig(); if (!cfg) return false;
  const token = await getAccessToken();
  if (!token) return false;
  const send = (tok: string) => fetch(`${cfg.url}/rest/v1/submissions?id=eq.${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { ...restHeaders(cfg, tok), Prefer: 'return=minimal' },
    body: JSON.stringify({ status }),
    cache: 'no-store',
  });
  try {
    let r = await send(token);
    if (r.status === 401) {
      const refreshed = await getAccessToken(true);
      if (refreshed) r = await send(refreshed);
    }
    return r.ok;
  } catch { return false; }
}


/** Real cross-device article views table (public read) + atomic increment RPC. */
export async function fetchArticleViews(): Promise<Record<string, number> | null> {
  const cfg = supaConfig(); if (!cfg) return null;
  try {
    const r = await fetch(`${cfg.url}/rest/v1/article_views?select=slug,view_count`, {
      headers: restHeaders(cfg),
      cache: 'no-store',
    });
    if (!r.ok) return null;
    const rows = await r.json().catch(() => null);
    if (!Array.isArray(rows)) return null;
    const map: Record<string, number> = {};
    for (const row of rows) {
      if (row && typeof row.slug === 'string') {
        map[row.slug] = Math.max(0, Number(row.view_count) || 0);
      }
    }
    return map;
  } catch {
    return null;
  }
}

export async function incrementArticleView(slug: string): Promise<number | null> {
  const cfg = supaConfig(); if (!cfg || !slug) return null;
  try {
    const r = await fetch(`${cfg.url}/rest/v1/rpc/increment_article_view`, {
      method: 'POST',
      headers: restHeaders(cfg),
      body: JSON.stringify({ p_slug: slug }),
      cache: 'no-store',
    });
    if (!r.ok) return null;
    const val = await r.json().catch(() => null);
    const n = Number(val);
    return Number.isFinite(n) && n >= 0 ? n : null;
  } catch {
    return null;
  }
}
