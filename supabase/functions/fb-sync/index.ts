// Supabase Edge Function: fb-sync
// Supports:
//  1) Primary Meta Graph API sync (Admin JWT required in Authorization header)
//  2) Secured Webhook for n8n / Make (ADMIN_WEBHOOK_SECRET required in x-webhook-secret header)
//
// Required Edge Function secrets (set via `supabase secrets set`):
//   SUPABASE_URL               (auto-provided by Supabase runtime)
//   SUPABASE_SERVICE_ROLE_KEY  (auto-provided by Supabase runtime)
//   FB_PAGE_ID                 e.g. 61582685186613
//   FB_PAGE_ACCESS_TOKEN       Meta Graph API long-lived Page Access Token (NEVER expose client-side)
//   ADMIN_WEBHOOK_SECRET       Shared secret for n8n / Make webhook calls

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-webhook-secret',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

const FB_DEFAULT_PAGE_ID = '61582685186613';
const FB_PAGE_URL = 'https://www.facebook.com/profile.php?id=61582685186613';

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json; charset=utf-8' },
  });
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

interface RawGraphPost {
  id: string;
  message?: string;
  story?: string;
  created_time?: string;
  full_picture?: string;
  permalink_url?: string;
  attachments?: {
    data?: Array<{
      type?: string;
      url?: string;
      media?: { image?: { src?: string }; source?: string };
      subattachments?: { data?: Array<{ media?: { image?: { src?: string }; source?: string }; type?: string }> };
    }>;
  };
}

function normalizePost(p: RawGraphPost) {
  const att = p.attachments?.data?.[0];
  const sub = att?.subattachments?.data?.[0];
  const videoUrl = att?.media?.source || sub?.media?.source || '';
  const image = p.full_picture || att?.media?.image?.src || sub?.media?.image?.src || '';
  const isVideo = !!videoUrl || (att?.type || '').toLowerCase().includes('video');
  const rawCaption = (p.message || p.story || 'Bài viết từ Fanpage Chấm Toạ Độ').trim();
  const created = p.created_time || new Date().toISOString();
  const dateLabel = (() => {
    try { return new Date(created).toLocaleDateString('vi-VN'); } catch { return created; }
  })();

  return {
    id: `fb_${p.id}`,
    facebookPostId: p.id,
    image,
    videoUrl: videoUrl || undefined,
    mediaType: isVideo ? ('video' as const) : ('image' as const),
    caption: { vi: rawCaption, en: rawCaption },
    time: dateLabel,
    likes: 'FB',
    link: p.permalink_url || att?.url || FB_PAGE_URL,
    createdAt: created,
  };
}

