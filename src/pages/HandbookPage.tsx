import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ArticleCard } from '../components/Hero';

const strip = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

export default function HandbookPage() {
  const { lang, store } = useApp();
  const [query, setQuery] = useState('');

  // Migrated from the bottom of the "Khác" tab (`category === 'khac'`)
  const items = useMemo(() => {
    const base = store.articles.filter((a) => a.category === 'khac');
    const q = strip(query.trim());
    if (!q) return base;
    return base.filter((a) => {
      const hay = strip([a.title.vi, a.title.en, a.excerpt.vi, a.excerpt.en, a.district, a.address, ...a.tags].join(' '));
      return q.split(/\s+/).every((w) => hay.includes(w));
    });
  }, [store.articles, query]);

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 py-10 pb-20">
      <Link to="/?category=khac" className="mb-5 inline-flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-wider text-accent hover:text-primary transition-colors">
        <ArrowLeft size={15} /> {lang === 'vi' ? 'Quay lại mục Khác' : 'Back to Other'}
      </Link>

      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.28em] text-accent">
            <BookOpen size={14} /> {lang === 'vi' ? 'Cẩm nang' : 'City Guides'}
          </p>
          <h1 className="mt-3 font-brand text-[36px] sm:text-[44px] leading-[1.05] font-normal text-primaryDark">
            {lang === 'vi' ? 'Cẩm nang' : 'City Guides'}
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-meta">
            {lang === 'vi'
              ? 'Tổng hợp không gian sáng tạo, điểm hẹn sách nghệ thuật và kinh nghiệm tham quan thực tế tại Thủ đô.'
              : 'Creative hubs, art bookshops and practical cultural guides around Hanoi.'}
          </p>
        </div>

        <label className="relative w-full sm:w-[290px]">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-meta" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'vi' ? 'Tìm trong Cẩm nang…' : 'Search guides…'}
            className="w-full rounded-full border border-line bg-white pl-10 pr-9 py-2.5 text-[13.5px] outline-none focus:border-primary focus:ring-2 focus:ring-sage/40 transition"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={lang === 'vi' ? 'Xoá tìm kiếm' : 'Clear search'}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-meta hover:text-primaryDark"
            >
              <X size={15} />
            </button>
          )}
        </label>
      </div>

      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-sage/70 bg-white px-6 py-16 text-center shadow-card">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-beige2 border border-sage/60 text-primaryAccessible">
            <BookOpen size={28} />
          </span>
          <h2 className="mt-5 font-serif text-[22px] font-bold text-primaryDark">
            {query
              ? (lang === 'vi' ? 'Không tìm thấy bài cẩm nang phù hợp' : 'No matching guides found')
              : (lang === 'vi' ? 'Nội dung Cẩm nang đang được cập nhật' : 'Guides are being updated')}
          </h2>
          <p className="mt-2 max-w-md mx-auto text-[14.5px] leading-relaxed text-meta">
            {query
              ? (lang === 'vi' ? 'Thử xoá từ khoá tìm kiếm để xem toàn bộ danh sách.' : 'Try clearing your search term to see all guides.')
              : (lang === 'vi' ? 'Các bài viết Cẩm nang mới sẽ được đội ngũ Chấm Toạ Độ đăng tải sớm.' : 'New city guide articles will be published soon.')}
          </p>
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-6 rounded-full bg-primaryAccessible text-white px-6 py-2.5 text-[13.5px] font-semibold hover:bg-primaryDark transition-colors"
            >
              {lang === 'vi' ? 'Xoá tìm kiếm' : 'Clear search'}
            </button>
          ) : (
            <Link
              to="/?category=khac"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primaryAccessible text-white px-6 py-3 text-[13.5px] font-semibold hover:bg-primaryDark transition-colors"
            >
              <ArrowLeft size={16} /> {lang === 'vi' ? 'Quay lại mục Khác' : 'Back to Other'}
            </Link>
          )}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((a, i) => (
            <ArticleCard key={a.id} a={a} density="medium" index={i} />
          ))}
        </div>
      )}
    </main>
  );
}
