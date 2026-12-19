import { useCallback, useEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import Preloader from './components/Preloader';
import Header, { AnnouncementBar } from './components/Header';
import { Footer, EventModal } from './components/Footer';
import { BookmarkDrawer } from './components/Bookmarks';
import Lightbox from './components/Lightbox';
import Home from './pages/Home';
import ArticleDetail from './pages/ArticleDetail';
import PhotoGalleryPage from './pages/PhotoGalleryPage';
import Admin from './pages/Admin';
import type { ActiveTab, ExploreSignal } from './types';
import type { NavSignal } from './components/Header';

function Shell() {
  const { toast } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [explore, setExplore] = useState<ExploreSignal | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [preloaded, setPreloaded] = useState(() => {
    try { return sessionStorage.getItem('chamtoado.preloaded') === '1'; } catch { return false; }
  });
  const handlePreloadDone = useCallback(() => setPreloaded(true), []);
  const timer = useRef<number | undefined>(undefined);
  const isHomeLanding = useRef(location.pathname === '/');

  // Always start a new page at the top — e.g. clicking a recommended
  // article at the bottom of the current article jumps to the new
  // article's header instead of staying mid-scroll.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  const handleNavigate = useCallback((s: NavSignal) => {
    window.clearTimeout(timer.current);
    if (s.kind === 'photos') { navigate('/bo-anh'); return; }
    if (window.location.pathname !== '/') {
      navigate('/');
      timer.current = window.setTimeout(() => setExplore({ ...s, ts: Date.now() }), 550);
    } else {
      setExplore({ ...s, ts: Date.now() });
    }
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col bg-beige">
      {!preloaded && isHomeLanding.current && <Preloader onDone={handlePreloadDone} />}
      <AnnouncementBar />
      <Header onNavigate={handleNavigate} activeTab={activeTab} />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home explore={explore} onActiveTabChange={setActiveTab} />} />
          <Route path="/bai-viet/:slug" element={<ArticleDetail />} />
          <Route path="/bo-anh" element={<PhotoGalleryPage />} />
          <Route path="/admin" element={<Admin />} />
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
