import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ClipboardPaste,
  ListMusic,
  Music2,
  Pause,
  Play,
  Plus,
  SkipBack,
  SkipForward,
  Trash2,
  Volume2,
  VolumeX,
  X,
  Youtube,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AmbientAudioEngine, BUILT_IN_TRACKS } from '../services/ambientAudio';
import { parseYouTubeInput, type ParsedYouTube } from '../utils/youtube';

interface YTPlayerInstance {
  loadVideoById: (id: string) => void;
  cueVideoById: (id: string) => void;
  loadPlaylist: (opts: { list: string; listType: 'playlist'; index?: number; startSeconds?: number }) => void;
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  nextVideo: () => void;
  previousVideo: () => void;
  setVolume: (vol: number) => void;
  mute: () => void;
  unMute: () => void;
  setLoop: (loop: boolean) => void;
  getVideoData?: () => { title?: string; video_id?: string };
  getPlayerState?: () => number;
  destroy?: () => void;
}

interface YTGlobal {
  Player: new (
    el: HTMLElement,
    opts: {
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: () => void;
        onStateChange?: (e: { data: number }) => void;
        onError?: (e: { data: number }) => void;
      };
    },
  ) => YTPlayerInstance;
  PlayerState?: { ENDED: number; PLAYING: number; PAUSED: number; BUFFERING: number; CUED: number };
}

declare global {
  interface Window {
    YT?: YTGlobal;
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface SavedYtItem {
  id: string;
  kind: 'playlist' | 'video';
  videoId?: string;
  listId?: string;
  url: string;
  label: string;
}

const STORAGE_KEY = 'chamtoado.music.v1';

interface PersistedMusic {
  volume: number;
  builtInId: string;
  queue: SavedYtItem[];
  autoPlay: boolean;
}

function loadPersisted(): PersistedMusic {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw) as Partial<PersistedMusic>;
      return {
        volume: typeof p.volume === 'number' ? Math.max(0, Math.min(100, p.volume)) : 55,
        builtInId: typeof p.builtInId === 'string' && p.builtInId ? p.builtInId : BUILT_IN_TRACKS[0].id,
        queue: Array.isArray(p.queue) ? p.queue.slice(0, 8) : [],
        autoPlay: typeof p.autoPlay === 'boolean' ? p.autoPlay : true,
      };
    }
  } catch {
    /* ignore */
  }
  return { volume: 55, builtInId: BUILT_IN_TRACKS[0].id, queue: [], autoPlay: true };
}

function savePersisted(data: PersistedMusic) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* ignore */
  }
}

let ytApiPromise: Promise<void> | null = null;
function loadYouTubeApi(): Promise<void> {
  if (window.YT?.Player) return Promise.resolve();
  if (ytApiPromise) return ytApiPromise;
  ytApiPromise = new Promise<void>((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };
    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      document.head.appendChild(script);
    }
  });
  return ytApiPromise;
}

