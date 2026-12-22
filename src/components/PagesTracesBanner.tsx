import { ArrowUpRight, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PAGES_TRACES_URL } from '../i18n';

export default function PagesTracesBanner({ className = '' }: { className?: string }) {
  const { lang } = useApp();

  const landmarkLabel =
    lang === 'vi'
      ? 'Giới thiệu Pages & Traces — Nhật ký theo mùa'
      : 'Featured: Pages & Traces — Seasonal Diary';

  const eyebrowText = lang === 'vi' ? 'Nhật ký theo mùa' : 'Seasonal Diary';
  const subtitle =
    lang === 'vi'
      ? 'Lưu giữ từng chuyến đi, bảo tàng và khoảnh khắc bốn mùa trong không gian nhật ký số của riêng bạn.'
      : 'Keep every museum visit, rainy afternoon and seasonal memory in your own interactive digital journal.';
  const ctaLabel = lang === 'vi' ? 'Khám phá Pages & Traces' : 'Explore Pages & Traces';
  const newTabHint = lang === 'vi' ? 'mở trong tab mới' : 'opens in a new tab';

  return (
    <aside aria-label={landmarkLabel} className={className}>
      <a
        href={PAGES_TRACES_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block overflow-hidden rounded-[26px] sm:rounded-[30px] border border-sage/35 bg-gradient-to-br from-[#0D3B14] via-[#124A1B] to-[#1D5C34] text-[#F5F8EC] shadow-[0_18px_46px_-14px_rgba(13,81,7,0.34)] transition-shadow duration-300 hover:shadow-[0_24px_56px_-14px_rgba(13,81,7,0.44)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-primary focus-visible:outline-offset-[4px]"
      >
        {/* Decorative atmosphere */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(245,248,236,0.14)_0%,transparent_70%)]" />
          <div className="absolute -bottom-28 right-1/4 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(146,207,131,0.2)_0%,transparent_70%)]" />
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-sage/20" />
          <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-[#F5F8EC]/10" />
        </div>

        <article className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8 px-6 py-7 sm:px-9 sm:py-9 lg:px-11 lg:py-10">
          {/* Left column: Copy & CTA */}
          <div className="lg:col-span-7 min-w-0">
            <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-sage/40 bg-white/10 px-3 sm:px-3.5 py-1 text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[#E6F4DF] backdrop-blur-sm">
              <BookOpen size={13} className="shrink-0 text-sage" aria-hidden="true" />
              <span lang="en" className="whitespace-nowrap">PAGES &amp; TRACES</span>
              <span className="hidden sm:inline-block h-1 w-1 rounded-full bg-sage" aria-hidden="true" />
              <span className="whitespace-nowrap">{eyebrowText}</span>
            </span>

            <p
              lang="en"
              className="mt-3.5 font-brand text-[28px] sm:text-[38px] lg:text-[44px] leading-[1.08] tracking-[0.02em] text-[#F5F8EC]"
            >
              Make your own seasonal diary today!
            </p>

            <p className="mt-3 max-w-xl text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#E2EED8]">
              {subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F5F8EC] px-6 py-2.5 text-[14px] font-bold text-[#0D5107] shadow-sm transition-colors duration-200 group-hover:bg-sage group-hover:text-[#0D5107]">
                <span>{ctaLabel}</span>
                <ArrowUpRight
                  size={17}
                  className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span className="sr-only"> ({newTabHint})</span>
              </span>

              <span
                lang="en"
                className="text-[12.5px] font-medium text-[#D9E5C4]/90 underline decoration-sage/50 underline-offset-4 transition-colors duration-200 group-hover:text-white"
              >
                pages-and-traces.pages.dev
              </span>
            </div>
          </div>

          {/* Right column: Decorative miniature seasonal diary vignette */}
          <div aria-hidden="true" className="hidden md:flex lg:col-span-5 items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px] pt-3 pb-2 pr-2">
              {/* Back tilted card */}
              <div className="absolute inset-0 -translate-x-2 translate-y-1 -rotate-3 rounded-2xl border border-sage/30 bg-[#1B4F28]/60 p-4 backdrop-blur-sm">
                <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#D9E5C4]/80">
                  04 SEASONS · ARCHIVE
                </p>
              </div>

              {/* Front main journal sheet */}
              <div className="relative rotate-[1.5deg] rounded-2xl border border-white/80 bg-[#F6F8F7] p-5 text-[#1B2226] shadow-[0_20px_40px_-14px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:-translate-y-1">
                <div className="flex items-center justify-between gap-2 border-b border-[#DFE6E2] pb-2.5">
                  <span className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#54615D]">
                    EDITION 01
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#92CF83]" />
                    <span className="h-2 w-2 rounded-full bg-[#E6B86A]" />
                    <span className="h-2 w-2 rounded-full bg-[#C87D55]" />
                    <span className="h-2 w-2 rounded-full bg-[#9EB6D4]" />
                  </div>
                </div>

                <div className="mt-3.5 text-[22px] leading-none tracking-[-0.01em]">
                  <span className="font-bold text-[#1B2226]">Pages </span>
                  <span className="italic font-medium text-[#4F7564]">&amp; Traces.</span>
                </div>

                <div className="mt-4 grid grid-cols-12 gap-3.5 items-center">
                  {/* Seasonal arch / polaroid frame */}
                  <div className="col-span-5 aspect-[4/5] rounded-t-full rounded-b-lg border border-white bg-gradient-to-br from-[#B8D8C6] via-[#E7E3D8] to-[#E7C6D2] p-2 shadow-inner flex flex-col justify-between">
                    <div className="flex justify-end">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#F6F8F7]/80" />
                    </div>
                    <div className="space-y-1">
                      <span className="block h-1 w-2/3 rounded-full bg-[#354959]/25" />
                      <span className="block h-1 w-1/2 rounded-full bg-[#354959]/[0.18]" />
                    </div>
                  </div>

                  {/* Typographic skeleton & season pill */}
                  <div className="col-span-7 space-y-2.5">
                    <span className="block h-2 w-11/12 rounded-full bg-[#1B2226]/[0.16]" />
                    <span className="block h-2 w-4/5 rounded-full bg-[#1B2226]/[0.11]" />
                    <span className="block h-2 w-3/5 rounded-full bg-[#5F8473]/[0.32]" />

                    <div className="pt-1.5">
                      <span className="inline-block whitespace-nowrap rounded-full border border-[#5F8473]/25 bg-[#ECF0EE] px-2 py-0.5 text-[8px] font-semibold tracking-[0.02em] text-[#3A4643]">
                        Spring · Summer · Autumn · Winter
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </a>
    </aside>
  );
}