async function verifyAdminJwt(supabaseUrl: string, anonOrServiceKey: string, authHeader: string): Promise<boolean> {
  if (!authHeader.toLowerCase().startsWith('bearer ')) return false;
  const r = await fetch(`${supabaseUrl}/auth/v1/user`, {
    headers: { Authorization: authHeader, apikey: anonOrServiceKey },
  });
  return r.ok;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS_HEADERS });
  if (req.method !== 'POST') return json({ ok: false, error: 'Chỉ hỗ trợ phương thức POST.' }, 405);

  const supabaseUrl = (Deno.env.get('SUPABASE_URL') || '').replace(/\/$/, '');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY') || serviceKey;
  if (!supabaseUrl || !serviceKey) {
    return json({ ok: false, error: 'Thiếu cấu hình SUPABASE_URL hoặc SUPABASE_SERVICE_ROLE_KEY trên server.' }, 500);
  }

  const url = new URL(req.url);
  const webhookHeader = req.headers.get('x-webhook-secret') || '';
  const isWebhook = url.searchParams.get('source') === 'webhook' || webhookHeader.length > 0;

  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    body = {};
  }

  let rawPosts: RawGraphPost[] = [];
  let requestedMode: 'publish' | 'draft' = body.mode === 'publish' ? 'publish' : 'draft';

  if (isWebhook) {
    const expected = Deno.env.get('ADMIN_WEBHOOK_SECRET') || '';
    if (!expected) {
      return json({ ok: false, error: 'Chưa cấu hình ADMIN_WEBHOOK_SECRET trong Supabase Edge Function Secrets.' }, 500);
    }
    if (!webhookHeader || !timingSafeEqual(webhookHeader, expected)) {
      return json({ ok: false, error: 'Webhook secret không hợp lệ.' }, 401);
    }
    if (Array.isArray(body.posts)) {
      rawPosts = body.posts as RawGraphPost[];
    } else if (body.id) {
      rawPosts = [body as unknown as RawGraphPost];
    } else {
      return json({ ok: false, error: 'Payload webhook cần chứa `id` hoặc mảng `posts`.' }, 400);
    }
  } else {
    const authHeader = req.headers.get('Authorization') || '';
    const okAdmin = await verifyAdminJwt(supabaseUrl, anonKey, authHeader);
    if (!okAdmin) {
      return json({ ok: false, error: 'Bạn cần đăng nhập tài khoản Admin để đồng bộ Facebook.' }, 401);
    }

    const pageId = Deno.env.get('FB_PAGE_ID') || FB_DEFAULT_PAGE_ID;
    const accessToken = Deno.env.get('FB_PAGE_ACCESS_TOKEN') || '';
    if (!accessToken) {
      return json({
        ok: false,
        error: 'Chưa cấu hình FB_PAGE_ACCESS_TOKEN trên server. Hãy đặt secret FB_PAGE_ACCESS_TOKEN trong Supabase Edge Functions rồi thử lại.',
      }, 400);
    }

    const limit = Math.min(25, Math.max(1, Number(body.limit) || 10));
    const fields = 'id,message,story,created_time,full_picture,permalink_url,attachments{media,subattachments,type,url}';
    const fbEndpoint = `https://graph.facebook.com/v21.0/${encodeURIComponent(pageId)}/posts?fields=${encodeURIComponent(fields)}&limit=${limit}&access_token=${encodeURIComponent(accessToken)}`;

    const fbRes = await fetch(fbEndpoint);
    const fbJson = await fbRes.json().catch(() => ({} as Record<string, unknown>));
    if (!fbRes.ok || (fbJson as { error?: unknown }).error) {
      const fbErr = (fbJson as { error?: { message?: string; code?: number } }).error;
      const msg = fbErr?.code === 190
        ? 'FB_PAGE_ACCESS_TOKEN đã hết hạn hoặc không hợp lệ (Meta error 190). Vui lòng tạo Page Access Token mới và cập nhật secret.'
        : `Lỗi Meta Graph API: ${fbErr?.message || `HTTP ${fbRes.status}`}`;
      return json({ ok: false, error: msg }, 502);
    }
    rawPosts = Array.isArray((fbJson as { data?: RawGraphPost[] }).data) ? (fbJson as { data: RawGraphPost[] }).data : [];
  }

  const dbHeaders = {
    apikey: serviceKey,
    Authorization: `Bearer ${serviceKey}`,
    'Content-Type': 'application/json',
  };

  // Load current site_store row
  const storeRes = await fetch(`${supabaseUrl}/rest/v1/site_store?id=eq.1&select=data`, { headers: dbHeaders });
  const storeRows = storeRes.ok ? await storeRes.json().catch(() => []) : [];
  const storeData = (Array.isArray(storeRows) && storeRows[0]?.data) ? storeRows[0].data : null;
  if (!storeData) {
    return json({ ok: false, error: 'Chưa có dữ liệu site_store (id=1). Hãy đăng nhập Admin và lưu 1 lần để khởi tạo cloud store.' }, 400);
  }

  // Respect server-side stored mode if webhook didn't specify one
  if (isWebhook && body.mode !== 'publish' && body.mode !== 'draft' && storeData.fbSync?.mode) {
    requestedMode = storeData.fbSync.mode === 'publish' ? 'publish' : 'draft';
  }

  // Collect existing facebook_post_id values for strict deduplication
  const existingIds = new Set<string>();
  const existingFanPosts = Array.isArray(storeData.fanPosts) ? storeData.fanPosts : [];
  for (const fp of existingFanPosts) {
    if (fp?.facebookPostId) existingIds.add(String(fp.facebookPostId));
    if (typeof fp?.id === 'string' && fp.id.startsWith('fb_')) existingIds.add(fp.id.slice(3));
  }

  const subRes = await fetch(`${supabaseUrl}/rest/v1/submissions?kind=eq.fb_post&select=id,payload`, { headers: dbHeaders });
  const subRows = subRes.ok ? await subRes.json().catch(() => []) : [];
  if (Array.isArray(subRows)) {
    for (const row of subRows) {
      if (typeof row?.id === 'string' && row.id.startsWith('fb_')) existingIds.add(row.id.slice(3));
      const pid = row?.payload?.facebookPostId;
      if (pid) existingIds.add(String(pid));
    }
  }

  const normalized = rawPosts
    .filter((p) => p && typeof p.id === 'string' && p.id.trim())
    .map(normalizePost);

  const fresh = normalized.filter((p) => !existingIds.has(p.facebookPostId));
  const skipped = normalized.length - fresh.length;
  const nowIso = new Date().toISOString();

  let synced = 0;
  if (fresh.length > 0) {
    if (requestedMode === 'publish') {
      storeData.fanPosts = [...fresh, ...existingFanPosts];
      synced = fresh.length;
    } else {
      const insertRows = fresh.map((p) => ({
        id: p.id,
        kind: 'fb_post',
        status: 'pending',
        payload: p,
      }));
      const insRes = await fetch(`${supabaseUrl}/rest/v1/submissions?on_conflict=id`, {
        method: 'POST',
        headers: { ...dbHeaders, Prefer: 'resolution=ignore-duplicates,return=minimal' },
        body: JSON.stringify(insertRows),
      });
      if (!insRes.ok) {
        return json({ ok: false, error: `Không thể lưu bản nháp vào bảng submissions (HTTP ${insRes.status}).` }, 500);
      }
      synced = fresh.length;
    }
  }

  storeData.fbSync = {
    ...(storeData.fbSync || { autoSync: false, mode: requestedMode }),
    mode: requestedMode,
    lastSyncedAt: nowIso,
    lastStatus: `Đồng bộ thành công: ${synced} bài mới, ${skipped} bài trùng đã bỏ qua.`,
    lastCount: synced,
  };

  const saveRes = await fetch(`${supabaseUrl}/rest/v1/site_store?on_conflict=id`, {
    method: 'POST',
    headers: { ...dbHeaders, Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: JSON.stringify({ id: 1, data: storeData, updated_at: nowIso }),
  });
  if (!saveRes.ok) {
    return json({ ok: false, error: `Không thể cập nhật site_store (HTTP ${saveRes.status}).` }, 500);
  }

  return json({
    ok: true,
    mode: requestedMode,
    synced,
    skipped,
    lastSyncedAt: nowIso,
    storeData,
  });
});
