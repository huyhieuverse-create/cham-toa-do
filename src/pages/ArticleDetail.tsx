import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Bookmark, Camera, Clock, ExternalLink, Facebook, Film, Link2, MapPin, Share2, Tag, Ticket, CalendarDays, Compass } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { loc, t, FB_URL, displayDates } from '../i18n';
import { SafeImage } from '../components/Logo';
import { Badges, BookmarkBtn, ArticleCard } from '../components/Hero';
import { isVideoMedia } from '../services/mediaStorage';
import type { Article, LocalizedText } from '../types';

function renderRich(text: string) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*)/g).map((seg, i) => {
    if (seg.startsWith('**') && seg.endsWith('**')) return <strong key={i}>{seg.slice(2, -2)}</strong>;
    if (seg.startsWith('*') && seg.endsWith('*') && seg.length > 2) return <em key={i}>{seg.slice(1, -1)}</em>;
    return seg;
  });
}
function Paragraphs({ text }: { text: string }) {
  return <>{text.split(/\n\s*\n/).filter(Boolean).map((p, i) => {
    const t = p.trim();
    const img = t.match(/^!\[([^\]]*)\]\((.+)\)$/s);
    if (img) {
      return (
        <figure key={i} className="!my-7">
          <SafeImage src={img[2].trim()} alt={img[1].trim()} className="w-full max-h-[520px] object-cover rounded-3xl border border-line" />
          {img[1].trim() && <figcaption className="mt-2.5 text-center text-[12.5px] italic text-meta">{img[1].trim()}</figcaption>}
        </figure>
      );
    }
    const lines = t.split('\n');
    const first = lines[0].trim();
    if (/^###\s+/.test(first)) {
      return (
        <div key={i}>
          <h3 className="font-serif !text-[20px] !font-bold !text-primaryDark mt-7 mb-2.5">{renderRich(first.replace(/^###\s+/, ''))}</h3>
          {lines.slice(1).length > 0 && <p>{lines.slice(1).map((line, li) => (<span key={li}>{li > 0 && <br />}{renderRich(line)}</span>))}</p>}
        </div>
      );
    }
    return <p key={i}>{lines.map((line, li) => (<span key={li}>{li > 0 && <br />}{renderRich(line)}</span>))}</p>;
  })}</>;
}
function BodyParas({ paras }: { paras: LocalizedText[] }) {
  const { lang } = useApp();
  return <>{(paras || []).map((p, i) => <Paragraphs key={i} text={loc(lang, p)} />)}</>;
}

function InfoBox({ a }: { a: Article }) {
  const { lang, isBookmarked, toggleBookmark, showToast } = useApp();
  const saved = isBookmarked(a.id);
  const row = (Icon: typeof MapPin, label: string, children: React.ReactNode) => (
    <div className="flex gap-3 py-3.5 border-b border-line last:border-0">
      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-beige border border-line text-primary"><Icon size={16} /></span>
      <div className="min-w-0"><p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-accent">{label}</p><div className="mt-1 text-[13.5px] leading-relaxed text-ink/85">{children}</div></div>
    </div>
  );
  return (
    <div className="rounded-3xl border border-line bg-white shadow-card p-5 sm:p-6">
      <h2 className="font-sans text-[18px] font-bold text-primaryDark pb-4 border-b-2 border-primary">{t(lang, 'infoBox')}</h2>
      {row(MapPin, t(lang, 'address'), a.address)}
      {row(Clock, t(lang, 'openingHours'), loc(lang, a.openingHours))}
      {row(Ticket, t(lang, 'ticketPrice'), loc(lang, a.priceNote))}
      {row(CalendarDays, t(lang, 'schedule'), <>{loc(lang, a.schedule)}<span className="mt-1 block text-meta">{displayDates(a.dates, lang)}</span></>)}
      <div className="pt-4 space-y-2.5">
        <a href={a.mapsUrl} target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary text-white py-3 text-[13.5px] font-semibold hover:bg-accent transition-colors">
          <Compass size={16} /> {t(lang, 'viewMaps')} <ExternalLink size={13} />
        </a>
        <button onClick={() => { toggleBookmark(a.id); showToast(saved ? (lang === 'vi' ? 'Đã bỏ lưu địa điểm' : 'Removed') : t(lang, 'savedPlace')); }}
          className={`inline-flex w-full items-center justify-center gap-2 rounded-full border py-3 text-[13.5px] font-semibold transition-colors ${saved ? 'border-primary bg-primary/5 text-primary' : 'border-primary/30 bg-white text-primary hover:border-accent hover:text-accent'}`}>
          <Bookmark size={16} className={saved ? 'fill-primary' : ''} /> {saved ? t(lang, 'savedPlace') : t(lang, 'savePlace')}
        </button>
        {a.costType === 'co-ban-ve' && (
          <a href={a.sourceUrl || a.mapsUrl} target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primaryDark text-white py-3 text-[13.5px] font-semibold hover:bg-primaryAccessible transition-colors">
            <Ticket size={16} /> {lang === 'vi' ? 'Đặt vé / Đăng ký' : 'Book tickets / Register'} <ExternalLink size={13} />
          </a>
        )}
        {a.sourceUrl && a.costType !== 'co-ban-ve' && (
          <a href={a.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-line bg-beige py-3 text-[13px] font-semibold text-meta hover:text-primary transition-colors">
            {lang === 'vi' ? 'Vé / Nguồn chính thức' : 'Tickets / Official source'} <ExternalLink size={13} />
          </a>
        )}
      </div>
    </div>
  );
}

export default function ArticleDetail() {
  const { slug } = useParams();
  const { lang, store, openLightbox, showToast } = useApp();
  const a = store.articles.find((x) => x.slug === slug);

  if (!a) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-24 text-center">
        <p className="font-serif text-[40px] font-bold text-primary">404</p>
        <p className="mt-2 text-meta">{lang === 'vi' ? 'Không tìm thấy bài viết này. Địa điểm có thể đã được cập nhật.' : 'Article not found. It may have been updated.'}</p>
        <Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary text-white px-7 py-3 text-[14px] font-semibold hover:bg-accent transition-colors"><ArrowLeft size={16} /> {t(lang, 'backHome')}</Link>
      </main>
    );
  }

  const sections = a.articleSections || [];
  const notes = [t(lang, 'part1note'), t(lang, 'part2note'), t(lang, 'part3note'), t(lang, 'part4note')];
  const renderSection = (s: (typeof sections)[number], i: number) => (
    <section key={i} className="mb-10">
      <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-primary">{notes[i] || ''}</p>
      <h2 className="mt-2 font-brand text-[26px] sm:text-[30px] leading-tight font-normal text-primaryDark flex items-baseline gap-3"><span className="text-primary tabular text-[18px]">{String(i + 1).padStart(2, '0')}</span>{loc(lang, s.heading)}</h2>
      <div className="mt-4"><BodyParas paras={s.body} /></div>
      {s.caption && <p className="mt-1 text-[12px] italic text-meta flex items-center gap-1.5"><Camera size={12} className="text-primary shrink-0" />{s.caption}</p>}
    </section>
  );
  const related = store.articles.filter((x) => x.id !== a.id && (x.category === a.category || x.district === a.district)).slice(0, 3);
  const relatedFilled = related.length >= 3 ? related : [...related, ...store.articles.filter((x) => x.id !== a.id && !related.includes(x))].slice(0, 3);

  const copyLink = async () => {
    const url = window.location.href;
    try { await navigator.clipboard.writeText(url); }
    catch {
      const ta = document.createElement('textarea'); ta.value = url; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch {} ta.remove();
    }
    showToast(t(lang, 'copied'));
  };
  const fbShare = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`;

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 pb-20">
      <div className="py-5">
        <Link to="/" className="inline-flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-wider text-accent hover:text-primary transition-colors"><ArrowLeft size={15} /> {t(lang, 'backToList')}</Link>
      </div>

      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
        <div className="relative rounded-3xl overflow-hidden border border-line group cursor-pointer" onClick={() => openLightbox(a.gallery, 0, loc(lang, a.title))} title={t(lang, 'openLightbox')}>
          <SafeImage src={a.heroImage} alt={loc(lang, a.title)} ratioClass="aspect-[16/10] md:aspect-[21/9]" className="w-full h-full object-cover" />
          <div className="absolute left-4 top-4"><Badges a={a} /></div>
          <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-[#0D5107]/70 text-white backdrop-blur px-4 py-2 text-[12px] font-semibold"><Camera size={14} /> {t(lang, 'viewGallery')} ({a.gallery.length})</span>
        </div>

        <div className="mt-7 max-w-3xl">
          <h1 className="font-brand text-[34px] leading-[1.12] sm:text-[46px] font-normal text-primaryDark">{loc(lang, a.title)}</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-meta">{loc(lang, a.excerpt)}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-meta border-y border-line py-3.5">
            <span><b className="text-primaryDark">{lang === 'vi' ? 'Biên tập:' : 'Edited by:'}</b> {lang === 'vi' ? 'Chấm Toạ Độ' : 'Cham Toa Do'}</span>
            <span className="tabular">{t(lang, 'updated')}: {a.updatedAt}</span>
            <span className="inline-flex items-center gap-1.5"><MapPin size={13} className="text-accent" />{a.district}</span>
            <span className="tabular">{a.views.toLocaleString('vi-VN')} {lang === 'vi' ? 'lượt xem' : 'views'}</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <button onClick={() => openLightbox(a.gallery, 0, loc(lang, a.title))} className="inline-flex items-center gap-2 rounded-full bg-primary text-white px-5 py-2.5 text-[13px] font-semibold hover:bg-accent transition-colors"><Camera size={15} /> {t(lang, 'viewGallery')}</button>
            <button onClick={copyLink} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-[13px] font-semibold text-primary hover:border-accent transition-colors"><Link2 size={15} /> {t(lang, 'copyLink')}</button>
            <a href={fbShare} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-[13px] font-semibold text-primary hover:border-accent transition-colors"><Facebook size={15} /> {t(lang, 'share')}</a>
            <span onClick={(e) => e.stopPropagation()} className="inline-flex"><BookmarkBtn id={a.id} className="!rounded-full !w-auto px-4 gap-2 text-[13px] font-semibold" /></span>
          </div>
        </div>
      </motion.div>

      {/* mobile info box */}
      <div className="mt-8 lg:hidden"><InfoBox a={a} /></div>

      <div className="mt-10 grid lg:grid-cols-12 gap-10 items-start">
        <article className="lg:col-span-8 article-body max-w-none">
          {sections.slice(0, 2).map((s, i) => renderSection(s, i))}

          {/* inline gallery (images + videos) */}
          <div className="my-10">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {a.gallery.map((g, i) => {
                const isVid = isVideoMedia(g);
                if (isVid) {
                  return (
                    <figure key={i} className="col-span-2 md:col-span-3 rounded-2xl overflow-hidden border border-line bg-black">
                      <video
                        src={g.src}
                        poster={g.poster}
                        controls
                        playsInline
                        preload="metadata"
                        className="w-full max-h-[540px] object-contain bg-black"
                      />
                      {g.caption && (
                        <figcaption className="flex items-center gap-1.5 bg-white px-4 py-2.5 text-[12.5px] text-meta">
                          <Film size={13} className="text-primary shrink-0" />{g.caption}
                        </figcaption>
                      )}
                    </figure>
                  );
                }
                return (
                  <button key={i} onClick={() => openLightbox(a.gallery, i, loc(lang, a.title))} className="img-zoom group relative rounded-2xl overflow-hidden border border-line text-left" title={g.caption}>
                    <SafeImage src={g.src} alt={g.caption} ratioClass="aspect-[4/3]" className="w-full h-full object-cover" />
                    {i === 0 && g.caption && <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primaryDark/70 to-transparent text-white text-[12px] px-4 pb-3 pt-8">{g.caption}</span>}
                  </button>
                );
              })}
            </div>
            <p className="mt-2.5 text-[11.5px] text-meta italic flex items-center gap-1.5"><Share2 size={12} />{lang === 'vi' ? 'Nhấp vào ảnh để xem fullscreen, duyệt bằng phím ← → hoặc vuốt trên điện thoại.' : 'Click a photo for fullscreen; browse with ← → keys or swipe.'}</p>
          </div>

          {sections.slice(2, 3).map((s, i) => renderSection(s, i + 2))}
          {(a.visitorTips || []).length === 0 && sections.slice(3).map((s, i) => renderSection(s, i + 3))}

          {(a.visitorTips || []).length > 0 && (
            <div className="mb-10 rounded-3xl border border-sage/50 bg-beige2/60 p-5 sm:p-6">
              <h3 className="font-serif text-[18px] font-bold text-primaryDark">{t(lang, 'tipsTitle')}</h3>
              <ul className="mt-3 space-y-2.5">
                {a.visitorTips.map((tip, i) => (
                  <li key={i} className="flex gap-2.5 text-[14px] leading-relaxed text-ink/85">
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary inline-block" />
                    <span>{loc(lang, tip)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-4 rounded-3xl border border-line bg-white p-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-primary mr-1"><Tag size={13} /> {t(lang, 'tags')}</span>
            {a.tags.map((tag) => (
              <Link key={tag} to={`/?q=${encodeURIComponent(tag)}`} className="rounded-full bg-beige border border-line px-3.5 py-1.5 text-[12.5px] font-medium text-ink/80 hover:border-accent hover:text-primary transition-colors">{tag}</Link>
            ))}
            <a href={FB_URL} target="_blank" rel="noreferrer" className="ml-auto inline-flex items-center gap-2 text-[12.5px] font-bold text-primary hover:text-accent"><Facebook size={15} /> {t(lang, 'followFb')}</a>
          </div>
        </article>

        <aside className="hidden lg:block lg:col-span-4 sticky top-[190px]">
          <InfoBox a={a} />
        </aside>
      </div>

      <section className="mt-16">
        <h2 className="font-serif text-[26px] font-bold text-primary border-b-2 border-primary pb-3">{t(lang, 'related')}</h2>
        <div className="mt-7 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedFilled.map((r, i) => <ArticleCard key={r.id} a={r} density="medium" index={i} />)}
        </div>
      </section>
    </main>
  );
}
