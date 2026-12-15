# HANDOFF — CHẤM TOẠ ĐỘ (resume point)

> Cập nhật: 15/12/2026 · Dự án: `C:\Users\Admin\Desktop\cham-toa-do`
> Đọc file này đầu tiên khi resume. Trạng thái: **web đã live công khai**, đang ở chế độ dữ liệu local (chưa nối Supabase).

---

## 1. Link đang chạy

| | |
|---|---|
| **Web công khai** | https://huyhieuverse-create.github.io/cham-toa-do/ |
| **Admin** | https://huyhieuverse-create.github.io/cham-toa-do/admin |
| **Local dev** | http://localhost:5173/ (chạy `npm run dev`) |
| **Repo** | https://github.com/huyhieuverse-create/cham-toa-do (public, nhánh `main` = source, nhánh `gh-pages` = bản build) |
| **GitHub account** | `huyhieuverse-create` (gh CLI đã đăng nhập sẵn trên máy này) |
| **Fanpage** | https://www.facebook.com/profile.php?id=61582685186613 |
| **Email / địa chỉ** | chamtoado.ajc@gmail.com · 36 Xuân Thủy, Dịch Vọng Hậu, Cầu Giấy, Hà Nội |

**Mật khẩu Admin (chế độ local/demo):** `chamtoado2026`
— định nghĩa ở `ADMIN_PASSWORD` trong `src/pages/Admin.tsx`, ghi trong README. Chỉ là cổng demo phía client; khi bật Supabase sẽ đăng nhập bằng tài khoản Auth thật.

## 2. Chạy & deploy (Windows PowerShell)

Máy này không có Node trong PATH mặc định của phiên PowerShell cũ — dùng:

```powershell
$env:PATH = "C:\Program Files\nodejs;" + $env:PATH
npm.cmd install        # lần đầu
npm.cmd run dev        # http://localhost:5173
npm.cmd run build      # kiểm tra TS + build production (base '/')
```

**Deploy GitHub Pages** (đã cấu hình base-path an toàn, SPA fallback bằng `404.html`):

```powershell
$env:PATH = "C:\Program Files\nodejs;" + $env:PATH
$env:VITE_BASE = '/cham-toa-do/'
npm.cmd run build
Copy-Item dist\index.html dist\404.html -Force
Remove-Item dist\assets\brand\cover-ctd.png -Force   # file tham chiếu 15MB, không deploy
# commit + push main, rồi đẩy dist lên nhánh gh-pages (thư mục clone tạm: $env:TEMP\ctd-pages-deploy)
```

Lưu ý: nếu thấy web còn màu cũ/navy, đó là **cache trình duyệt hoặc server dev cũ giữ config cũ** — hard-refresh (Ctrl+F5) và/hoặc khởi động lại dev server. Đã từng gặp: dev server cũ cache `tailwind.config.js` (primary xanh dương đậm) khiến giao diện vẫn xanh dương dù code đã đổi.

## 3. Kiến trúc (đọc nhanh)

