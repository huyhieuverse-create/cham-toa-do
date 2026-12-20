import { useCallback, useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import Preloader from './components/Preloader';
import Header, { AnnouncementBar } from './components/Header';
import { Footer, EventModal } from './components/Footer';
import { BookmarkDrawer } from './components/Bookmarks';
import Lightbox from './components/Lightbox';
import Home from './pages/Home';
import ArticleDetail from './pages/ArticleDetail';
import PhotoGalleryPage from './pages/PhotoGalleryPage';
import HandbookPage from './pages/HandbookPage';
import ReviewsPage from './pages/ReviewsPage';
import Admin from './pages/Admin';
import type { ActiveTab, ExploreSignal } from './types';
import type { NavSignal } from './components/Header';

function Shell() {
  const { toast } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [explore, setExplore] = useState<ExploreSignal | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [adminPanelOpen, setAdminPanelOpen] = useState(false);
  const [preloaded, setPreloaded] = useState(() => {
    try { return sessionStorage.getItem('chamtoado.preloaded') === '1'; } catch { return false; }
  });
  const handlePreloadDone = useCallback(() => setPreloaded(true), []);
  const timer = useRef<number | undefined>(undefined);
  const isHomeLanding = useRef(location.pathname === '/');

  const isAdminRoute = location.pathname.startsWith('/admin');

  // Reset admin panel to homepage preview whenever leaving /admin
  useEffect(() => {
    if (!isAdminRoute) setAdminPanelOpen(false);
  }, [isAdminRoute]);

  // Always start a new page at the top — e.g. clicking a recommended
  // article at the bottom of the current article jumps to the new
  // article's header instead of staying mid-scroll.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname, adminPanelOpen]);

  const handleNavigate = useCallback((s: NavSignal) => {
    window.clearTimeout(timer.current);
    if (s.kind === 'photos') { navigate('/chuyen-van-hoa'); return; }
    const stayOnAdminPreview = window.location.pathname.startsWith('/admin');
    if (window.location.pathname !== '/' && !stayOnAdminPreview) {
      navigate('/');
      timer.current = window.setTimeout(() => setExplore({ ...s, ts: Date.now() }), 550);
    } else {
      setExplore({ ...s, ts: Date.now() });
    }
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col bg-beige">
      {!preloaded && isHomeLanding.current && <Preloader onDone={handlePreloadDone} />}
      {isAdminRoute && !adminPanelOpen && (
        <div className="bg-primaryDark text-beige border-b border-white/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
            <span className="inline-flex items-center gap-2 font-medium">
              <ShieldCheck size={15} className="text-sage shrink-0" />
              Chế độ xem trước qua đường dẫn quản trị (<b>/admin</b>)
            </span>
            <button
              type="button"
              onClick={() => setAdminPanelOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-sage px-4 py-1.5 text-[12px] font-bold text-primaryDark hover:bg-white transition-colors shadow-card"
            >
              <ShieldCheck size={14} /> Vào quyền Admin
            </button>
          </div>
        </div>
      )}
      <AnnouncementBar />
      <Header onNavigate={handleNavigate} activeTab={activeTab} />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home explore={explore} onActiveTabChange={setActiveTab} />} />
          <Route path="/bai-viet/:slug" element={<ArticleDetail />} />
          <Route path="/chuyen-van-hoa" element={<PhotoGalleryPage />} />
          <Route path="/bo-anh" element={<PhotoGalleryPage />} />
          <Route path="/cam-nang" element={<HandbookPage />} />
          <Route path="/review" element={<ReviewsPage />} />
          <Route
            path="/admin"
            element={
              adminPanelOpen
                ? <Admin onExitToPreview={() => setAdminPanelOpen(false)} />
                : <Home explore={explore} onActiveTabChange={setActiveTab} />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer onNavigate={handleNavigate} />
      <BookmarkDrawer />
      <EventModal />
      <Lightbox />
      <AnimatePresence>
        {toast && (
          <motion.div key="toast" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 left-1/2 z-[95] -translate-x-1/2 inline-flex items-center gap-2.5 rounded-full bg-primary text-white pl-4 pr-6 py-3 text-[13.5px] font-semibold shadow-lift max-w-[92vw]"
            role="status">
            <CheckCircle2 size={18} className="shrink-0 text-accentLight" /> <span className="truncate">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
