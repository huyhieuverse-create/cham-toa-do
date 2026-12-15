# CHẤM TOẠ ĐỘ — Bản đồ bảo tàng & trải nghiệm văn hoá Hà Nội

Official web application for **CHẤM TOẠ ĐỘ**: a digital cultural tourism handbook for Hanoi —
aggregating the capital's museums, exhibitions, workshops and cultural events.
Brand identity [CTĐ26] BND: leaf green `#328E1F` / deep forest `#0D5107` on warm cream `#F5F8EC`;
DFVN Le Petit Cochon display font for headlines, Be Vietnam Pro body, full VI/EN.

Categories: `bao-tang` | `trien-lam-workshop` | `su-kien-van-hoa` | `khac`;
time: `dang-dien-ra` | `sap-dien-ra` | `mo-quanh-nam`; cost: `mien-phi` | `co-ban-ve`.
Events render on the Google Calendar-style section (`#su-kien`) from `startDate`/`endDate`.
Articles use the full schema in `src/types.ts` (`articleSections[]`, `visitorTips[]`,
`heroImage`, `priceNote`, `openingHours`); legacy saves migrate automatically in
`src/services/contentStore.ts`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build → dist/
npm run preview  # preview the production build
```

> Windows PowerShell: if `npm.ps1` is blocked by execution policy, use `npm.cmd …`
> (or run in cmd/terminal where Node is on PATH).

## Admin

- URL: `/admin`
- **Demo password: `chamtoado2026`**
  (defined as `ADMIN_PASSWORD` in `src/pages/Admin.tsx` — change before production.
  This is a client-side demo gate only; real auth must be server-side, e.g. Supabase Auth.)

Admin features: full CRUD for articles & photo essays (bilingual fields, 4-part body,
gallery add/reorder/caption, image URL or upload with client-side compression),
Fanpage Feed CRUD (image URL/upload, VI/EN captions, time/likes/link, reorder),
Homepage & Interface settings (hero headline/subtitle/CTAs, “Đáng đi tuần này” title
and its 3 picked articles, Hero featured story, section titles/subtitles for
Photo Essays & Fanpage, footer brand blurb — all VI/EN),
top announcement-bar manager (enable/disable, VI/EN text, target URL),
JSON Export / Import, Reset to Seed Data, quick stats, and the reader
event-submission inbox (saved locally by the “Gửi sự kiện” form).

### Public link, admin link & visitor contributions

- **Public site:** https://huyhieuverse-create.github.io/cham-toa-do/
- **Admin:** https://huyhieuverse-create.github.io/cham-toa-do/admin
  (demo password `chamtoado2026` in local mode; Supabase Auth email/password in cloud mode)
- **Visitor contributions:** anyone can open “Gửi sự kiện / Liên hệ” → tab
  **“Đóng góp bài viết”** and submit an article. Submissions land in the admin
  **“Chờ duyệt” (Review queue)** tab: the editor can preview, edit in the CMS editor,
  then **Approve & publish** (or reject). Approved articles appear on the public site.

### Shared cloud mode (Supabase) — makes edits & the review queue work for everyone

Without a backend, each browser keeps its own localStorage copy, so edits made on one
machine are not visible on another. To switch on shared data (free tier is enough):

1. Create a free project at https://supabase.com (takes ~2 minutes).
2. In the project: **SQL Editor** → paste/run `supabase/schema.sql`.
3. **Authentication → Users → Add user**: create the admin email + password.
4. **Project Settings → API**: copy the **Project URL** and **anon/public key**.
5. Rebuild with those values and redeploy the `gh-pages` branch:
   ```bash
   VITE_BASE=/cham-toa-do/ VITE_SUPABASE_URL=https://<ref>.supabase.co \
   VITE_SUPABASE_ANON_KEY=<anon-key> npm run build
   cp dist/index.html dist/404.html   # (PowerShell: Copy-Item dist/index.html dist/404.html)
   ```
   The anon key is designed to be public — Row Level Security in `schema.sql` allows
   public reads and submission inserts, but only a signed-in admin can write articles
   or change submission status. In cloud mode `/admin` signs in with the Supabase
   Auth account from step 3, the first sign-in uploads the current content, and
   visitor submissions arrive in the shared review queue on every device.
Old localStorage saves are migrated automatically (missing settings sections
are filled with defaults; your edits are kept).

## Architecture

```
src/
  main.tsx                 BrowserRouter entry
  App.tsx                  Shell: preloader, header/footer, routes, toast, overlays
  types.ts                 Article / PhotoEssay / FanPost / Announcement / StoreData
  i18n.ts                  Single-source VI/EN dictionary + label maps
  context/AppContext.tsx   Lang, bookmarks, toast, lightbox, drawers/modals, store tick
  services/contentStore.ts ★ Persistence boundary (localStorage today)
  data/seed.ts             18 Hanoi articles, 6 photo essays, 8 fanpage posts
  components/
    Logo.tsx               SVG LogoMark + Wordmark + SafeImage (graceful fallback)
    Preloader.tsx          Curtain-reveal loader (once per session, reduced-motion safe)
    Header.tsx             Header + dismissible AnnouncementBar
    Hero.tsx               Editorial hero + Badges/BookmarkBtn/ArticleCard (3 densities)
    FilterBar.tsx          Sticky search + multi-criteria chips + sort + density switch
    PhotoSections.tsx      Bộ ảnh & Góc nhìn + Fanpage Quick Visual Feed
    Lightbox.tsx           Fullscreen gallery (keyboard, swipe, counter, captions)
    Bookmarks.tsx          Saved places drawer
    Footer.tsx             Event submission modal + Footer
  pages/
    Home.tsx               Hero + listing + filters/density/sort/load-more
    ArticleDetail.tsx      Cover, sticky info box, 4-part body, gallery, tags, related
    PhotoGalleryPage.tsx   /bo-anh index + per-essay visual story view
    Admin.tsx              /admin gated panel