```
src/
  main.tsx                 BrowserRouter (basename = BASE_URL) — chạy cả ở '/' lẫn '/cham-toa-do/'
  App.tsx                  Shell: preloader, header/footer, routes, toast, toast; cuộn lên đầu trang mỗi khi đổi route
  types.ts                 Schema bài viết (xem mục 4), ExploreSignal dùng cho điều hướng header→trang chủ
  i18n.ts                  Từ điển VI/EN + nhãn taxonomy + displayDates() dịch chuỗi ngày tháng
  context/AppContext.tsx   Ngôn ngữ, bookmarks, lightbox, drawer/modal (loại trừ lẫn nhau), auth cloud, toast
  services/contentStore.ts ★ Điểm lưu trữ duy nhất: localStorage + migrate dữ liệu cũ + hooks Supabase (push/pull)
  services/supabase.ts     Adapter REST Supabase (chỉ kích hoạt khi có VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY)
  services/richText.ts     Gộp/tách khối soạn 1 mạch <-> articleSections[] (H2 = mục, ![chú thích](ảnh) = ảnh giữa bài)
  data/seed.ts             18 bài mẫu + 6 bộ ảnh + 8 bài fanpage + settings mặc định (ASSET TODO ở đầu file)
  data/geo.ts              Toạ độ 18 địa điểm + tâm quận (fallback bản đồ)
  components/
    Logo.tsx               Wordmark logo ảnh thật (màu/trắng) + fallback SVG; SafeImage (ảnh lỗi → gradient brand)
    Preloader.tsx          Curtain reveal, đếm 1–100%, chạy 1 lần/session, tôn trọng reduced-motion
    Header.tsx             Nav 5 mục + thanh thông báo (link #nội bộ chạy đúng từ trang con)
    Hero.tsx               Hero biên tập + Badges (bấm được để lọc) + ArticleCard 3 mật độ (Thưa/Vừa/Dày)
    FilterBar.tsx          Hàng dính gọn 1 hàng: tìm kiếm + sort + density + nút Bộ lọc (N); panel desktop / bottom-sheet mobile
    EventsCalendar.tsx     Lịch tháng/tuần/danh sách, popover hover, bấm ngày xem sự kiện, dải triển lãm dài ngày, lọc quận/chi phí tại chỗ
    MapView.tsx            Leaflet lazy-load, tile CARTO sáng, ghim màu theo danh mục, đồng bộ 2 chiều với danh sách thẻ
    RichTextBlock.tsx      Khối soạn duy nhất: B/I, H2/H3, danh sách, đoạn mới, chèn ảnh URL/tải lên, Xem trước
    PhotoSections.tsx      Mục Bộ ảnh & Góc nhìn + dải Fanpage
    Lightbox.tsx           Portal z-100 nền xanh rừng đậm, phím ←/→/Esc, vuốt, counter + caption
    Bookmarks.tsx          Ngăn kéo Đã lưu: thẻ đầy đủ, bỏ lưu từng mục, “Lên kế hoạch cuối tuần” nhóm theo quận + mở Lịch
    Footer.tsx             Footer xanh rừng + modal Gửi sự kiện (2 tab: sự kiện / đóng góp bài viết)
  pages/
    Home.tsx               Hero + danh sách/lọc/bản đồ + Lịch sự kiện + Bộ ảnh + Fanpage
    ArticleDetail.tsx      Bài đầy đủ: hero, 4 mục (từ articleSections), ảnh inline, Visitor Tips, hộp Toạ độ & Thông tin, nút Đặt vé, bài liên quan
    PhotoGalleryPage.tsx   /bo-anh: lưới bộ ảnh → xem từng bộ ảnh toàn màn hình
    ArticleEditor.tsx      CMS sửa bài: thanh công cụ, cột chính (tiêu đề/ảnh bìa/khối nội dung/gallery lưới), cột phụ (xuất bản/thông tin/tags/tips)
    Admin.tsx              /admin: Bài viết · Chờ duyệt · Bộ ảnh · Fanpage Feed · Trang chủ & Giao diện · Thanh thông báo · Dữ liệu
public/assets/brand/       logo-mau-ctd.png (đã thu nhỏ 1000px), logo-trang-ctd.png, logo-den-ctd.png,
                           DFVN-LePetitCochon.otf, cover-ctd.png (tham chiếu ~15MB, LOẠI khỏi dist khi deploy)
supabase/schema.sql        SQL tạo bảng site_store + submissions + RLS (chạy 1 lần khi bật cloud)
```

## 4. Schema dữ liệu & taxonomy (đã chốt)

- Category (key): `bao-tang` · `trien-lam-workshop` · `su-kien-van-hoa` · `khac`
  → nhãn “Bảo tàng / Triển lãm - Workshop / Sự kiện văn hoá / Khác”. Map dữ liệu cũ tự động trong migration ở `contentStore.ts`.
- Time: `dang-dien-ra` · `sap-dien-ra` · `mo-quanh-nam` (bỏ hẳn nhãn cũ “Cuối tuần này” khỏi UI).
- Cost: `mien-phi` · `co-ban-ve` (luôn hiện badge cả 2 trường hợp).
- Article fields chính: `id, slug, title/excerpt (VI/EN), category, timeStatus, startDate, endDate (ISO|null), costType, priceNote, district, address, lat/lng, openingHours, dates, schedule, heroImage, gallery[], articleSections[] {heading, body[], caption?}, visitorTips[], tags, author, views, featured, mapsUrl, sourceUrl`.
- Soạn bài: **một khối văn bản duy nhất** (`## ` = tiêu đề mục, `### ` = tiêu đề phụ, `**đậm**`, `*nghiêng*`, `•` danh sách, `![chú thích](ảnh)` = ảnh giữa bài). Lưu sẽ tự tách lại thành `articleSections`. Bài cũ mở lên tự gộp 4 phần thành 1 khối.
- Dữ liệu cũ lưu ở trình duyệt (localStorage key `chamtoado.store.v1`) tự migrate khi mở web — bản sửa của người dùng được giữ nguyên.

