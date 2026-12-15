import { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Bookmark, Facebook, Menu, X, Send, CalendarDays } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t, FB_URL } from '../i18n';
import { Wordmark } from './Logo';
import type { ExploreSignal } from '../types';
export type NavSignal = Omit<ExploreSignal, 'ts'>;

export function AnnouncementBar() {
  const { lang, store } = useApp();
  const [dismissed, setDismissed] = useState(false);
  const a = store.announcement;
  if (!a?.enabled || dismissed) return null;
  const text = lang === 'vi' ? a.textVi : a.textEn;
  if (!text) return null;
  const inner = (
    <span className="inline-flex items-center gap-2 text-center">
      <CalendarDays size={13} className="shrink-0 text-white/90" />
      <span>{text}</span>
      <span className="hidden sm:inline underline underline-offset-2 decoration-white/70">→</span>
    </span>
  );
  const isHash = a.url?.startsWith('#');
  return (
    <div className="relative bg-primaryAccessible text-white text-[12.5px] sm:text-[13px]">
      <div className="mx-auto max-w-7xl px-10 py-2 flex items-center justify-center">
        {a.url && a.url !== '#' ? (isHash
          ? <Link to={`/${a.url}`} className="hover:text-sage transition-colors">{inner}</Link>
          : <a href={a.url} target={a.url.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="hover:text-sage transition-colors">{inner}</a>) : <span>{inner}</span>}
      </div>
      <button onClick={() => setDismissed(true)} aria-label="Đóng thông báo" className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-beige/70 hover:text-white"><X size={15} /></button>
    </div>
  );
}

export default function Header({ onNavigate }: { onNavigate?: (s: NavSignal) => void }) {
  const { lang, setLang, bookmarks, setSavedOpen, setEventOpen } = useApp();
  const [mobile, setMobile] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!mobile) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobile(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobile]);

  const go = (s: NavSignal) => {
    setMobile(false);
    if (s.kind === 'photos') { navigate('/bo-anh'); return; }
    if (location.pathname !== '/') { navigate('/'); window.setTimeout(() => onNavigate?.(s), 500); }
    else onNavigate?.(s);
  };

  const linkCls = "text-[12.5px] font-semibold uppercase tracking-[0.06em] text-primaryDark/85 hover:text-primary transition-colors whitespace-nowrap";

  return (
    <header className="sticky top-0 z-40 bg-beige/95 backdrop-blur border-b border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-[72px] flex-nowrap items-center justify-between gap-2 xl:gap-3">
          <Link to="/" aria-label="CHẤM TOẠ ĐỘ — Trang chủ" className="shrink-0"><Wordmark lang={lang} /></Link>

          <nav className="hidden xl:flex items-center gap-6">
            <Link to="/" className={linkCls}>{t(lang, 'navHome')}</Link>
            <button onClick={() => go({ kind: 'category', category: 'bao-tang' })} className={linkCls}>{t(lang, 'navMuseums')}</button>
            <button onClick={() => go({ kind: 'category', category: 'trien-lam-workshop' })} className={linkCls}>{t(lang, 'navExhibitions')}</button>
            <button onClick={() => go({ kind: 'events' })} className={linkCls + ' inline-flex items-center gap-1.5'}><span className="h-2 w-2 rounded-full bg-primary inline-block" />{t(lang, 'navCulture')}</button>
            <button onClick={() => go({ kind: 'category', category: 'khac' })} className={linkCls}>{t(lang, 'navOther')}</button>
          </nav>

          <div className="flex shrink-0 flex-nowrap items-center gap-1.5 sm:gap-2.5">
            {/* VI / EN */}
            <div className="flex items-center border border-line bg-white rounded-full p-0.5 text-[12px] font-bold" role="group" aria-label="Ngôn ngữ / Language">
              <button onClick={() => setLang('vi')} aria-pressed={lang === 'vi'} className={`px-2.5 py-1 rounded-full transition-colors ${lang === 'vi' ? 'bg-primary text-white' : 'text-meta hover:text-primary'}`}>VI</button>
              <button onClick={() => setLang('en')} aria-pressed={lang === 'en'} className={`px-2.5 py-1 rounded-full transition-colors ${lang === 'en' ? 'bg-primary text-white' : 'text-meta hover:text-primary'}`}>EN</button>
            </div>

            <a href={FB_URL} target="_blank" rel="noreferrer" className="hidden md:inline-flex shrink-0 whitespace-nowrap items-center gap-2 text-[12.5px] font-semibold text-primaryDark hover:text-primary transition-colors">
              <Facebook size={17} /> <span className="hidden 2xl:inline whitespace-nowrap">{t(lang, 'followFb')}</span>
            </a>

            <button onClick={() => setSavedOpen(true)} className="relative inline-flex shrink-0 flex-nowrap items-center gap-1.5 whitespace-nowrap border border-line bg-white rounded-full px-3 py-2 text-[12.5px] font-semibold text-primaryDark hover:border-primary transition-colors" aria-label={t(lang, 'saved')}>
              <Bookmark size={16} className={bookmarks.length ? 'fill-primary' : ''} />
              <span className="hidden sm:inline">{t(lang, 'saved')}</span>
              {bookmarks.length > 0 && <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-primary text-white text-[11px] font-bold flex items-center justify-center tabular">{bookmarks.length}</span>}
            </button>

            <button onClick={() => setEventOpen(true)} className="hidden sm:inline-flex shrink-0 flex-nowrap whitespace-nowrap items-center gap-2 bg-primaryAccessible text-white rounded-full px-4 py-2.5 text-[12.5px] font-semibold hover:bg-primaryDark transition-colors">
              <Send size={15} /> {t(lang, 'submitEvent')}
            </button>

            <button className="xl:hidden p-2 text-primary" onClick={() => setMobile((v) => !v)} aria-label="Mở menu">{mobile ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
      </div>

      {mobile && (
        <div className="xl:hidden border-t border-line bg-beige px-4 py-4 space-y-3">
          <Link to="/" onClick={() => setMobile(false)} className="block font-semibold text-primaryDark">{t(lang, 'navHome')}</Link>
          <button onClick={() => go({ kind: 'category', category: 'bao-tang' })} className="block font-semibold text-primaryDark">{t(lang, 'navMuseums')}</button>
          <button onClick={() => go({ kind: 'category', category: 'trien-lam-workshop' })} className="block font-semibold text-primaryDark">{t(lang, 'navExhibitions')}</button>
          <button onClick={() => go({ kind: 'events' })} className="block font-semibold text-primaryDark">{t(lang, 'navCulture')}</button>
          <button onClick={() => go({ kind: 'category', category: 'khac' })} className="block font-semibold text-primaryDark">{t(lang, 'navOther')}</button>
          <Link to="/bo-anh" onClick={() => setMobile(false)} className="block font-semibold text-primary">{t(lang, 'navPhotos')}</Link>
          <a href={FB_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-semibold text-primary"><Facebook size={17} /> {t(lang, 'followFb')}</a>
          <button onClick={() => { setMobile(false); setEventOpen(true); }} className="inline-flex items-center gap-2 bg-primary text-white rounded-full px-4 py-2.5 text-[13px] font-semibold"><Send size={15} /> {t(lang, 'submitEvent')}</button>
        </div>
      )}
    </header>
  );
}