public/
  favicon.svg              (kept as fallback; site favicon now uses the brand PNG below)
  assets/brand/            Brand assets downloaded from Google Drive:
                           logo-mau-ctd.png (colour lockup — header, preloader, favicon, OG image;
                           downscaled in place to 1000px for web),
                           logo-trang-ctd.png (white lockup — footer on primary blue),
                           logo-den-ctd.png (black lockup — available for light print/UI use),
                           DFVN-LePetitCochon.otf (brand display font — first in the serif/brand
                           stacks via @font-face in src/index.css; glyphs the font lacks fall back
                           to Playfair Display),
                           cover-ctd.png (visual reference only, ~15 MB — intentionally NOT embedded)
  _redirects               Netlify/Cloudflare Pages SPA fallback → /index.html 200
```

### Swapping the data layer later (Supabase / Firebase)

All reads/writes go through `src/services/contentStore.ts` (`getStore`, `upsertArticle`,
`deleteArticle`, `upsertEssay`, `deleteEssay`, `setAnnouncement`, `exportJSON`/`importJSON`).
Replace the localStorage internals with Supabase/Firebase calls behind the same API and
subscribe pattern — no UI component changes needed.

### SPA fallback for static hosting

- Netlify / Cloudflare Pages: `public/_redirects` (`/* /index.html 200`) is copied to `dist/`.
- Any other static host: rewrite all paths to `/index.html`.

## Notes

- Light mode only; no background audio/SFX, per brand spec.
- Fanpage: https://www.facebook.com/profile.php?id=61582685186613
- Preloader plays once per browser session (`sessionStorage`), scroll-locked while
  counting, splits into curtains and scales the hero 1.04 → 1.0.
- Images are real photos (`object-cover`, hover zoom 1.03×). If a remote URL fails,
  `SafeImage` falls back to a branded blue gradient + coordinate mark.
