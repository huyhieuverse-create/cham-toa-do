import { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Bookmark, BookOpen, Camera, ChevronDown, Facebook, Menu, MessageSquareHeart, X, Send, CalendarDays } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t, FB_URL } from '../i18n';
import { Wordmark } from './Logo';
import MusicPlayer from './MusicPlayer';
import type { ActiveTab, ExploreSignal } from '../types';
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

export default function Header({ onNavigate, activeTab = 'home' }: { onNavigate?: (s: NavSignal) => void; activeTab?: ActiveTab }) {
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

  const isHomeLike = location.pathname === '/' || location.pathname.startsWith('/admin');

  const go = (s: NavSignal) => {
    setMobile(false);
    if (s.kind === 'photos') { navigate('/bo-anh'); return; }
    if (!isHomeLike) { navigate('/'); window.setTimeout(() => onNavigate?.(s), 500); }
    else onNavigate?.(s);
  };

  const currentTab: ActiveTab =
    location.pathname.startsWith('/chuyen-van-hoa') ||
    location.pathname.startsWith('/bo-anh') ||
    location.pathname.startsWith('/cam-nang') ||
    location.pathname.startsWith('/review')
      ? 'khac'
      : isHomeLike
        ? activeTab
        : 'home';

  const otherSubItems = [
    {
      to: '/chuyen-van-hoa',
      label: lang === 'vi' ? 'Chuyện văn hoá' : 'Cultural Stories',
      sub: lang === 'vi' ? 'Bộ ảnh & góc nhìn Hà Nội' : 'Photo stories & perspectives',
      Icon: Camera,
      active: location.pathname.startsWith('/chuyen-van-hoa') || location.pathname.startsWith('/bo-anh'),
    },
    {
      to: '/cam-nang',
      label: lang === 'vi' ? 'Cẩm nang' : 'Handbook',
      sub: lang === 'vi' ? 'Không gian sáng tạo & kinh nghiệm đi' : 'Creative spaces & visitor tips',
      Icon: BookOpen,
      active: location.pathname.startsWith('/cam-nang'),
    },
    {
      to: '/review',
      label: lang === 'vi' ? 'Review / Đánh giá' : 'Reviews',
      sub: lang === 'vi' ? 'Đọc cảm nhận & gửi đánh giá' : 'Read & submit community reviews',
      Icon: MessageSquareHeart,
      active: location.pathname.startsWith('/review'),
    },
  ];

  const navDot = (active: boolean) =>
    active ? <span className="h-2 w-2 rounded-full bg-[#1B5E20] inline-block shrink-0" aria-hidden="true" /> : null;

  const navBtnCls = (tab: ActiveTab) =>
    `inline-flex items-center gap-1.5 text-[12px] 2xl:text-[12.5px] uppercase tracking-[0.05em] whitespace-nowrap px-2 2xl:px-2.5 py-1.5 rounded-lg transition-colors ${
      currentTab === tab
        ? 'font-bold text-[#1B5E20]'
        : 'font-semibold text-primaryDark/75 hover:text-[#1B5E20]'
    }`;

  const mobileBtnCls = (tab: ActiveTab) =>
    `flex w-full items-center gap-2 text-left rounded-xl px-3.5 py-2 text-[14px] transition-colors ${
      currentTab === tab
        ? 'bg-sage/25 text-[#1B5E20] font-bold'
        : 'font-semibold text-primaryDark hover:bg-sage/15'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-beige/95 backdrop-blur border-b border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-[72px] flex-nowrap items-center justify-between gap-2 xl:gap-3">
          <button type="button" onClick={() => go({ kind: 'home' })} aria-label="CHẤM TOẠ ĐỘ, Trang chủ" className="shrink-0"><Wordmark lang={lang} /></button>

          <nav className="hidden xl:flex items-center gap-2 2xl:gap-4" aria-label="Điều hướng chính">
            <button type="button" onClick={() => go({ kind: 'home' })} aria-current={currentTab === 'home' ? 'page' : undefined} className={navBtnCls('home')}>{navDot(currentTab === 'home')}{t(lang, 'navHome')}</button>
            <button type="button" onClick={() => go({ kind: 'category', category: 'bao-tang' })} aria-current={currentTab === 'bao-tang' ? 'page' : undefined} className={navBtnCls('bao-tang')}>{navDot(currentTab === 'bao-tang')}{t(lang, 'navMuseums')}</button>
            <button type="button" onClick={() => go({ kind: 'category', category: 'trien-lam-workshop' })} aria-current={currentTab === 'trien-lam-workshop' ? 'page' : undefined} className={navBtnCls('trien-lam-workshop')}>{navDot(currentTab === 'trien-lam-workshop')}{t(lang, 'navExhibitions')}</button>
            <button type="button" onClick={() => go({ kind: 'category', category: 'su-kien-van-hoa' })} aria-current={currentTab === 'su-kien-van-hoa' ? 'page' : undefined} className={navBtnCls('su-kien-van-hoa')}>{navDot(currentTab === 'su-kien-van-hoa')}{t(lang, 'navCulture')}</button>
            <div className="relative group">
              <button
                type="button"
                onClick={() => go({ kind: 'category', category: 'khac' })}
                aria-current={currentTab === 'khac' ? 'page' : undefined}
                aria-haspopup="true"
                className={navBtnCls('khac')}
              >
                {navDot(currentTab === 'khac')}
                {t(lang, 'navOther')}
                <ChevronDown size={13} className="transition-transform duration-150 group-hover:rotate-180 group-focus-within:rotate-180" />
              </button>
              <div className="invisible opacity-0 translate-y-1 pointer-events-none group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 group-focus-within:pointer-events-auto absolute right-0 top-full pt-2 w-72 z-50 transition-all duration-150">
                <div className="rounded-2xl border border-line bg-white shadow-lift p-2 space-y-1" role="menu" aria-label={t(lang, 'navOther')}>
                  {otherSubItems.map(({ to, label, sub, Icon, active }) => (
                    <Link
                      key={to}
                      to={to}
                      role="menuitem"
                      onClick={() => setMobile(false)}
                      className={`flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                        active ? 'bg-sage/25 text-[#1B5E20]' : 'text-primaryDark hover:bg-beige'
                      }`}
                    >
                      <span className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                        active ? 'border-primary/40 bg-white text-[#1B5E20]' : 'border-line bg-beige2 text-primaryAccessible'
                      }`}>
                        <Icon size={15} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1.5 text-[13.5px] font-bold leading-snug">
                          {active && <span className="h-1.5 w-1.5 rounded-full bg-[#1B5E20] shrink-0" aria-hidden="true" />}
                          {label}
                        </span>
                        <span className="block text-[11.5px] text-meta leading-snug mt-0.5">{sub}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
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

            <MusicPlayer />

            <button className="xl:hidden p-2 text-primary" onClick={() => setMobile((v) => !v)} aria-label="Mở menu">{mobile ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
      </div>

      {mobile && (
        <div className="xl:hidden border-t border-line bg-beige px-4 py-4 space-y-1.5">
          <button type="button" onClick={() => go({ kind: 'home' })} className={mobileBtnCls('home')}>{navDot(currentTab === 'home')}{t(lang, 'navHome')}</button>
          <button type="button" onClick={() => go({ kind: 'category', category: 'bao-tang' })} className={mobileBtnCls('bao-tang')}>{navDot(currentTab === 'bao-tang')}{t(lang, 'navMuseums')}</button>
          <button type="button" onClick={() => go({ kind: 'category', category: 'trien-lam-workshop' })} className={mobileBtnCls('trien-lam-workshop')}>{navDot(currentTab === 'trien-lam-workshop')}{t(lang, 'navExhibitions')}</button>
          <button type="button" onClick={() => go({ kind: 'category', category: 'su-kien-van-hoa' })} className={mobileBtnCls('su-kien-van-hoa')}>{navDot(currentTab === 'su-kien-van-hoa')}{t(lang, 'navCulture')}</button>
          <button type="button" onClick={() => go({ kind: 'category', category: 'khac' })} className={mobileBtnCls('khac')}>{navDot(currentTab === 'khac')}{t(lang, 'navOther')}</button>
          <div className="ml-3 pl-3 border-l-2 border-sage/60 space-y-1">
            {otherSubItems.map(({ to, label, Icon, active }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobile(false)}
                className={`flex items-center gap-2 rounded-xl px-3 py-2 text-[13.5px] transition-colors ${
                  active ? 'bg-sage/25 text-[#1B5E20] font-bold' : 'font-semibold text-primaryDark/85 hover:bg-sage/15'
                }`}
              >
                <Icon size={15} className="shrink-0 text-primaryAccessible" />
                <span>{label}</span>
              </Link>
            ))}
          </div>
          <div className="pt-2 space-y-2.5">
            <a href={FB_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3.5 font-semibold text-primary"><Facebook size={17} /> {t(lang, 'followFb')}</a>
            <button onClick={() => { setMobile(false); setEventOpen(true); }} className="inline-flex items-center gap-2 bg-primary text-white rounded-full px-4 py-2.5 text-[13px] font-semibold"><Send size={15} /> {t(lang, 'submitEvent')}</button>
          </div>
        </div>
      )}
    </header>
  );
}
