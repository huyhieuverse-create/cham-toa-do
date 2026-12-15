import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Facebook, Send, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { t, FB_URL, stext } from '../i18n';
import { addSubmission } from '../services/contentStore';
import { Wordmark } from './Logo';
import type { NavSignal } from './Header';
import { Mail, MapPin } from 'lucide-react';

export function EventModal() {
  const { eventOpen, setEventOpen, lang, showToast } = useApp();
  const [form, setForm] = useState({ name: '', time: '', location: '', source: '' });
  const [sent, setSent] = useState(false);
  const close = () => { setEventOpen(false); window.setTimeout(() => setSent(false), 300); };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    addSubmission({ ...form, at: new Date().toISOString() });
    setSent(true); showToast(t(lang, 'sentOk'));
  };
  const input = "w-full rounded-xl border border-line bg-white px-4 py-3 text-[14px] outline-none focus:border-accent focus:ring-2 focus:ring-accentLight/30 transition placeholder:text-meta/60";
  return (
    <AnimatePresence>
      {eventOpen && (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-6">
          <motion.div key="ov" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-ink/50" onClick={close} />
          <motion.div key="md" initial={{ opacity: 0, y: 36, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[520px] max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-beige border border-line shadow-lift" role="dialog" aria-modal="true" aria-label={t(lang, 'submitTitle')}>
            <div className="flex items-center justify-between px-6 pt-5">
              <Wordmark lang={lang} />
              <button onClick={close} aria-label={t(lang, 'close')} className="p-2 text-meta hover:text-primary"><X size={20} /></button>
            </div>
            <div className="px-6 pb-7 pt-3">
              {sent ? (
                <div className="text-center py-8">
                  <CheckCircle2 size={52} className="mx-auto text-accent" />
                  <h2 className="mt-4 font-serif text-[24px] font-bold text-primary">{t(lang, 'submitTitle')}</h2>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-meta max-w-sm mx-auto">{t(lang, 'sentOk')}</p>
                  <button onClick={close} className="mt-6 rounded-full bg-primary text-white px-7 py-3 text-[14px] font-semibold hover:bg-accent transition-colors">{t(lang, 'close')}</button>
                </div>
              ) : (
                <>
                  <h2 className="font-serif text-[26px] font-bold text-primary">{t(lang, 'submitTitle')}</h2>
                  <p className="mt-1.5 text-[13.5px] text-meta">{lang === 'vi' ? 'Bạn tổ chức triển lãm, workshop hay sự kiện văn hoá tại Hà Nội? Gửi thông tin để Chấm Toạ Độ xem xét đăng tải.' : 'Organising an exhibition, workshop or cultural event in Hanoi? Send details for editorial review.'}</p>
                  <form onSubmit={submit} className="mt-5 space-y-3.5">
                    <label className="block"><span className="mb-1.5 block text-[12px] font-bold uppercase tracking-wider text-primary">{t(lang, 'eventName')} *</span>
                      <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={input} placeholder={lang === 'vi' ? 'Ví dụ: Triển lãm tranh sơn mài tại…' : 'E.g. Lacquer painting exhibition at…'} /></label>
                    <div className="grid sm:grid-cols-2 gap-3.5">
                      <label className="block"><span className="mb-1.5 block text-[12px] font-bold uppercase tracking-wider text-primary">{t(lang, 'eventTime')} *</span>
                        <input required value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className={input} placeholder={lang === 'vi' ? '20/12/2026 – 15/01/2027' : 'Dec 20 – Jan 15'} /></label>
                      <label className="block"><span className="mb-1.5 block text-[12px] font-bold uppercase tracking-wider text-primary">{t(lang, 'eventLocation')} *</span>
                        <input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className={input} placeholder={lang === 'vi' ? 'Tên địa điểm, quận' : 'Venue, district'} /></label>
                    </div>
                    <label className="block"><span className="mb-1.5 block text-[12px] font-bold uppercase tracking-wider text-primary">{t(lang, 'sourceLink')}</span>
                      <input type="url" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} className={input} placeholder="https://…" /></label>
                    <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary text-white py-3.5 text-[14.5px] font-semibold hover:bg-accent transition-colors">
                      <Send size={16} /> {t(lang, 'send')}
                    </button>
                  </form>
                  <div className="mt-5 flex items-center gap-3 text-[12px] text-meta"><span className="h-px flex-1 bg-line" />{lang === 'vi' ? 'hoặc' : 'or'}<span className="h-px flex-1 bg-line" /></div>
                  <a href={FB_URL} target="_blank" rel="noreferrer" className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/30 bg-white py-3.5 text-[14px] font-semibold text-primary hover:border-accent hover:text-accent transition-colors">
                    <Facebook size={17} /> {t(lang, 'msgFb')}
                  </a>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function Footer({ onNavigate }: { onNavigate?: (s: NavSignal) => void }) {
  const { lang, setEventOpen, store } = useApp();
  const districts = ['Ba Đình', 'Hoàn Kiếm', 'Đống Đa', 'Cầu Giấy', 'Tây Hồ', 'Nam Từ Liêm'];
  return (
    <footer className="bg-primaryDark text-beige">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <Wordmark lang={lang} light large />
          <p className="mt-5 text-[14px] leading-relaxed text-beige/75 max-w-sm">{stext(store.settings, lang, 'footerAbout', 'footerAbout')}</p>
          <a href={FB_URL} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 rounded-full border border-beige/30 px-5 py-2.5 text-[13px] font-semibold hover:bg-accentLight hover:border-accentLight hover:text-primaryDark transition-colors">
            <Facebook size={16} /> {t(lang, 'followFb')}
          </a>
        </div>
        <nav className="md:col-span-3" aria-label={t(lang, 'explore')}>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.28em] text-accentLight">{t(lang, 'explore')}</h3>
          <ul className="mt-4 space-y-2.5 text-[14px]">
            <li><button onClick={() => onNavigate?.({ kind: 'ongoing' })} className="hover:text-sage transition-colors">{t(lang, 'ctaExplore')}</button></li>
            <li><button onClick={() => onNavigate?.({ kind: 'category', category: 'bao-tang' })} className="hover:text-sage transition-colors">{t(lang, 'ctaDirectory')}</button></li>
            <li><button onClick={() => onNavigate?.({ kind: 'events' })} className="hover:text-sage transition-colors">{t(lang, 'navCulture')}</button></li>
            <li><Link to="/bo-anh" className="hover:text-sage transition-colors">{t(lang, 'photoEssaysTitle')}</Link></li>
            <li><button onClick={() => setEventOpen(true)} className="hover:text-accentLight transition-colors">{t(lang, 'submitEvent')}</button></li>
          </ul>
        </nav>
        <div className="md:col-span-2">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.28em] text-accentLight">{t(lang, 'districts')}</h3>
          <ul className="mt-4 space-y-2.5 text-[14px]">
            {districts.map((d) => <li key={d}><button onClick={() => onNavigate?.({ kind: 'district', district: d })} className="hover:text-sage transition-colors">{d}</button></li>)}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.28em] text-accentLight">Chấm Toạ Độ</h3>
          <ul className="mt-4 space-y-2.5 text-[13.5px]">
            <li><a href="mailto:chamtoado.ajc@gmail.com" className="inline-flex items-start gap-1.5 hover:text-sage transition-colors break-all"><Mail size={14} className="mt-0.5 shrink-0" />chamtoado.ajc@gmail.com</a></li>
            <li className="inline-flex items-start gap-1.5 text-beige/85"><MapPin size={14} className="mt-0.5 shrink-0" /><span>36 Xuân Thủy, Dịch Vọng Hậu,<br />Cầu Giấy, Hà Nội</span></li>
            <li><a href={FB_URL} target="_blank" rel="noreferrer" className="hover:text-sage transition-colors">Facebook</a></li>
            <li><Link to="/bo-anh" className="hover:text-sage transition-colors">{t(lang, 'navPhotos')}</Link></li>
            <li><Link to="/admin" className="text-beige/60 hover:text-sage transition-colors">{t(lang, 'admin')} · /admin</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-beige/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 flex flex-wrap items-center justify-between gap-3 text-[12px] text-beige/60">
          <p>{t(lang, 'allRights')}</p>
          <p className="tracking-[0.2em] uppercase">Hà Nội · Vietnam</p>
        </div>
      </div>
    </footer>
  );
}
