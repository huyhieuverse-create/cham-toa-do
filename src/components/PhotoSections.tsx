import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Camera, Facebook, Heart, MapPin, Maximize2, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { loc, t, FB_URL, FB_MESSENGER_URL, stext } from '../i18n';
import { SafeImage } from './Logo';
import { useState } from 'react';

export function PhotoEssaysSection({ limit }: { limit?: number }) {
  const { lang, store, openLightbox } = useApp();
  const S = store.settings;
  const essays = limit ? store.photoEssays.slice(0, limit) : store.photoEssays;
  if (essays.length === 0) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-primary pb-4">
        <div>
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.28em] text-accent"><Camera size={14} /> {lang === 'vi' ? 'Chuyện văn hoá' : 'Cultural Stories'}</p>
          <h2 className="mt-2 font-brand text-[34px] sm:text-[40px] leading-none text-primaryDark">{stext(S, lang, 'photoEssaysTitle', 'photoEssaysTitle')}</h2>
          <p className="mt-1.5 text-[14px] text-meta max-w-2xl">{stext(S, lang, 'photoEssaysSub', 'photoEssaysSub')}</p>
        </div>
        <Link to="/chuyen-van-hoa" className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white px-5 py-2.5 text-[13px] font-semibold text-primary hover:border-accent hover:text-accent transition-colors">
          {t(lang, 'viewAllPhotos')} →
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {essays.map((e, i) => (
          <motion.article key={e.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: (i % 3) * 0.08, duration: 0.5 }}
            className="group bg-white border border-line rounded-2xl overflow-hidden shadow-card hover:shadow-lift transition-shadow flex flex-col">
            <div className="relative">
              <Link to={`/chuyen-van-hoa`} state={{ essay: e.slug }} className="block" aria-label={loc(lang, e.title)}>
                <div className="img-zoom"><SafeImage src={e.cover} alt={loc(lang, e.title)} ratioClass="aspect-[4/3]" className="w-full h-full object-cover" /></div>
              </Link>
              <button onClick={() => openLightbox(e.gallery, 0, loc(lang, e.title))} title={t(lang, 'openLightbox')}
                className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#0D5107]/70 text-white backdrop-blur px-3 py-1.5 text-[11.5px] font-semibold hover:bg-primary transition-colors">
                <Maximize2 size={13} /> {e.gallery.length} {lang === 'vi' ? 'ảnh' : 'photos'}
              </button>
              <span className="absolute left-3 top-3 rounded-full bg-beige/95 border border-line px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide text-primary inline-flex items-center gap-1"><MapPin size={11} />{e.location}</span>
            </div>
            <div className="p-5 flex flex-col flex-1">
              <p className="text-[11px] text-meta">{lang === 'vi' ? 'Bộ ảnh' : 'Photo story'} · {e.date}</p>
              <Link to="/chuyen-van-hoa" state={{ essay: e.slug }}>
                <h3 className="mt-1.5 font-serif text-[19px] leading-snug font-bold text-ink"><span className="link-underline">{loc(lang, e.title)}</span></h3>
              </Link>
              <p className="mt-2 text-[13.5px] leading-relaxed text-meta line-clamp-2 flex-1">{loc(lang, e.excerpt)}</p>
              <button onClick={() => openLightbox(e.gallery, 0, loc(lang, e.title))} className="mt-4 self-start inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-primary hover:text-accent transition-colors">
                <Camera size={14} /> {t(lang, 'viewGallery')}
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function FanpageFeed() {
  const { lang, store } = useApp();
  const S = store.settings;
  const [expanded, setExpanded] = useState(false);
  const posts = expanded ? store.fanPosts : store.fanPosts.slice(0, 8);
  return (
    <section className="border-y border-line bg-beige2/60 overflow-x-clip">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.28em] text-accent"><Facebook size={14} /> Fanpage</p>
            <h2 className="mt-2 font-brand text-[32px] sm:text-[38px] leading-none text-primaryDark">{stext(S, lang, 'fanTitle', 'fanTitle')}</h2>
            <p className="mt-1.5 text-[14px] text-meta max-w-2xl">{stext(S, lang, 'fanSub', 'fanSub')}</p>
          </div>
          <a href={FB_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-primary text-white rounded-full px-5 py-2.5 text-[13px] font-semibold hover:bg-accent transition-colors">
            <Facebook size={16} /> {t(lang, 'followFb')}
          </a>
        </div>

        {store.fanPosts.length === 0 ? (
          <div className="mt-8 w-full max-w-full box-border overflow-hidden rounded-3xl border border-line bg-white p-4 sm:p-8 lg:p-10 shadow-card grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="min-w-0 max-w-full lg:col-span-7">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-beige2 border border-sage/60 text-primaryAccessible">
                <Facebook size={24} />
              </span>
              <h3 className="mt-5 font-brand text-[28px] sm:text-[32px] leading-tight text-primaryDark break-words">
                {lang === 'vi' ? 'Kết nối trực tiếp với Fanpage Chấm Toạ Độ' : 'Connect directly with Cham Toa Do on Facebook'}
              </h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-meta max-w-xl break-words">
                {lang === 'vi'
                  ? 'Các bài đăng mới nhất, lịch sự kiện tuần và những bộ ảnh văn hoá Hà Nội được cập nhật trực tiếp trên Fanpage chính thức của Chấm Toạ Độ. Nhấn mở Facebook để theo dõi trọn vẹn và trò chuyện cùng đội ngũ biên tập.'
                  : 'Latest posts, weekly event updates and Hanoi cultural photo stories are published on the official Cham Toa Do Facebook Fanpage. Open Facebook to explore and chat with our editorial team.'}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={FB_URL} target="_blank" rel="noreferrer" className="inline-flex max-w-full items-center gap-2 rounded-full bg-primaryAccessible text-white px-5 sm:px-6 py-3 text-[13.5px] font-semibold hover:bg-primaryDark transition-colors">
                  <Facebook size={16} className="shrink-0" /> <span className="break-words">{lang === 'vi' ? 'Mở Fanpage Chấm Toạ Độ' : 'Open Cham Toa Do Fanpage'}</span>
                </a>
                <Link to="/chuyen-van-hoa" className="inline-flex max-w-full items-center gap-2 rounded-full border border-sage/70 bg-beige px-5 py-3 text-[13.5px] font-semibold text-primaryDark hover:border-primary transition-colors">
                  <Camera size={16} className="shrink-0" /> <span className="break-words">{lang === 'vi' ? 'Chuyện văn hoá' : 'Cultural Stories'}</span>
                </Link>
              </div>
            </div>

            <div className="min-w-0 max-w-full box-border overflow-hidden lg:col-span-5 rounded-2xl border border-sage/60 bg-gradient-to-br from-[#F5F8EC] to-[#E6F1D6] p-4 sm:p-6">
              <a
                href={FB_MESSENGER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 max-w-full items-center gap-2.5 sm:gap-3 pb-4 border-b border-sage/50"
              >
                <span className="inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-primaryAccessible text-white font-brand text-[18px] sm:text-[20px]">
                  C
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-[15px] text-primaryDark truncate group-hover:text-primary transition-colors">Chấm Toạ Độ</p>
                  <p className="text-[12px] text-meta truncate">
                    {lang === 'vi' ? 'Nhắn tin trực tiếp qua Fanpage' : 'Message directly via Fanpage'}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primaryAccessible text-white px-3 py-1.5 text-[11.5px] font-bold group-hover:bg-primaryDark transition-colors">
                  <MessageCircle size={13} />
                  {lang === 'vi' ? 'Nhắn tin' : 'Message'}
                </span>
              </a>
              <div className="mt-4 space-y-2.5">
                {[
                  {
                    label: lang === 'vi' ? 'Lịch triển lãm & sự kiện mới nhất trong tuần' : 'Weekly exhibitions & cultural events',
                    prefill: lang === 'vi' ? 'Chào Chấm Toạ Độ, cho mình hỏi lịch triển lãm & sự kiện nổi bật tuần này nhé!' : 'Hi Cham Toa Do, could you share this week’s top exhibitions and events?',
                  },
                  {
                    label: lang === 'vi' ? 'Góc ảnh & phóng sự văn hoá Thủ đô' : 'Photo stories & Hanoi cultural highlights',
                    prefill: lang === 'vi' ? 'Chào Chấm Toạ Độ, mình muốn hỏi thêm về các bộ ảnh & phóng sự văn hoá Hà Nội.' : 'Hi Cham Toa Do, I’d like to learn more about your Hanoi cultural photo stories.',
                  },
                  {
                    label: lang === 'vi' ? 'Nhắn tin đề xuất địa điểm cùng biên tập viên' : 'Message editors to suggest a new spot',
                    prefill: lang === 'vi' ? 'Chào Chấm Toạ Độ, mình muốn đề xuất một địa điểm / sự kiện văn hoá mới!' : 'Hi Cham Toa Do, I’d like to suggest a new cultural venue or event!',
                  },
                ].map(({ label, prefill }) => (
                  <a
                    key={label}
                    href={`${FB_MESSENGER_URL}?text=${encodeURIComponent(prefill)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-w-0 max-w-full items-center justify-between gap-3 rounded-xl border border-sage/50 bg-white/90 px-3.5 sm:px-4 py-3 text-[13px] sm:text-[13.5px] font-semibold text-primaryDark hover:border-primary hover:bg-white transition-colors"
                  >
                    <span className="min-w-0 flex-1 break-words">{label}</span>
                    <MessageCircle size={15} className="shrink-0 text-primaryAccessible" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            {posts.map((p, i) => (
              <motion.a key={p.id} href={p.link} target="_blank" rel="noreferrer"
                initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: (i % 4) * 0.06, duration: 0.4 }}
                className="group relative rounded-2xl overflow-hidden border border-line bg-white shadow-card aspect-[4/5]">
                <div className="img-zoom absolute inset-0"><SafeImage src={p.image} alt={loc(lang, p.caption)} className="w-full h-full object-cover" ratioClass="aspect-[4/5]" /></div>
                <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#0D5107]/65 text-white backdrop-blur px-2.5 py-1 text-[11px] font-bold"><Facebook size={12} /> Chấm Toạ Độ</span>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D5107]/85 via-[#0D5107]/40 to-transparent p-4 pt-12">
                  <p className="text-white text-[13px] leading-snug line-clamp-3">{loc(lang, p.caption)}</p>
                  <p className="mt-2 flex items-center gap-3 text-[11px] text-white/80"><span>{p.time}</span><span className="inline-flex items-center gap-1"><Heart size={12} className="fill-white/80" />{p.likes}</span></p>
                </div>
              </motion.a>
            ))}
          </div>
        )}

        {store.fanPosts.length > 8 && (
          <div className="mt-8 text-center">
            <button onClick={() => setExpanded((v) => !v)} className="rounded-full border border-primary/30 bg-white px-6 py-2.5 text-[13px] font-semibold text-primary hover:border-accent transition-colors">
              {expanded ? (lang === 'vi' ? 'Thu gọn' : 'Show less') : t(lang, 'loadMore')}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