export default function MusicPlayer() {
  const { lang, showToast } = useApp();
  const initial = useRef<PersistedMusic>(loadPersisted());

  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'builtin' | 'youtube'>('builtin');
  const [activeSource, setActiveSource] = useState<'none' | 'builtin' | 'youtube'>('none');
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(initial.current.volume);
  const [muted, setMuted] = useState(false);

  const [builtInId, setBuiltInId] = useState(initial.current.builtInId);
  const [autoPlay, setAutoPlay] = useState(initial.current.autoPlay);
  const [queue, setQueue] = useState<SavedYtItem[]>(initial.current.queue);
  const [activeYtIndex, setActiveYtIndex] = useState<number>(-1);
  const [ytActiveKind, setYtActiveKind] = useState<'video' | 'playlist' | null>(null);
  const [ytTitle, setYtTitle] = useState('');
  const [ytUrlInput, setYtUrlInput] = useState('');
  const [ytStatus, setYtStatus] = useState('');
  const [ytLoading, setYtLoading] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const ytHostRef = useRef<HTMLDivElement>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytReadyRef = useRef(false);
  const pendingYtRef = useRef<ParsedYouTube | null>(null);
  const ambientRef = useRef<AmbientAudioEngine | null>(null);

  // Refs to read latest values inside YouTube callbacks
  const queueRef = useRef(queue);
  queueRef.current = queue;
  const activeYtIndexRef = useRef(activeYtIndex);
  activeYtIndexRef.current = activeYtIndex;
  const ytActiveKindRef = useRef(ytActiveKind);
  ytActiveKindRef.current = ytActiveKind;
  const volumeRef = useRef(volume);
  volumeRef.current = volume;
  const mutedRef = useRef(muted);
  mutedRef.current = muted;
  const langRef = useRef(lang);
  langRef.current = lang;
  const builtInIdRef = useRef(builtInId);
  builtInIdRef.current = builtInId;
  const userControlledRef = useRef(false);

  useEffect(() => {
    savePersisted({ volume, builtInId, queue, autoPlay });
  }, [volume, builtInId, queue, autoPlay]);

  useEffect(() => {
    const engine = new AmbientAudioEngine();
    ambientRef.current = engine;
    let cancelled = false;
    let unlockBound = false;

    const cleanupUnlock = () => {
      if (!unlockBound) return;
      unlockBound = false;
      window.removeEventListener('pointerdown', onFirstGesture, true);
      window.removeEventListener('touchstart', onFirstGesture, true);
      window.removeEventListener('keydown', onFirstGesture, true);
    };

    const onFirstGesture = (e: Event) => {
      const target = e.target as Node | null;
      if (target && (panelRef.current?.contains(target) || triggerRef.current?.contains(target))) {
        return;
      }
      cleanupUnlock();
      if (cancelled || userControlledRef.current) return;
      ytPlayerRef.current?.pauseVideo();
      const id = builtInIdRef.current;
      setActiveSource('builtin');
      engine.play(id, mutedRef.current ? 0 : volumeRef.current / 100);
      setIsPlaying(true);
    };

    if (initial.current.autoPlay) {
      void engine.tryAutoPlay(initial.current.builtInId, initial.current.volume / 100).then((started) => {
        if (cancelled || userControlledRef.current) return;
        if (started) {
          setActiveSource('builtin');
          setIsPlaying(true);
        } else {
          unlockBound = true;
          window.addEventListener('pointerdown', onFirstGesture, { capture: true, passive: true });
          window.addEventListener('touchstart', onFirstGesture, { capture: true, passive: true });
          window.addEventListener('keydown', onFirstGesture, { capture: true, passive: true });
        }
      });
    }

    return () => {
      cancelled = true;
      cleanupUnlock();
      engine.dispose();
      ambientRef.current = null;
      ytPlayerRef.current?.destroy?.();
      ytPlayerRef.current = null;
    };
  }, []);

  // Close popover on Escape or outside click (music keeps playing)
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (panelRef.current?.contains(target) || triggerRef.current?.contains(target)) return;
      setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onPointerDown);
    };
  }, [open]);

  const stopAmbient = useCallback(() => {
    ambientRef.current?.stop();
  }, []);

  const playBuiltInTrack = useCallback(
    (id: string) => {
      userControlledRef.current = true;
      ytPlayerRef.current?.pauseVideo();
      setBuiltInId(id);
      setActiveSource('builtin');
      setTab('builtin');
      ambientRef.current?.play(id, mutedRef.current ? 0 : volumeRef.current / 100);
      setIsPlaying(true);
    },
    [],
  );

  const toggleBuiltInPlay = useCallback(() => {
    userControlledRef.current = true;
    if (activeSource === 'builtin' && isPlaying) {
      stopAmbient();
      setIsPlaying(false);
    } else {
      playBuiltInTrack(builtInId);
    }
  }, [activeSource, builtInId, isPlaying, playBuiltInTrack, stopAmbient]);

  const stepBuiltIn = useCallback(
    (dir: 1 | -1) => {
      const idx = BUILT_IN_TRACKS.findIndex((t) => t.id === builtInId);
      const next = (idx + dir + BUILT_IN_TRACKS.length) % BUILT_IN_TRACKS.length;
      playBuiltInTrack(BUILT_IN_TRACKS[next].id);
    },
    [builtInId, playBuiltInTrack],
  );

  const executeYtLoad = useCallback((parsed: ParsedYouTube) => {
    const player = ytPlayerRef.current;
    if (!player || !ytReadyRef.current) {
      pendingYtRef.current = parsed;
      return;
    }
    player.setVolume(mutedRef.current ? 0 : volumeRef.current);
    if (parsed.kind === 'playlist' && parsed.listId) {
      player.setLoop(true);
      player.loadPlaylist({
        list: parsed.listId,
        listType: 'playlist',
        index: 0,
        startSeconds: 0,
      });
      setYtActiveKind('playlist');
      setYtStatus(
        langRef.current === 'vi'
          ? 'Đang phát danh sách phát YouTube (tự động chuyển bài)'
          : 'Playing YouTube playlist (auto-advancing)',
      );
    } else if (parsed.videoId) {
      player.loadVideoById(parsed.videoId);
      setYtActiveKind('video');
      setYtStatus(
        langRef.current === 'vi' ? 'Đang tải bài hát từ YouTube...' : 'Loading YouTube track...',
      );
    }
    setActiveSource('youtube');
    setIsPlaying(true);
  }, []);

  const advanceQueue = useCallback(
    (dir: 1 | -1) => {
      const player = ytPlayerRef.current;
      if (ytActiveKindRef.current === 'playlist' && player && ytReadyRef.current) {
        if (dir === 1) player.nextVideo();
        else player.previousVideo();
        return;
      }
      const list = queueRef.current;
      if (list.length === 0) return;
      const nextIdx =
        activeYtIndexRef.current < 0
          ? 0
          : (activeYtIndexRef.current + dir + list.length) % list.length;
      const item = list[nextIdx];
      setActiveYtIndex(nextIdx);
      setYtTitle(item.label);
      executeYtLoad({
        kind: item.kind,
        videoId: item.videoId,
        listId: item.listId,
        originalUrl: item.url,
      });
    },
    [executeYtLoad],
  );

  const ensureYtPlayer = useCallback(async () => {
    if (ytPlayerRef.current) return;
    setYtLoading(true);
    await loadYouTubeApi();
    if (!ytHostRef.current || ytPlayerRef.current || !window.YT?.Player) {
      setYtLoading(false);
      return;
    }
    ytPlayerRef.current = new window.YT.Player(ytHostRef.current, {
      width: '100%',
      height: '100%',
      playerVars: {
        autoplay: 1,
        controls: 1,
        rel: 0,
        modestbranding: 1,
        playsinline: 1,
      },
      events: {
        onReady: () => {
          ytReadyRef.current = true;
          setYtLoading(false);
          ytPlayerRef.current?.setVolume(mutedRef.current ? 0 : volumeRef.current);
          if (pendingYtRef.current) {
            const p = pendingYtRef.current;
            pendingYtRef.current = null;
            executeYtLoad(p);
          }
        },
        onStateChange: (e) => {
          const st = e.data;
          // 1 = PLAYING, 2 = PAUSED, 0 = ENDED, 5 = CUED
          if (st === 1) {
            setActiveSource('youtube');
            setIsPlaying(true);
            setYtLoading(false);
            const t = ytPlayerRef.current?.getVideoData?.()?.title;
            if (t) {
              setYtTitle(t);
              const idx = activeYtIndexRef.current;
              if (idx >= 0) {
                setQueue((prev) =>
                  prev.map((item, i) => (i === idx && item.label !== t ? { ...item, label: t } : item)),
                );
              }
            }
          } else if (st === 2) {
            setIsPlaying(false);
          } else if (st === 5) {
            const t = ytPlayerRef.current?.getVideoData?.()?.title;
            if (t) setYtTitle(t);
          } else if (st === 0) {
            // ENDED: YouTube handles playlist auto-next automatically when playing a list.
            // For single video, advance our local queue automatically!
            if (ytActiveKindRef.current === 'video') {
              const list = queueRef.current;
              if (list.length > 1) {
                advanceQueue(1);
              } else if (list.length === 1) {
                ytPlayerRef.current?.playVideo();
              } else {
                setIsPlaying(false);
              }
            }
          }
        },
        onError: (e) => {
          setYtLoading(false);
          const msg =
            e.data === 101 || e.data === 150
              ? langRef.current === 'vi'
                ? 'Video này tắt phát nhúng. Đang chuyển sang bài tiếp theo...'
                : 'Embedding disabled for this video. Skipping...'
              : langRef.current === 'vi'
                ? 'Không phát được link YouTube này (đã xoá hoặc riêng tư).'
                : 'Could not play this YouTube link.';
          setYtStatus(msg);
          if (ytActiveKindRef.current === 'playlist') {
            window.setTimeout(() => ytPlayerRef.current?.nextVideo(), 900);
          } else if (queueRef.current.length > 1) {
            window.setTimeout(() => advanceQueue(1), 900);
          }
        },
      },
    });
  }, [advanceQueue, executeYtLoad]);

  const playYouTubeFromParsed = useCallback(
    async (parsed: ParsedYouTube, addToQueue = true) => {
      userControlledRef.current = true;
      stopAmbient();
      setTab('youtube');
      setActiveSource('youtube');
      setYtLoading(true);
      setYtActiveKind(parsed.kind);
      const label =
        parsed.kind === 'playlist'
          ? langRef.current === 'vi'
            ? `Danh sách phát YouTube (${(parsed.listId || '').slice(0, 8)}…)`
            : `YouTube Playlist (${(parsed.listId || '').slice(0, 8)}…)`
          : langRef.current === 'vi'
            ? `Video YouTube (${parsed.videoId})`
            : `YouTube Video (${parsed.videoId})`;
      setYtTitle(label);

      if (addToQueue) {
        const key = parsed.kind === 'playlist' ? `pl:${parsed.listId}` : `vid:${parsed.videoId}`;
        setQueue((prev) => {
          const existingIdx = prev.findIndex((x) => x.id === key);
          if (existingIdx >= 0) {
            setActiveYtIndex(existingIdx);
            return prev;
          }
          const nextItem: SavedYtItem = {
            id: key,
            kind: parsed.kind,
            videoId: parsed.videoId,
            listId: parsed.listId,
            url: parsed.originalUrl,
            label,
          };
          const next = [nextItem, ...prev].slice(0, 8);
          setActiveYtIndex(0);
          return next;
        });
      }

      if (!ytPlayerRef.current) {
        pendingYtRef.current = parsed;
        await ensureYtPlayer();
      } else {
        executeYtLoad(parsed);
      }
    },
    [ensureYtPlayer, executeYtLoad, stopAmbient],
  );

  const handlePlayInput = useCallback(
    (raw: string) => {
      const parsed = parseYouTubeInput(raw);
      if (!parsed) {
        setYtStatus(
          lang === 'vi'
            ? 'Link YouTube chưa hợp lệ. Hãy dán link bài hát hoặc danh sách phát YouTube.'
            : 'Invalid YouTube URL. Paste a song or playlist link.',
        );
        return;
      }
      setYtUrlInput(raw.trim());
      setYtStatus(
        parsed.kind === 'playlist'
          ? lang === 'vi'
            ? 'Đã nhận danh sách phát, tự động chuyển bài!'
            : 'Playlist detected, auto-advancing!'
          : lang === 'vi'
            ? 'Đã nhận bài hát, đang phát...'
            : 'Track detected, playing...',
      );
      void playYouTubeFromParsed(parsed, true);
    },
    [lang, playYouTubeFromParsed],
  );

  const handleAddToQueue = useCallback(() => {
    const parsed = parseYouTubeInput(ytUrlInput);
    if (!parsed) {
      setYtStatus(
        lang === 'vi'
          ? 'Dán link YouTube hợp lệ trước khi thêm vào hàng đợi.'
          : 'Paste a valid YouTube link first.',
      );
      return;
    }
    const key = parsed.kind === 'playlist' ? `pl:${parsed.listId}` : `vid:${parsed.videoId}`;
    const label =
      parsed.kind === 'playlist'
        ? lang === 'vi'
          ? `Danh sách phát (${(parsed.listId || '').slice(0, 8)}…)`
          : `Playlist (${(parsed.listId || '').slice(0, 8)}…)`
        : lang === 'vi'
          ? `Video YouTube (${parsed.videoId})`
          : `YouTube Video (${parsed.videoId})`;
    setQueue((prev) => {
      if (prev.some((x) => x.id === key)) return prev;
      return [...prev, { id: key, kind: parsed.kind, videoId: parsed.videoId, listId: parsed.listId, url: parsed.originalUrl, label }].slice(0, 8);
    });
    setYtUrlInput('');
    showToast(lang === 'vi' ? 'Đã thêm vào hàng đợi nhạc!' : 'Added to music queue!');
  }, [lang, showToast, ytUrlInput]);

  const handlePasteFromClipboard = useCallback(async () => {
    try {
      const txt = await navigator.clipboard.readText();
      if (!txt.trim()) {
        showToast(lang === 'vi' ? 'Bộ nhớ tạm đang trống' : 'Clipboard is empty');
        return;
      }
      handlePlayInput(txt);
    } catch {
      showToast(
        lang === 'vi'
          ? 'Hãy nhấn Ctrl+V (hoặc giữ dán) trực tiếp vào ô nhập link.'
          : 'Press Ctrl+V directly inside the URL box.',
      );
    }
  }, [handlePlayInput, lang, showToast]);

  const toggleYtPlay = useCallback(() => {
    userControlledRef.current = true;
    const p = ytPlayerRef.current;
    if (!p || !ytReadyRef.current) {
      if (queue.length > 0) {
        const item = queue[Math.max(0, activeYtIndex)];
        void playYouTubeFromParsed(
          { kind: item.kind, videoId: item.videoId, listId: item.listId, originalUrl: item.url },
          false,
        );
      }
      return;
    }
    if (activeSource === 'youtube' && isPlaying) {
      p.pauseVideo();
      setIsPlaying(false);
    } else {
      stopAmbient();
      setActiveSource('youtube');
      p.playVideo();
      setIsPlaying(true);
    }
  }, [activeSource, activeYtIndex, isPlaying, playYouTubeFromParsed, queue, stopAmbient]);

  const handleVolumeChange = (next: number) => {
    setVolume(next);
    if (next > 0 && muted) setMuted(false);
    ambientRef.current?.setVolume(next / 100);
    if (ytPlayerRef.current && ytReadyRef.current) {
      ytPlayerRef.current.unMute();
      ytPlayerRef.current.setVolume(next);
    }
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    ambientRef.current?.setVolume(nextMuted ? 0 : volume / 100);
    if (ytPlayerRef.current && ytReadyRef.current) {
      if (nextMuted) ytPlayerRef.current.mute();
      else {
        ytPlayerRef.current.unMute();
        ytPlayerRef.current.setVolume(volume);
      }
    }
  };

  const currentBuiltIn = BUILT_IN_TRACKS.find((t) => t.id === builtInId) || BUILT_IN_TRACKS[0];
  const ytFrameVisible = open && tab === 'youtube';

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={lang === 'vi' ? 'Trình phát nhạc nền' : 'Background music player'}
        className={`relative inline-flex shrink-0 flex-nowrap items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 sm:px-3 py-2 text-[12.5px] font-semibold transition-colors ${
          isPlaying
            ? 'border-primary bg-sage/25 text-[#1B5E20]'
            : 'border-line bg-white text-primaryDark hover:border-primary'
        }`}
      >
        {isPlaying ? (
          <span className="inline-flex h-4 items-end gap-[2px]" aria-hidden="true">
            <span className="w-[2.5px] rounded-full bg-[#1B5E20] ctd-eq-bar" style={{ animationDelay: '0ms' }} />
            <span className="w-[2.5px] rounded-full bg-[#1B5E20] ctd-eq-bar" style={{ animationDelay: '180ms' }} />
            <span className="w-[2.5px] rounded-full bg-[#1B5E20] ctd-eq-bar" style={{ animationDelay: '360ms' }} />
          </span>
        ) : (
          <Music2 size={16} />
        )}
        <span className="hidden 2xl:inline">{lang === 'vi' ? 'Nhạc' : 'Music'}</span>
      </button>

      {/* Kept mounted off-screen when closed so YouTube audio keeps playing seamlessly across pages */}
      <div
        ref={panelRef}
        aria-hidden={!open}
        className={
          open
            ? 'fixed right-3 sm:right-6 top-[78px] z-50 w-[min(360px,calc(100vw-24px))] max-h-[calc(100vh-96px)] overflow-y-auto rounded-3xl border border-line bg-white shadow-lift p-4 space-y-3.5'
            : 'fixed -left-[9999px] top-0 w-[260px] h-[160px] opacity-0 pointer-events-none overflow-hidden'
        }
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-beige2 border border-sage/60 text-primaryAccessible">
              <Music2 size={16} />
            </span>
            <div className="min-w-0">
              <p className="text-[13.5px] font-bold text-primaryDark leading-tight">
                {lang === 'vi' ? 'Góc nghe nhạc' : 'Music corner'}
              </p>
              <p className="text-[11px] text-meta truncate">
                {activeSource === 'youtube'
                  ? ytTitle || 'YouTube'
                  : activeSource === 'builtin' && isPlaying
                    ? lang === 'vi' ? currentBuiltIn.titleVi : currentBuiltIn.titleEn
                    : lang === 'vi' ? 'Nhạc sẵn & YouTube' : 'Ambient & YouTube'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={lang === 'vi' ? 'Thu gọn trình phát nhạc' : 'Close music player'}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-beige text-primaryDark hover:border-primary"
          >
            <X size={15} />
          </button>
        </div>

        {/* Mode switcher */}
        <div className="grid grid-cols-2 gap-1 rounded-full border border-line bg-beige p-1 text-[12px] font-bold">
          <button
            type="button"
            onClick={() => setTab('builtin')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 transition-colors ${
              tab === 'builtin' ? 'bg-primaryAccessible text-white shadow-sm' : 'text-primaryDark hover:text-primary'
            }`}
          >
            <Music2 size={13} /> {lang === 'vi' ? 'Nhạc sẵn' : 'Ambient'}
          </button>
          <button
            type="button"
            onClick={() => setTab('youtube')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 transition-colors ${
              tab === 'youtube' ? 'bg-primaryAccessible text-white shadow-sm' : 'text-primaryDark hover:text-primary'
            }`}
          >
            <Youtube size={14} /> YouTube
          </button>
        </div>

        {/* Built-in ambient panel */}
        {tab === 'builtin' && (
          <div className="space-y-3">
            <div className="space-y-2">
              {BUILT_IN_TRACKS.map((track) => {
                const selected = builtInId === track.id;
                const playingThis = selected && activeSource === 'builtin' && isPlaying;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => (playingThis ? toggleBuiltInPlay() : playBuiltInTrack(track.id))}
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition-colors ${
                      selected
                        ? 'border-primary/50 bg-sage/20 text-primaryDark'
                        : 'border-line bg-beige/40 text-ink hover:border-sage hover:bg-beige'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-bold truncate">
                        {lang === 'vi' ? track.titleVi : track.titleEn}
                      </p>
                      <p className="text-[11.5px] text-meta truncate">
                        {lang === 'vi' ? track.moodVi : track.moodEn}
                      </p>
                    </div>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white border border-sage/60 text-primaryAccessible">
                      {playingThis ? <Pause size={14} /> : <Play size={14} className="ml-0.5" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => stepBuiltIn(-1)}
                aria-label={lang === 'vi' ? 'Bài trước' : 'Previous track'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-beige text-primaryDark hover:border-primary"
              >
                <SkipBack size={15} />
              </button>
              <button
                type="button"
                onClick={toggleBuiltInPlay}
                aria-label={isPlaying && activeSource === 'builtin' ? 'Tạm dừng' : 'Phát'}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primaryAccessible text-white hover:bg-primaryDark transition-colors shadow-card"
              >
                {activeSource === 'builtin' && isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
              </button>
              <button
                type="button"
                onClick={() => stepBuiltIn(1)}
                aria-label={lang === 'vi' ? 'Bài tiếp theo' : 'Next track'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-beige text-primaryDark hover:border-primary"
              >
                <SkipForward size={15} />
              </button>
            </div>
          </div>
        )}

        {/* Persistent YouTube host container (hidden off-flow on builtin tab so audio never cuts off) */}
        <div
          className={
            ytFrameVisible
              ? 'space-y-3'
              : activeSource === 'youtube'
                ? 'fixed -left-[9999px] top-0 w-[240px] h-[135px] opacity-0 pointer-events-none'
                : 'hidden'
          }
        >
          {/* Paste / URL form */}
          {ytFrameVisible && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handlePlayInput(ytUrlInput);
              }}
              className="space-y-2"
            >
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={ytUrlInput}
                  onChange={(e) => setYtUrlInput(e.target.value)}
                  onPaste={(e) => {
                    const pasted = e.clipboardData.getData('text');
                    if (parseYouTubeInput(pasted)) {
                      e.preventDefault();
                      handlePlayInput(pasted);
                    }
                  }}
                  placeholder={
                    lang === 'vi'
                      ? 'Dán link bài hát / playlist YouTube...'
                      : 'Paste YouTube track or playlist URL...'
                  }
                  className="min-w-0 flex-1 rounded-xl border border-line bg-beige/60 px-3 py-2 text-[12.5px] text-ink outline-none focus:border-primary focus:bg-white"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-xl bg-primaryAccessible px-3 py-2 text-[12px] font-bold text-white hover:bg-primaryDark transition-colors"
                >
                  {lang === 'vi' ? 'Phát' : 'Play'}
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePasteFromClipboard}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-sage/70 bg-beige2 px-3 py-1.5 text-[11.5px] font-bold text-primaryDark hover:border-primary transition-colors"
                >
                  <ClipboardPaste size={13} />
                  {lang === 'vi' ? 'Dán & Phát ngay' : 'Paste & Play'}
                </button>
                <button
                  type="button"
                  onClick={handleAddToQueue}
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-line bg-white px-3 py-1.5 text-[11.5px] font-bold text-primaryDark hover:border-primary transition-colors"
                  title={lang === 'vi' ? 'Thêm link vào hàng đợi tự chuyển bài' : 'Add to auto-advance queue'}
                >
                  <Plus size={13} />
                  {lang === 'vi' ? 'Hàng đợi' : 'Queue'}
                </button>
              </div>
            </form>
          )}

          {/* Video iframe mount */}
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-line bg-primaryDark/90">
            <div ref={ytHostRef} className="h-full w-full" />
            {ytFrameVisible && !ytPlayerRef.current && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-4 text-center text-beige">
                <Youtube size={28} className="text-sage" />
                <p className="text-[12px] font-semibold">
                  {lang === 'vi'
                    ? 'Dán link bài hát hoặc danh sách phát YouTube để phát ngay'
                    : 'Paste a YouTube song or playlist URL to start playing'}
                </p>
              </div>
            )}
            {ytFrameVisible && ytLoading && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-primaryDark/50 text-[12px] font-semibold text-white">
                {lang === 'vi' ? 'Đang tải YouTube...' : 'Loading YouTube...'}
              </div>
            )}
          </div>

          {ytFrameVisible && (
            <>
              {ytStatus && <p className="text-[11.5px] text-meta leading-snug">{ytStatus}</p>}

              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => advanceQueue(-1)}
                  aria-label={lang === 'vi' ? 'Bài trước' : 'Previous'}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-beige text-primaryDark hover:border-primary"
                >
                  <SkipBack size={15} />
                </button>
                <button
                  type="button"
                  onClick={toggleYtPlay}
                  aria-label={activeSource === 'youtube' && isPlaying ? 'Tạm dừng' : 'Phát'}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primaryAccessible text-white hover:bg-primaryDark transition-colors shadow-card"
                >
                  {activeSource === 'youtube' && isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => advanceQueue(1)}
                  aria-label={lang === 'vi' ? 'Bài tiếp theo' : 'Next'}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-beige text-primaryDark hover:border-primary"
                >
                  <SkipForward size={15} />
                </button>
              </div>

              {queue.length > 0 && (
                <div className="border-t border-line pt-2.5">
                  <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-meta">
                    <ListMusic size={12} /> {lang === 'vi' ? 'Hàng đợi / Gần đây' : 'Queue / Recent'} ({queue.length})
                  </p>
                  <ul className="space-y-1 max-h-32 overflow-y-auto">
                    {queue.map((item, idx) => {
                      const active = activeSource === 'youtube' && activeYtIndex === idx;
                      return (
                        <li
                          key={item.id}
                          className={`flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-[12px] ${
                            active
                              ? 'border-primary/40 bg-sage/20 font-bold text-primaryDark'
                              : 'border-line bg-beige/40 text-ink'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setActiveYtIndex(idx);
                              void playYouTubeFromParsed(
                                { kind: item.kind, videoId: item.videoId, listId: item.listId, originalUrl: item.url },
                                false,
                              );
                            }}
                            className="min-w-0 flex-1 text-left truncate hover:text-primary"
                            title={item.label}
                          >
                            {item.kind === 'playlist' ? '☰ ' : '♪ '}
                            {item.label}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setQueue((prev) => prev.filter((x) => x.id !== item.id));
                              if (activeYtIndex === idx) setActiveYtIndex(-1);
                            }}
                            aria-label={lang === 'vi' ? 'Xoá khỏi hàng đợi' : 'Remove'}
                            className="shrink-0 p-0.5 text-meta hover:text-red-600"
                          >
                            <Trash2 size={12} />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>

        {/* Shared volume bar */}
        <div className="flex items-center gap-2.5 border-t border-line pt-3">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? (lang === 'vi' ? 'Bật tiếng' : 'Unmute') : lang === 'vi' ? 'Tắt tiếng' : 'Mute'}
            className="shrink-0 text-primaryDark hover:text-primary"
          >
            {muted || volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <input
            type="range"
            min={0}
            max={100}
            value={muted ? 0 : volume}
            onChange={(e) => handleVolumeChange(Number(e.target.value))}
            aria-label={lang === 'vi' ? 'Âm lượng' : 'Volume'}
            className="w-full cursor-pointer accent-[#1F6B12]"
          />
          <span className="w-8 shrink-0 text-right text-[11px] font-bold text-meta tabular">
            {muted ? 0 : volume}%
          </span>
        </div>

        {/* Auto-play on visit toggle */}
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <span className="text-[12px] font-semibold text-primaryDark">
            {lang === 'vi' ? 'Tự phát khi vào trang' : 'Auto-play on visit'}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={autoPlay}
            onClick={() => {
              const next = !autoPlay;
              setAutoPlay(next);
              if (!next) userControlledRef.current = true;
            }}
            className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
              autoPlay ? 'bg-primaryAccessible' : 'bg-line'
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
                autoPlay ? 'translate-x-[18px]' : 'translate-x-[3px]'
              }`}
            />
          </button>
        </div>
      </div>
    </>
  );
}
