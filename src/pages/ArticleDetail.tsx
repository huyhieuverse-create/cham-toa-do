import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Bookmark, Camera, Clock, ExternalLink, Facebook, Film, Link2, MapPin, MessageSquare, Send, Share2, Star, Tag, Ticket, CalendarDays, Compass } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { loc, t, FB_URL, displayDates } from '../i18n';
import { resolveAssetUrl, SafeImage } from '../components/Logo';
import { Badges, BookmarkBtn, ArticleCard } from '../components/Hero';
import { isVideoMedia } from '../services/mediaStorage';
import { addCommunityReview, addReviewComment, getArticleViews, recordArticleView, subscribeViews } from '../services/contentStore';
import type { Article, CommunityReview, ImageOrientation, LocalizedText, ReviewComment } from '../types';

function renderRich(text: string) {
  return text.split(/(\*\*[^*]+\*\*|__[^_\n]+__|\*[^*\n]+\*)/g).map((seg, i) => {
    if (seg.startsWith('**') && seg.endsWith('**')) return <strong key={i}>{seg.slice(2, -2)}</strong>;
    if (seg.startsWith('__') && seg.endsWith('__') && seg.length > 4) return <u key={i}>{seg.slice(2, -2)}</u>;
    if (seg.startsWith('*') && seg.endsWith('*') && seg.length > 2) return <em key={i}>{seg.slice(1, -1)}</em>;
    return seg;
  });
}
function Paragraphs({ text, onOpenImage }: { text: string; onOpenImage?: (src: string, caption: string) => void }) {
  return <>{text.split(/\n\s*\n/).filter(Boolean).map((p, i) => {
    const t = p.trim();
    const img = t.match(/^!\[([^\]]*)\]\((.+)\)$/s);
    if (img) {
      const cap = img[1].trim();
      const rawSrc = img[2].trim();
      return (
        <figure key={i} className="!my-7">
          <button
            type="button"
            onClick={() => onOpenImage?.(rawSrc, cap)}
            className="block w-full text-left group cursor-zoom-in rounded-3xl overflow-hidden border border-line bg-beige2"
            title={cap || undefined}
          >
            <SafeImage src={rawSrc} alt={cap} className="w-full max-h-[680px] object-contain bg-beige2 transition-transform duration-500 group-hover:scale-[1.01]" />
          </button>
          {cap && <figcaption className="mt-2.5 text-center text-[12.5px] italic text-meta leading-relaxed">{cap}</figcaption>}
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
function BodyParas({ paras, onOpenImage }: { paras: LocalizedText[]; onOpenImage?: (src: string, caption: string) => void }) {
  const { lang } = useApp();
  return <>{(paras || []).map((p, i) => <Paragraphs key={i} text={loc(lang, p)} onOpenImage={onOpenImage} />)}</>;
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
  const [viewCount, setViewCount] = useState(() => (slug ? getArticleViews(slug) : 0));
  const [heroNaturalOrientation, setHeroNaturalOrientation] = useState<Exclude<ImageOrientation, 'auto'>>('landscape');

  useEffect(() => {
    setHeroNaturalOrientation('landscape');
  }, [slug]);

  useEffect(() => {
    if (!slug) return;
    setViewCount(getArticleViews(slug));
    const unsub = subscribeViews(() => setViewCount(getArticleViews(slug)));
    if (a) {
      void recordArticleView(a.slug).then((n) => setViewCount(n));
    }
    return unsub;
  }, [slug, a?.slug]);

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
  const hasInlineImages = sections.some((s) => (s.body || []).some((p) => /^!\[/.test(loc(lang, p).trim())));
  const notes = [t(lang, 'part1note'), t(lang, 'part2note'), t(lang, 'part3note'), t(lang, 'part4note')];
  const openInlineImage = (rawSrc: string, caption: string) => {
    const idx = a.gallery.findIndex((g) => g.src === rawSrc);
    if (idx >= 0) openLightbox(a.gallery, idx, loc(lang, a.title));
    else openLightbox([{ src: rawSrc, caption }], 0, loc(lang, a.title));
  };
  const renderSection = (s: (typeof sections)[number], i: number) => (
    <section key={i} className="mb-10">
      {!hasInlineImages && notes[i] && <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-primary">{notes[i]}</p>}
      <h2 className={`${!hasInlineImages && notes[i] ? 'mt-2' : ''} font-brand text-[26px] sm:text-[30px] leading-tight font-normal text-primaryDark flex items-baseline gap-3`}>
        <span className="text-primary tabular text-[18px]">{String(i + 1).padStart(2, '0')}</span>
        {loc(lang, s.heading)}
      </h2>
      <div className="mt-4"><BodyParas paras={s.body} onOpenImage={openInlineImage} /></div>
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

  const galleryBlock = a.gallery.length > 0 ? (
    <div className="my-10">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 items-start">
        {a.gallery.map((g, i) => {
          const isVid = isVideoMedia(g);
          if (isVid) {
            return (
              <figure key={i} className="col-span-2 md:col-span-3 rounded-2xl overflow-hidden border border-line bg-black">
                <video
                  src={resolveAssetUrl(g.src)}
                  poster={g.poster ? resolveAssetUrl(g.poster) : undefined}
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
          const galRatio =
            g.orientation === 'portrait'
              ? 'aspect-[3/4]'
              : g.orientation === 'square'
                ? 'aspect-square'
                : 'aspect-[4/3]';
          return (
            <button key={i} onClick={() => openLightbox(a.gallery, i, loc(lang, a.title))} className="img-zoom group relative rounded-2xl overflow-hidden border border-line text-left" title={g.caption}>
              <SafeImage src={g.src} alt={g.caption} ratioClass={galRatio} className="w-full h-full object-cover" />
              {i === 0 && g.caption && <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primaryDark/70 to-transparent text-white text-[12px] px-4 pb-3 pt-8">{g.caption}</span>}
            </button>
          );
        })}
      </div>
      <p className="mt-2.5 text-[11.5px] text-meta italic flex items-center gap-1.5"><Share2 size={12} />{lang === 'vi' ? 'Nhấp vào ảnh để xem fullscreen, duyệt bằng phím ← → hoặc vuốt trên điện thoại.' : 'Click a photo for fullscreen; browse with ← → keys or swipe.'}</p>
    </div>
  ) : null;

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 pb-20">
      <div className="py-5">
        <Link to="/" className="inline-flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-wider text-accent hover:text-primary transition-colors"><ArrowLeft size={15} /> {t(lang, 'backToList')}</Link>
      </div>

      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
        {(() => {
          const effectiveOrientation =
            a.heroOrientation && a.heroOrientation !== 'auto'
              ? a.heroOrientation
              : heroNaturalOrientation;
          const handleHeroDims = ({ width, height }: { width: number; height: number }) => {
            const next: Exclude<ImageOrientation, 'auto'> =
              height > width * 1.05 ? 'portrait' : width > height * 1.05 ? 'landscape' : 'square';
            setHeroNaturalOrientation((prev) => (prev === next ? prev : next));
          };
          const isPortraitOrSquare = effectiveOrientation === 'portrait' || effectiveOrientation === 'square';
          return (
            <div
              className={`relative rounded-3xl overflow-hidden border border-line group cursor-pointer ${
                isPortraitOrSquare ? 'bg-beige2/80 py-3 sm:py-5 px-3 flex justify-center' : ''
              }`}
              onClick={() => openLightbox(a.gallery, 0, loc(lang, a.title))}
              title={t(lang, 'openLightbox')}
            >
              {isPortraitOrSquare ? (
                <SafeImage
                  key={a.slug}
                  src={a.heroImage}
                  alt={loc(lang, a.title)}
                  loading="eager"
                  onNaturalLoad={handleHeroDims}
                  className={`${
                    effectiveOrientation === 'portrait' ? 'max-h-[620px]' : 'max-h-[560px]'
                  } w-auto max-w-full rounded-2xl object-contain shadow-sm`}
                />
              ) : (
                <SafeImage
                  key={a.slug}
                  src={a.heroImage}
                  alt={loc(lang, a.title)}
                  loading="eager"
                  onNaturalLoad={handleHeroDims}
                  ratioClass="aspect-[16/10] md:aspect-[21/9]"
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute left-4 top-4"><Badges a={a} /></div>
              <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-[#0D5107]/70 text-white backdrop-blur px-4 py-2 text-[12px] font-semibold"><Camera size={14} /> {t(lang, 'viewGallery')} ({a.gallery.length})</span>
            </div>
          );
        })()}

        <div className="mt-7 max-w-3xl">
          <h1 className="font-brand text-[34px] leading-[1.12] sm:text-[46px] font-normal text-primaryDark">{loc(lang, a.title)}</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-meta">{loc(lang, a.excerpt)}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-meta border-y border-line py-3.5">
            <span><b className="text-primaryDark">{lang === 'vi' ? 'Biên tập:' : 'Edited by:'}</b> {lang === 'vi' ? 'Chấm Toạ Độ' : 'Cham Toa Do'}</span>
            <span className="tabular">{t(lang, 'updated')}: {a.updatedAt}</span>
            <span className="inline-flex items-center gap-1.5"><MapPin size={13} className="text-accent" />{a.district}</span>
            <span className="tabular">{viewCount.toLocaleString('vi-VN')} {lang === 'vi' ? 'lượt xem' : 'views'}</span>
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

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <article className="min-w-0 lg:col-span-8 article-body max-w-none">
          {hasInlineImages ? (
            <>
              {sections.map((s, i) => renderSection(s, i))}
              {galleryBlock}
            </>
          ) : (
            <>
              {sections.slice(0, 2).map((s, i) => renderSection(s, i))}
              {galleryBlock}
              {sections.slice(2).map((s, i) => renderSection(s, i + 2))}
            </>
          )}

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

          <ArticleReviewsSection article={a} />
        </article>

        <aside className="hidden lg:block lg:col-span-4 sticky top-[190px]">
          <InfoBox a={a} />
        </aside>
      </div>

      <section className="mt-16">
        <h2 className="font-serif text-[26px] font-bold text-primary border-b-2 border-primary pb-3">{t(lang, 'related')}</h2>
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedFilled.map((r, i) => <ArticleCard key={r.id} a={r} density="medium" index={i} />)}
        </div>
      </section>
    </main>
  );
}

function fmtReviewDate(iso: string, lang: string): string {
  try {
    return new Date(iso).toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  } catch {
    return iso;
  }
}

function ArticleReviewsSection({ article }: { article: Article }) {
  const { lang, store, showToast } = useApp();
  const titleVi = article.title.vi.trim().toLowerCase();
  const titleEn = article.title.en.trim().toLowerCase();
  const articleReviews = (store.reviews || []).filter(
    (r) =>
      r.articleSlug === article.slug ||
      r.placeName.trim().toLowerCase() === titleVi ||
      r.placeName.trim().toLowerCase() === titleEn,
  );
  const avgRating = articleReviews.length
    ? (articleReviews.reduce((acc, r) => acc + (r.rating || 5), 0) / articleReviews.length).toFixed(1)
    : null;

  const [rating, setRating] = useState(5);
  const [reviewerName, setReviewerName] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [replyOpenId, setReplyOpenId] = useState<string | null>(null);
  const [replyAuthor, setReplyAuthor] = useState('');
  const [replyText, setReplyText] = useState('');

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !content.trim()) {
      showToast(lang === 'vi' ? 'Vui lòng nhập tên và nội dung đánh giá' : 'Please enter your name and comment');
      return;
    }
    const review: CommunityReview = {
      id: 'rev-' + Date.now(),
      reviewerName: reviewerName.trim(),
      placeName: loc(lang, article.title),
      articleSlug: article.slug,
      rating,
      title: title.trim() || (lang === 'vi' ? `Cảm nhận về ${loc(lang, article.title)}` : `Thoughts on ${loc(lang, article.title)}`),
      content: content.trim(),
      createdAt: new Date().toISOString(),
      comments: [],
    };
    addCommunityReview(review);
    setReviewerName('');
    setTitle('');
    setContent('');
    setRating(5);
    showToast(lang === 'vi' ? 'Đã gửi đánh giá & bình luận của bạn!' : 'Your review & comment have been posted!');
  };

  const submitReply = (e: React.FormEvent, reviewId: string) => {
    e.preventDefault();
    if (!replyAuthor.trim() || !replyText.trim()) {
      showToast(lang === 'vi' ? 'Vui lòng nhập tên và nội dung bình luận' : 'Please enter your name and reply');
      return;
    }
    const comment: ReviewComment = {
      id: 'cmt-' + Date.now(),
      author: replyAuthor.trim(),
      text: replyText.trim(),
      createdAt: new Date().toISOString(),
    };
    addReviewComment(reviewId, comment);
    setReplyAuthor('');
    setReplyText('');
    setReplyOpenId(null);
    showToast(lang === 'vi' ? 'Đã gửi bình luận!' : 'Comment posted!');
  };

  const inp = 'w-full rounded-xl border border-line bg-beige/60 px-3.5 py-2.5 text-[14px] text-ink outline-none focus:border-primary focus:bg-white transition-colors';

  return (
    <section id="danh-gia" className="mt-10 rounded-3xl border border-line bg-white p-5 sm:p-7 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <h2 className="font-serif text-[23px] font-bold text-primaryDark flex items-center gap-2.5">
            <MessageSquare size={21} className="text-primaryAccessible" />
            {lang === 'vi' ? 'Đánh giá & Bình luận' : 'Reviews & Comments'}
          </h2>
          <p className="mt-1 text-[13px] text-meta flex flex-wrap items-center gap-2">
            {avgRating ? (
              <>
                <span className="inline-flex items-center gap-1 font-bold text-amber-700 tabular">
                  <Star size={14} className="fill-amber-400 text-amber-500" /> {avgRating}/5
                </span>
                <span>·</span>
              </>
            ) : null}
            <span className="tabular">
              {articleReviews.length} {lang === 'vi' ? 'lượt đánh giá' : 'reviews'}
            </span>
          </p>
        </div>
        <Link
          to="/review"
          className="inline-flex items-center gap-1.5 rounded-full border border-sage/70 bg-beige px-4 py-2 text-[12.5px] font-bold text-primaryDark hover:border-primary transition-colors"
        >
          {lang === 'vi' ? 'Xem tất cả đánh giá' : 'All reviews'} <ArrowRight size={13} />
        </Link>
      </div>

      {/* Inline review & comment form */}
      <form onSubmit={submitReview} className="mt-5 rounded-2xl border border-sage/50 bg-beige2/50 p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13.5px] font-bold text-primaryDark">
            {lang === 'vi' ? 'Chia sẻ đánh giá của bạn' : 'Share your review'}
          </p>
          <div className="inline-flex items-center gap-1" role="radiogroup" aria-label={lang === 'vi' ? 'Chấm điểm sao' : 'Star rating'}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setRating(n)}
                aria-label={`${n} ${lang === 'vi' ? 'sao' : 'stars'}`}
                className="p-0.5 transition-transform hover:scale-110"
              >
                <Star size={20} className={n <= rating ? 'fill-amber-400 text-amber-500' : 'text-line'} />
              </button>
            ))}
            <span className="ml-1.5 text-[12.5px] font-bold text-amber-700 tabular">{rating}/5</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            required
            value={reviewerName}
            onChange={(e) => setReviewerName(e.target.value)}
            placeholder={lang === 'vi' ? 'Tên của bạn *' : 'Your name *'}
            className={inp}
          />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={lang === 'vi' ? 'Tiêu đề ngắn (không bắt buộc)' : 'Short title (optional)'}
            className={inp}
          />
        </div>
        <textarea
          required
          rows={3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={lang === 'vi' ? 'Chia sẻ cảm nhận, trải nghiệm hoặc mẹo nhỏ cho người đi sau...' : 'Share your thoughts, experience or tips for future visitors...'}
          className={inp}
        />
        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-primaryAccessible text-white px-5 py-2.5 text-[13px] font-semibold hover:bg-primaryDark transition-colors"
          >
            <Send size={14} /> {lang === 'vi' ? 'Gửi đánh giá & bình luận' : 'Post review & comment'}
          </button>
        </div>
      </form>

      {/* Review list with threaded comments */}
      {articleReviews.length === 0 ? (
        <p className="mt-5 text-[13.5px] text-meta text-center py-4">
          {lang === 'vi'
            ? 'Chưa có đánh giá nào cho địa điểm này. Hãy là người đầu tiên để lại cảm nhận!'
            : 'No reviews for this place yet. Be the first to leave your thoughts!'}
        </p>
      ) : (
        <div className="mt-6 space-y-5">
          {articleReviews.map((rev) => {
            const comments = rev.comments || [];
            const isOpen = replyOpenId === rev.id;
            return (
              <div key={rev.id} className="rounded-2xl border border-line bg-beige/30 p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-beige2 border border-sage/60 font-serif font-bold text-primaryDark">
                      {(rev.reviewerName || 'U').trim().charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[14px] font-bold text-ink truncate">{rev.reviewerName}</p>
                      <p className="text-[11.5px] text-meta tabular">{fmtReviewDate(rev.createdAt, lang)}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-0.5 shrink-0" aria-label={`${rev.rating}/5`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} size={13} className={n <= rev.rating ? 'fill-amber-400 text-amber-500' : 'text-line'} />
                    ))}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-[16.5px] font-bold text-primaryDark break-words">{rev.title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-ink/90 whitespace-pre-line break-words">{rev.content}</p>

                {/* Replies */}
                {comments.length > 0 && (
                  <div className="mt-4 ml-2 pl-3.5 border-l-2 border-sage/70 space-y-2.5">
                    {comments.map((c) => (
                      <div key={c.id} className="rounded-xl bg-white border border-line px-3.5 py-2.5">
                        <div className="flex flex-wrap items-center gap-x-2 text-[12px]">
                          <span className="font-bold text-primaryDark">{c.author}</span>
                          <span className="text-meta tabular">{fmtReviewDate(c.createdAt, lang)}</span>
                        </div>
                        <p className="mt-1 text-[13.5px] text-ink/85 whitespace-pre-line break-words">{c.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-3 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setReplyOpenId(isOpen ? null : rev.id);
                      setReplyAuthor('');
                      setReplyText('');
                    }}
                    className="inline-flex items-center gap-1.5 text-[12px] font-bold text-primary hover:text-primaryDark transition-colors"
                  >
                    <MessageSquare size={13} />
                    {isOpen
                      ? (lang === 'vi' ? 'Huỷ trả lời' : 'Cancel reply')
                      : (lang === 'vi' ? `Bình luận / Trả lời${comments.length ? ` (${comments.length})` : ''}` : `Reply${comments.length ? ` (${comments.length})` : ''}`)}
                  </button>
                </div>

                {isOpen && (
                  <form onSubmit={(e) => submitReply(e, rev.id)} className="mt-3 ml-2 pl-3.5 border-l-2 border-primary/50 space-y-2.5">
                    <input
                      type="text"
                      required
                      value={replyAuthor}
                      onChange={(e) => setReplyAuthor(e.target.value)}
                      placeholder={lang === 'vi' ? 'Tên của bạn *' : 'Your name *'}
                      className={inp}
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        required
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder={lang === 'vi' ? 'Viết bình luận trả lời...' : 'Write a reply...'}
                        className={inp}
                      />
                      <button
                        type="submit"
                        className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-primaryAccessible text-white px-4 py-2 text-[13px] font-semibold hover:bg-primaryDark transition-colors"
                      >
                        <Send size={13} /> {lang === 'vi' ? 'Gửi' : 'Send'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