## 5. Brand guardrails đang áp dụng (đừng phá)

- Màu: primary accessible **`#1F6B12`** (nút/chip/badge nền, chữ trắng đạt AA), leaf `#328E1F` chỉ trang trí, xanh rừng `#0D5107`, sage `#92CF83`, kem `#F5F8EC/#F4F8E8`, charcoal `#1F291F/#4A594A`, viền `#D9E5C4`. Token tập trung ở `tailwind.config.js`.
- Font: **DFVN Le Petit Cochon** chỉ cho tiêu đề lớn ≥24px (hero, H1/H2 mục, tiêu đề bài chi tiết…); tiêu đề nhỏ/UI dùng Be Vietnam Pro đậm. (`font-serif` trong code cố ý map sang sans cho UI nhỏ; `font-brand` là font hiển thị.)
- Viết thống nhất **“Toạ độ”** (có dấu ạ) khắp UI. Không còn chữ “Tạp chí văn hoá”, không còn nhãn chi phí “Dưới 50.000đ” trên UI (chỉ còn trong bảng migrate nội bộ).

## 6. Việc còn treo — làm tiếp theo thứ tự này

1. **Bật Supabase dùng chung (quan trọng nhất, ~3 phút phía người dùng):**
   tạo project free ở supabase.com → chạy `supabase/schema.sql` → Authentication → Users → tạo user admin → gửi lại **Project URL + anon key** → build lại với `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` và deploy `gh-pages`. Từ đó: admin đăng nhập email/mật khẩu thật, sửa bài đồng bộ mọi máy, **bài người dùng gửi vào hàng chờ duyệt dùng chung thật** (hiện tại hàng chờ chỉ nằm trong localStorage của từng máy — người gửi ở máy khác thì admin ở máy này chưa thấy nếu chưa bật cloud). Chi tiết trong README mục “Shared cloud mode”.
2. **Thay ảnh stock chưa đúng thực tế** (đã liệt kê ở comment đầu `src/data/seed.ts`): Bảo tàng Hà Nội, Tour đêm Văn Miếu, Complex 01, Bảo tàng Hồ Chí Minh, Nhà tù Hoả Lò + các thẻ Fanpage. Thay bằng ảnh thật qua CMS là xong.
3. **Kiểm tra bằng mắt ở 1440 / 1280 / 390px** (handoff trước chưa chụp được bằng trình duyệt tự động): đặc biệt header 1280px không xuống dòng, mobile độ cao thanh lọc, và mục Lịch không bị thanh dính che.
4. **Viết nội dung thật dài** bằng CMS (khối soạn 1 mạch đã sẵn sàng), gồm bản EN cho các bài mới.
5. Tuỳ chọn: đặt **tên miền riêng** (Cloudflare Pages/Netlify trỏ CNAME) khi có domain; kiểm tra **bản quyền font DFVN** trước khi dùng thương mại rộng rãi.

## 7. Quy ước khi resume

- Mọi thay đổi giao diện: deploy lại GH Pages (mục 2) và gửi link kiểm tra; đừng chỉ sửa local rồi quên deploy.
- Đừng commit `node_modules/`, `dist/` (đã có trong `.gitignore`); bản build nằm ở nhánh `gh-pages` trong thư mục clone tạm `%TEMP%\ctd-pages-deploy`.
- File zip đóng gói kèm theo (`cham-toa-do-handoff.zip`, tạo bằng `git archive` từ HEAD) chứa toàn bộ mã nguồn đã commit để mang sang máy khác: giải nén → `npm install` → `npm run dev` là chạy được; muốn lên web thì build theo mục 2 rồi đẩy nhánh `gh-pages`.
- Nếu web “vẫn xanh dương”: gần như luôn là cache — hard-refresh Ctrl+F5 hoặc mở cửa sổ ẩn danh; kiểm tra nhanh bằng cách xem CSS đang phục vụ có chứa `#1B4965` hay không (phải là không).
