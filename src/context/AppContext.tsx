import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { Lang, GalleryImage } from '../types';
import { getBookmarks, setBookmarks, getStore, subscribe, initCloud, syncFromLocalStorage } from '../services/contentStore';
import { cloudEnabled, getSession, signIn as supaSignIn, signOut as supaSignOut } from '../services/supabase';
import type { StoreData } from '../types';

interface LightboxState { images: GalleryImage[]; index: number; title?: string; }
interface Ctx {
  lang: Lang; setLang: (l: Lang) => void;
  bookmarks: string[]; toggleBookmark: (id: string) => void; isBookmarked: (id: string) => boolean;
  clearBookmarks: () => void;
  toast: string | null; showToast: (m: string) => void;
  lightbox: LightboxState | null; openLightbox: (images: GalleryImage[], index?: number, title?: string) => void; closeLightbox: () => void; setLbIndex: (i: number) => void;
  savedOpen: boolean; setSavedOpen: (v: boolean) => void;
  eventOpen: boolean; setEventOpen: (v: boolean) => void;
  store: StoreData; storeTick: number;
  cloud: boolean;
  supaUser: { id: string; email?: string } | null;
  supaLogin: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  supaLogout: () => void;
}
const C = createContext<Ctx | null>(null);
export const useApp = () => { const v = useContext(C); if (!v) throw new Error('useApp outside provider'); return v; };

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => (localStorage.getItem('chamtoado.lang') as Lang) || 'vi');
  const [bookmarks, setBm] = useState<string[]>(() => getBookmarks());
  const [toast, setToast] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [savedOpenRaw, setSavedOpenRaw] = useState(false);
  const [eventOpenRaw, setEventOpenRaw] = useState(false);
  // drawers/modals are mutually exclusive — opening one closes the other
  const setSavedOpen = useCallback((v: boolean) => { setSavedOpenRaw(v); if (v) setEventOpenRaw(false); }, []);
  const setEventOpen = useCallback((v: boolean) => { setEventOpenRaw(v); if (v) setSavedOpenRaw(false); }, []);
  const savedOpen = savedOpenRaw;
  const eventOpen = eventOpenRaw;
  const [, setStore] = useState<StoreData>(() => getStore());
  const [storeTick, setStoreTick] = useState(0);
  const [supaUser, setSupaUser] = useState<{ id: string; email?: string } | null>(() => getSession()?.user || null);
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => subscribe(() => { setStore(getStore()); setStoreTick((n) => n + 1); }), []);
  useEffect(() => { initCloud(); }, []);
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'chamtoado.store.v1') syncFromLocalStorage();
    };
    const onVisible = () => {
      if (!document.hidden && !window.location.pathname.includes('/admin')) {
        initCloud();
      }
    };
    window.addEventListener('storage', onStorage);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.removeEventListener('storage', onStorage);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);
  const supaLogin = useCallback(async (email: string, password: string) => {
    const r = await supaSignIn(email, password);
    if (r.ok && r.user) { setSupaUser(r.user); initCloud(); }
    return { ok: r.ok, error: r.error };
  }, []);
  const supaLogout = useCallback(() => { supaSignOut(); setSupaUser(null); }, []);
  const setLang = useCallback((l: Lang) => { setLangState(l); try { localStorage.setItem('chamtoado.lang', l); } catch {} document.documentElement.lang = l; }, []);
  const showToast = useCallback((m: string) => { setToast(m); window.clearTimeout(toastTimer.current); toastTimer.current = window.setTimeout(() => setToast(null), 2600); }, []);
  const toggleBookmark = useCallback((id: string) => {
    setBm((prev) => { const next = prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev]; setBookmarks(next); return next; });
  }, []);
  const clearBookmarks = useCallback(() => { setBm([]); setBookmarks([]); }, []);
  const isBookmarked = useCallback((id: string) => bookmarks.includes(id), [bookmarks]);
  const openLightbox = useCallback((images: GalleryImage[], index = 0, title?: string) => setLightbox({ images, index, title }), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);
  const setLbIndex = useCallback((i: number) => setLightbox((s) => s ? { ...s, index: (i + s.images.length) % s.images.length } : s), []);

  return <C.Provider value={{ lang, setLang, bookmarks, toggleBookmark, isBookmarked, clearBookmarks, toast, showToast, lightbox, openLightbox, closeLightbox, setLbIndex, savedOpen, setSavedOpen, eventOpen, setEventOpen, store: getStore(), storeTick, cloud: cloudEnabled(), supaUser, supaLogin, supaLogout }}>{children}</C.Provider>;
}
