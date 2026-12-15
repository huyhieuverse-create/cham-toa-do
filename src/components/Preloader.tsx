import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Curtain-reveal preloader.
 * - Runs once per session (sessionStorage).
 * - 1.8–2.0s count 1%→100% with deceleration near the end, 0.2s hold,
 *   text fade, then left/right curtains slide out (0.9s, cubic-bezier .77,0,.175,1).
 * - While open, the page behind scales 1.04 → 1 (handled via `data-hero-scale` on #hero-scale).
 * - Respects prefers-reduced-motion (skips instantly).
 */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(1);
  const [phase, setPhase] = useState<'counting' | 'hold' | 'curtain' | 'gone'>('counting');
  const doneRef = useRef(false);

  useEffect(() => {
    let already = false;
    try { already = sessionStorage.getItem('chamtoado.preloaded') === '1'; } catch {}
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (already || reduced) {
      try { sessionStorage.setItem('chamtoado.preloaded', '1'); } catch {}
      setPhase('gone');
      if (!doneRef.current) { doneRef.current = true; onDone(); }
      return;
    }
    document.body.style.overflow = 'hidden';
    const DURATION = 1900;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION);
      // ease: fast start, long deceleration (esp. 95%→100% crawl)
      const eased = 1 - Math.pow(1 - p, 2.6);
      const adjusted = p > 0.92 ? 0.95 + (eased - 0.95) * 0.35 : eased;
      const val = Math.min(100, Math.max(1, Math.round(adjusted * 100)));
      setCount(val);
      // hero scale sync: 1.04 → 1.0 following progress
      const hero = document.getElementById('hero-scale');
      if (hero) hero.style.transform = `scale(${1.04 - 0.04 * val / 100})`;
      if (p < 1) raf = requestAnimationFrame(tick);
      else { setCount(100); setPhase('hold'); }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (phase !== 'hold') return;
    const t1 = window.setTimeout(() => setPhase('curtain'), 200);
    return () => window.clearTimeout(t1);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'curtain') return;
    const t = window.setTimeout(() => {
      setPhase('gone');
      document.body.style.overflow = '';
      const hero = document.getElementById('hero-scale');
      if (hero) hero.style.transform = '';
      try { sessionStorage.setItem('chamtoado.preloaded', '1'); } catch {}
      if (!doneRef.current) { doneRef.current = true; onDone(); }
    }, 920);
    return () => window.clearTimeout(t);
  }, [phase, onDone]);

  if (phase === 'gone') return null;
  const curtain = phase === 'curtain';
  const ease = [0.77, 0, 0.175, 1] as const;
  return (
    <div className="fixed inset-0 z-[100] pointer-events-none" aria-hidden="true">
      <motion.div className="absolute inset-y-0 left-0 w-1/2 bg-[#0D5107]"
        animate={{ x: curtain ? '-100%' : '0%' }} transition={{ duration: 0.9, ease }} />
      <motion.div className="absolute inset-y-0 right-0 w-1/2 bg-[#0D5107]"
        animate={{ x: curtain ? '100%' : '0%' }} transition={{ duration: 0.9, ease }} />
      <AnimatePresence>
        {!curtain && (
          <motion.div key="txt" className="absolute inset-0 flex flex-col items-center justify-between py-[8vh]"
            exit={{ opacity: 0, transition: { duration: 0.25 } }}>
            <p className="text-[#F5F8EC] text-[12px] sm:text-[14px] font-semibold uppercase" style={{ letterSpacing: '0.3em' }}>Loading</p>
            <div className="text-center">
              <img src={`${import.meta.env.BASE_URL}assets/brand/logo-mau-ctd.png`} alt="CHẤM TOẠ ĐỘ" className="mx-auto mb-2 h-[104px] sm:h-[132px] w-auto drop-shadow-[0_4px_18px_rgba(146,207,131,0.35)]"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
              <p className="font-serif text-beige tabular leading-none" style={{ fontSize: 'clamp(72px,14vw,150px)' }}>
                {count}<span className="text-accentLight" style={{ fontSize: '0.45em' }}> %</span>
              </p>
              <div className="mx-auto mt-6 h-px w-56 bg-white/15 overflow-hidden">
                <div className="h-full bg-accentLight transition-[width] duration-100" style={{ width: count + '%' }} />
              </div>
              <p className="mt-4 text-[10px] uppercase tracking-[0.35em] text-beige/60">Chấm Toạ Độ · Hà Nội</p>
            </div>
            <div aria-hidden className="h-4" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
