export interface ParsedYouTube {
  kind: 'playlist' | 'video';
  videoId?: string;
  listId?: string;
  originalUrl: string;
}

const VIDEO_ID_RE = /^[A-Za-z0-9_-]{11}$/;
const PLAYLIST_ID_RE = /^(PL|OLAK5uy_|RD|UU|FL)[A-Za-z0-9_-]{10,}$/;

export function parseYouTubeInput(raw: string): ParsedYouTube | null {
  const trimmed = (raw || '').trim();
  if (!trimmed) return null;

  // Raw video ID
  if (VIDEO_ID_RE.test(trimmed)) {
    return {
      kind: 'video',
      videoId: trimmed,
      originalUrl: `https://www.youtube.com/watch?v=${trimmed}`,
    };
  }

  // Raw playlist ID
  if (PLAYLIST_ID_RE.test(trimmed)) {
    return {
      kind: 'playlist',
      listId: trimmed,
      originalUrl: `https://www.youtube.com/playlist?list=${trimmed}`,
    };
  }

  let normalized = trimmed;
  if (!/^https?:\/\//i.test(normalized)) {
    normalized = `https://${normalized}`;
  }

  let url: URL;
  try {
    url = new URL(normalized);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^www\./i, '').replace(/^m\./i, '').toLowerCase();
  const isYtHost =
    host === 'youtube.com' ||
    host === 'music.youtube.com' ||
    host === 'youtube-nocookie.com' ||
    host === 'youtu.be';

  if (!isYtHost) return null;

  const listParam = url.searchParams.get('list')?.trim() || '';
  const validList =
    listParam && !/^(WL|LL)$/i.test(listParam) ? listParam : undefined;

  let videoId: string | undefined;

  if (host === 'youtu.be') {
    const seg = url.pathname.split('/').filter(Boolean)[0] || '';
    if (VIDEO_ID_RE.test(seg)) videoId = seg;
  } else {
    const path = url.pathname;
    const vParam = url.searchParams.get('v')?.trim() || '';
    if (VIDEO_ID_RE.test(vParam)) {
      videoId = vParam;
    } else {
      const m = path.match(/^\/(?:shorts|embed|live|v)\/([A-Za-z0-9_-]{11})(?:\/|$)/);
      if (m) videoId = m[1];
    }
  }

  if (validList) {
    return {
      kind: 'playlist',
      videoId,
      listId: validList,
      originalUrl: trimmed,
    };
  }

  if (videoId) {
    return {
      kind: 'video',
      videoId,
      originalUrl: trimmed,
    };
  }

  return null;
}
