import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CalendarDays, MapPin, MessageSquare, MessageSquareHeart, PenLine, Send, Star, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { loc } from '../i18n';
import { addCommunityReview, addReviewComment } from '../services/contentStore';
import type { CommunityReview, ReviewComment } from '../types';

function StarRow({ rating, size = 15 }: { rating: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating} / 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          className={n <= rating ? 'fill-amber-400 text-amber-500' : 'text-line'}
        />
      ))}
    </span>
  );
}

function fmtDate(iso: string, lang: string): string {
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

export default function ReviewsPage() {
  const { lang, store, showToast } = useApp();
  const reviews = store.reviews || [];

  const [selected, setSelected] = useState<CommunityReview | null>(null);
  const activeSelected = selected ? (reviews.find((r) => r.id === selected.id) || selected) : null;
  const [formOpen, setFormOpen] = useState(false);
  const [cmtAuthor, setCmtAuthor] = useState('');
  const [cmtText, setCmtText] = useState('');

  const [reviewerName, setReviewerName] = useState('');
  const [placeChoice, setPlaceChoice] = useState('');
  const [customPlace, setCustomPlace] = useState('');
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (!selected && !formOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelected(null);
        setFormOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected, formOpen]);

  const resetForm = () => {
    setReviewerName('');
    setPlaceChoice('');
    setCustomPlace('');
    setRating(5);
    setTitle('');
    setContent('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isCustom = placeChoice === '__custom__' || !placeChoice;
    const matched = !isCustom ? store.articles.find((a) => a.slug === placeChoice) : undefined;
    const placeName = matched ? loc(lang, matched.title) : customPlace.trim();
    if (!reviewerName.trim() || !placeName || !title.trim() || !content.trim()) {
      showToast(lang === 'vi' ? 'Vui lòng điền đầy đủ thông tin đánh giá' : 'Please fill in all required fields');
      return;
    }
    const review: CommunityReview = {
      id: 'rev-' + Date.now(),
      reviewerName: reviewerName.trim(),
      placeName,
      articleSlug: matched?.slug,
      rating,
      title: title.trim(),
      content: content.trim(),
      createdAt: new Date().toISOString(),
    };
    addCommunityReview(review);
    resetForm();
    setFormOpen(false);
    showToast(lang === 'vi' ? 'Cảm ơn bạn! Đánh giá đã được đăng lên trang Review / Đánh giá.' : 'Thank you! Your review has been posted.');
  };

  const inp = 'w-full rounded-xl border border-line bg-white px-4 py-2.5 text-[14px] outline-none focus:border-primary focus:ring-2 focus:ring-sage/40 transition';
  const lbl = 'mb-1.5 block text-[11.5px] font-bold uppercase tracking-wider text-primaryDark';

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 py-10 pb-20">
      <Link to="/?category=khac" className="mb-5 inline-flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-wider text-accent hover:text-primary transition-colors">
        <ArrowLeft size={15} /> {lang === 'vi' ? 'Quay lại mục Khác' : 'Back to Other'}
      </Link>

      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.28em] text-accent">
            <MessageSquareHeart size={14} /> {lang === 'vi' ? 'Review / Đánh giá' : 'Reviews & Ratings'}
          </p>
          <h1 className="mt-3 font-brand text-[36px] sm:text-[44px] leading-[1.05] font-normal text-primaryDark">
            {lang === 'vi' ? 'Review / Đánh giá' : 'Reviews & Ratings'}
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-meta">
            {lang === 'vi'
              ? 'Đọc chia sẻ thực tế từ cộng đồng và gửi đánh giá của riêng bạn về bảo tàng, triển lãm, sự kiện tại Hà Nội.'
              : 'Read honest community impressions and share your own review of Hanoi museums, exhibitions and events.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setFormOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-primaryAccessible text-white px-6 py-3 text-[13.5px] font-semibold hover:bg-primaryDark transition-colors shadow-card shrink-0"
        >
          <PenLine size={16} /> {lang === 'vi' ? 'Viết đánh giá' : 'Write a review'}
        </button>
      </div>

      {reviews.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-sage/70 bg-white px-6 py-16 text-center shadow-card">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-beige2 border border-sage/60 text-primaryAccessible">
            <MessageSquareHeart size={28} />
          </span>
          <h2 className="mt-5 font-serif text-[22px] font-bold text-primaryDark">
            {lang === 'vi' ? 'Chưa có bài đánh giá nào' : 'No reviews yet'}
          </h2>
          <p className="mt-2 max-w-md mx-auto text-[14.5px] leading-relaxed text-meta">
            {lang === 'vi'
              ? 'Hãy là người đầu tiên chia sẻ trải nghiệm của bạn về một địa điểm hoặc sự kiện văn hoá Hà Nội.'
              : 'Be the first to share your experience at a Hanoi cultural venue or event.'}
          </p>
          <button
            type="button"
            onClick={() => setFormOpen(true)}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primaryAccessible text-white px-6 py-3 text-[13.5px] font-semibold hover:bg-primaryDark transition-colors"
          >
            <PenLine size={16} /> {lang === 'vi' ? 'Viết đánh giá đầu tiên' : 'Write the first review'}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {reviews.map((rev, idx) => (
            <motion.button
              key={rev.id}
              type="button"
              onClick={() => setSelected(rev)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(idx * 0.04, 0.3), duration: 0.4 }}
              className="group text-left rounded-3xl border border-line bg-white p-5 sm:p-6 shadow-card hover:shadow-lift hover:border-sage transition-all flex flex-col w-full min-w-0"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-beige2 border border-sage/60 font-serif font-bold text-primaryDark">
                    {(rev.reviewerName || 'U').trim().charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[14px] font-bold text-ink truncate">{rev.reviewerName}</p>
                    <p className="text-[11.5px] text-meta inline-flex items-center gap-1 tabular">
                      <CalendarDays size={11} /> {fmtDate(rev.createdAt, lang)}
                    </p>
                  </div>
                </div>
                <StarRow rating={rev.rating} size={14} />
              </div>

              <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-beige border border-line px-3 py-1 text-[11.5px] font-semibold text-primaryDark max-w-full">
                <MapPin size={12} className="shrink-0 text-primary" />
                <span className="truncate">{rev.placeName}</span>
              </p>

              <h2 className="mt-3 font-serif text-[17.5px] leading-snug font-bold text-ink line-clamp-2 break-words">
                <span className="link-underline">{rev.title}</span>
              </h2>
              <p className="mt-2 text-[13.5px] leading-relaxed text-meta line-clamp-3 flex-1 break-words">
                {rev.content}
              </p>

              <span className="mt-4 inline-flex items-center justify-between gap-2 w-full">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-primary group-hover:text-primaryDark">
                  {lang === 'vi' ? 'Đọc chi tiết' : 'Read full review'}
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </span>
                {(rev.comments?.length || 0) > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-beige2 border border-sage/60 px-2.5 py-0.5 text-[11px] font-bold text-primaryDark tabular">
                    <MessageSquare size={11} /> {rev.comments!.length}
                  </span>
                )}
              </span>
            </motion.button>
          ))}
        </div>
      )}

      {/* Full Review Detail Modal */}
      <AnimatePresence>
        {activeSelected && (
          <div className="fixed inset-0 z-[72] flex items-end sm:items-center justify-center sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-primaryDark/50"
              onClick={() => setSelected(null)}
            />
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label={activeSelected.title}
              className="relative w-full max-w-[580px] max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white border border-line shadow-lift p-6 sm:p-7"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={lang === 'vi' ? 'Đóng' : 'Close'}
                className="absolute right-4 top-4 w-9 h-9 rounded-full border border-line bg-beige flex items-center justify-center text-primaryDark hover:border-primary"
              >
                <X size={17} />
              </button>

              <div className="flex items-center gap-3 pr-10">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-beige2 border border-sage/60 font-serif text-[17px] font-bold text-primaryDark">
                  {(activeSelected.reviewerName || 'U').trim().charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <p className="font-bold text-[15px] text-ink truncate">{activeSelected.reviewerName}</p>
                  <p className="text-[12px] text-meta tabular">{fmtDate(activeSelected.createdAt, lang)}</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <StarRow rating={activeSelected.rating} size={17} />
                <span className="text-[12.5px] font-bold text-amber-700 tabular">{activeSelected.rating}/5</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-beige border border-line px-3 py-1 text-[12px] font-semibold text-primaryDark">
                  <MapPin size={12} className="shrink-0 text-primary" />
                  {activeSelected.placeName}
                </span>
              </div>

              <h2 className="mt-4 font-serif text-[23px] leading-snug font-bold text-primaryDark break-words">
                {activeSelected.title}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/90 whitespace-pre-line break-words">
                {activeSelected.content}
              </p>

              {/* Comments thread inside review detail modal */}
              <div className="mt-6 border-t border-line pt-5">
                <h3 className="text-[13.5px] font-bold text-primaryDark flex items-center gap-1.5">
                  <MessageSquare size={15} className="text-primaryAccessible" />
                  {lang === 'vi' ? 'Bình luận' : 'Comments'}
                  <span className="text-meta font-semibold tabular">({activeSelected.comments?.length || 0})</span>
                </h3>

                {(activeSelected.comments?.length || 0) > 0 && (
                  <div className="mt-3 space-y-2.5">
                    {activeSelected.comments!.map((c) => (
                      <div key={c.id} className="rounded-xl border border-line bg-beige/60 px-3.5 py-2.5">
                        <div className="flex flex-wrap items-center gap-x-2 text-[12px]">
                          <span className="font-bold text-primaryDark">{c.author}</span>
                          <span className="text-meta tabular">{fmtDate(c.createdAt, lang)}</span>
                        </div>
                        <p className="mt-1 text-[13.5px] text-ink/85 whitespace-pre-line break-words">{c.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!cmtAuthor.trim() || !cmtText.trim()) {
                      showToast(lang === 'vi' ? 'Vui lòng nhập tên và bình luận' : 'Please enter name and comment');
                      return;
                    }
                    const comment: ReviewComment = {
                      id: 'cmt-' + Date.now(),
                      author: cmtAuthor.trim(),
                      text: cmtText.trim(),
                      createdAt: new Date().toISOString(),
                    };
                    addReviewComment(activeSelected.id, comment);
                    setCmtAuthor('');
                    setCmtText('');
                    showToast(lang === 'vi' ? 'Đã gửi bình luận!' : 'Comment posted!');
                  }}
                  className="mt-3 space-y-2"
                >
                  <input
                    type="text"
                    required
                    value={cmtAuthor}
                    onChange={(e) => setCmtAuthor(e.target.value)}
                    placeholder={lang === 'vi' ? 'Tên của bạn *' : 'Your name *'}
                    className="w-full rounded-xl border border-line bg-beige/50 px-3.5 py-2 text-[13.5px] text-ink outline-none focus:border-primary focus:bg-white"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      required
                      value={cmtText}
                      onChange={(e) => setCmtText(e.target.value)}
                      placeholder={lang === 'vi' ? 'Viết bình luận...' : 'Write a comment...'}
                      className="w-full rounded-xl border border-line bg-beige/50 px-3.5 py-2 text-[13.5px] text-ink outline-none focus:border-primary focus:bg-white"
                    />
                    <button
                      type="submit"
                      className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-primaryAccessible text-white px-4 py-2 text-[13px] font-semibold hover:bg-primaryDark transition-colors"
                    >
                      <Send size={13} /> {lang === 'vi' ? 'Gửi' : 'Send'}
                    </button>
                  </div>
                </form>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-line pt-4">
                {activeSelected.articleSlug && store.articles.some((a) => a.slug === activeSelected.articleSlug) && (
                  <Link
                    to={`/bai-viet/${activeSelected.articleSlug}`}
                    onClick={() => setSelected(null)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primaryAccessible text-white px-5 py-2.5 text-[13px] font-semibold hover:bg-primaryDark transition-colors"
                  >
                    {lang === 'vi' ? 'Xem địa điểm' : 'View place'} <ArrowRight size={14} />
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-line bg-beige px-5 py-2.5 text-[13px] font-semibold text-primaryDark hover:border-primary"
                >
                  {lang === 'vi' ? 'Đóng' : 'Close'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Submit Review Modal */}
      <AnimatePresence>
        {formOpen && (
          <div className="fixed inset-0 z-[72] flex items-end sm:items-center justify-center sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-primaryDark/50"
              onClick={() => setFormOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label={lang === 'vi' ? 'Gửi bài review' : 'Submit a review'}
              className="relative w-full max-w-[580px] max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-beige border border-line shadow-lift p-6 sm:p-7"
            >
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                aria-label={lang === 'vi' ? 'Đóng' : 'Close'}
                className="absolute right-4 top-4 w-9 h-9 rounded-full border border-line bg-white flex items-center justify-center text-primaryDark hover:border-primary"
              >
                <X size={17} />
              </button>

              <h2 className="font-serif text-[24px] font-bold text-primaryDark pr-8">
                {lang === 'vi' ? 'Gửi bài review' : 'Write a review'}
              </h2>
              <p className="mt-1 text-[13.5px] text-meta">
                {lang === 'vi'
                  ? 'Chia sẻ cảm nhận chân thực của bạn để cộng đồng có thêm góc nhìn hữu ích.'
                  : 'Share your genuine experience to help other visitors plan their trip.'}
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <label className="block">
                  <span className={lbl}>{lang === 'vi' ? 'Tên của bạn *' : 'Your name *'}</span>
                  <input
                    required
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder={lang === 'vi' ? 'Ví dụ: Lan Phương' : 'E.g. Alex Nguyen'}
                    className={inp}
                  />
                </label>

                <div>
                  <span className={lbl}>{lang === 'vi' ? 'Địa điểm / sự kiện đánh giá *' : 'Place / event reviewed *'}</span>
                  <select
                    value={placeChoice}
                    onChange={(e) => setPlaceChoice(e.target.value)}
                    className={inp}
                  >
                    <option value="">{lang === 'vi' ? '— Chọn hoặc tự nhập bên dưới —' : '— Select or enter below —'}</option>
                    {store.articles.map((a) => (
                      <option key={a.slug} value={a.slug}>{loc(lang, a.title)}</option>
                    ))}
                    <option value="__custom__">{lang === 'vi' ? 'Khác (tự nhập tên địa điểm / sự kiện)' : 'Other (enter custom name)'}</option>
                  </select>
                  {(!placeChoice || placeChoice === '__custom__') && (
                    <input
                      required={!placeChoice || placeChoice === '__custom__'}
                      value={customPlace}
                      onChange={(e) => setCustomPlace(e.target.value)}
                      placeholder={lang === 'vi' ? 'Nhập tên địa điểm / sự kiện…' : 'Enter venue or event name…'}
                      className={inp + ' mt-2.5'}
                    />
                  )}
                </div>

                <div>
                  <span className={lbl}>{lang === 'vi' ? 'Số sao đánh giá *' : 'Star rating *'}</span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRating(n)}
                        aria-label={`${n} sao`}
                        className="p-1 rounded-lg hover:bg-white transition-colors"
                      >
                        <Star
                          size={26}
                          className={n <= rating ? 'fill-amber-400 text-amber-500' : 'text-line'}
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-[13px] font-bold text-primaryDark tabular">{rating} / 5</span>
                  </div>
                </div>

                <label className="block">
                  <span className={lbl}>{lang === 'vi' ? 'Tiêu đề đánh giá *' : 'Review headline *'}</span>
                  <input
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={lang === 'vi' ? 'Tóm tắt cảm nhận ngắn gọn…' : 'Short summary of your visit…'}
                    className={inp}
                  />
                </label>

                <label className="block">
                  <span className={lbl}>{lang === 'vi' ? 'Nội dung trải nghiệm *' : 'Your review *'}</span>
                  <textarea
                    required
                    rows={5}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder={lang === 'vi' ? 'Không gian, thời điểm nên đi, điểm nhấn ấn tượng hoặc lưu ý cho mọi người…' : 'Atmosphere, best time to go, highlights and tips for others…'}
                    className={inp}
                  />
                </label>

                <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setFormOpen(false)}
                    className="rounded-full border border-line bg-white px-5 py-2.5 text-[13px] font-semibold text-meta hover:text-primaryDark"
                  >
                    {lang === 'vi' ? 'Huỷ' : 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-primaryAccessible text-white px-6 py-2.5 text-[13.5px] font-semibold hover:bg-primaryDark transition-colors"
                  >
                    <Send size={15} /> {lang === 'vi' ? 'Đăng đánh giá' : 'Post review'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
