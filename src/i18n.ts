import type { Lang, CategoryKey, TimeStatusKey, CostTypeKey } from './types';

export const FB_URL = 'https://www.facebook.com/profile.php?id=61582685186613';
export const FB_MESSENGER_URL = 'https://m.me/61582685186613';
export const PAGES_TRACES_URL = 'https://pages-and-traces.pages.dev';

export const dict = {
  vi: {
    tagline: 'Bản đồ bảo tàng & trải nghiệm văn hoá Hà Nội',
    heroHeadline: 'CHẤM TOẠ ĐỘ - CẨM NANG SỐ DU LỊCH VĂN HOÁ HÀ NỘI',
    heroSubtitle: 'Tổng hợp bảo tàng, triển lãm, workshop và các sự kiện văn hoá đặc sắc tại Thủ đô. Chạm một toạ độ, mở một câu chuyện.',
    ctaExplore: 'Khám phá sự kiện',
    ctaDirectory: 'Danh bạ Bảo tàng',
    weekTitle: 'Đáng đi tuần này',
    weekSub: 'Tuyển chọn bởi biên tập Chấm Toạ Độ',
    searchPlaceholder: 'Tìm bảo tàng, triển lãm, địa chỉ, quận…',
    category: 'Danh mục', time: 'Thời gian', district: 'Khu vực', cost: 'Chi phí', sort: 'Sắp xếp',
    all: 'Tất cả', reset: 'Đặt lại bộ lọc', results: 'địa điểm',
    ongoing: 'Đang diễn ra', upcoming: 'Sắp diễn ra', yearRound: 'Mở quanh năm',
    free: 'Miễn phí', ticketed: 'Có bán vé',
    newest: 'Mới nhất', popular: 'Phổ biến nhất', endingSoon: 'Sắp kết thúc',
    sparse: 'Thưa', medium: 'Vừa', dense: 'Dày',
    saved: 'Đã lưu', savePlace: 'Lưu địa điểm', savedPlace: 'Đã lưu địa điểm',
    viewMaps: 'Mở Google Maps', viewGallery: 'Xem bộ ảnh', share: 'Chia sẻ', copyLink: 'Sao chép liên kết',
    copied: 'Đã sao chép liên kết', updated: 'Cập nhật', author: 'Chấm Toạ Độ',
    overviewTitle: 'Tổng quan không gian & kiến trúc',
    highlightsTitle: 'Điểm nhấn trưng bày / Hiện vật nổi bật',
    experienceTitle: 'Trải nghiệm thực tế & góc chụp đẹp',
    tipsTitle: 'Kinh nghiệm tham quan',
    related: 'Bài viết liên quan', tags: 'Thẻ',
    infoBox: 'Toạ độ & Thông tin tham quan', address: 'Địa chỉ', openingHours: 'Giờ mở cửa', ticketPrice: 'Giá vé', schedule: 'Lịch trình',
    photoEssaysTitle: 'Chuyện văn hoá', photoEssaysSub: 'Những câu chuyện văn hoá, góc nhìn kiến trúc bảo tàng và không gian Hà Nội do Chấm Toạ Độ thực hiện.',
    viewAllPhotos: 'Xem tất cả chuyện văn hoá', openLightbox: 'Mở xem ảnh lớn',
    fanTitle: 'Cập nhật nhanh từ Chấm Toạ Độ', fanSub: 'Khoảnh khắc văn hoá Hà Nội trên fanpage, qua ống kính cộng đồng yêu Thủ đô.',
    followFb: 'Theo dõi Chấm Toạ Độ', followUs: 'Theo dõi chúng tôi',
    submitEvent: 'Gửi sự kiện / Liên hệ', submitTitle: 'Gửi sự kiện mới',
    eventName: 'Tên sự kiện', eventTime: 'Thời gian', eventLocation: 'Địa điểm', sourceLink: 'Link nguồn (tuỳ chọn)',
    send: 'Gửi đi', sentOk: 'Cảm ơn bạn! Sự kiện đã được ghi nhận tại máy này. Biên tập Chấm Toạ Độ sẽ xem xét & đăng tải sớm.',
    msgFb: 'Nhắn tin nhanh qua Facebook', close: 'Đóng',
    navHome: 'Trang chủ', navMuseums: 'Bảo tàng', navExhibitions: 'Triển lãm / Workshop', navCulture: 'Sự kiện văn hoá', navOther: 'Khác', navPhotos: 'Chuyện văn hoá',
    mySaved: 'Đã lưu', emptySaved: 'Chưa lưu sự kiện nào. Nhấn biểu tượng lưu trên thẻ để lên kế hoạch trải nghiệm.',
    clearSaved: 'Xoá tất cả', goWeekend: 'Lên kế hoạch cuối tuần',
    footerAbout: 'Cẩm nang số du lịch văn hoá Hà Nội, đồng hành cùng bạn khám phá bảo tàng, triển lãm, workshop và các sự kiện văn hoá đặc sắc. Chạm một toạ độ, mở một câu chuyện.',
    explore: 'Khám phá', districts: 'Khu vực nổi bật', admin: 'Quản trị viên',
    allRights: '© 2026 CHẤM TOẠ ĐỘ. Bản quyền thuộc về Chấm Toạ Độ.',
    loadMore: 'Xem thêm địa điểm', showing: 'Đang hiển thị', of: '/',
    noResult: 'Không tìm thấy địa điểm phù hợp. Thử xoá bớt bộ lọc hoặc từ khoá khác.',
    backHome: '← Quay lại trang chủ', backToList: 'Xem tất cả địa điểm',
    hoursLabel: 'Giờ mở', datesLabel: 'Thời gian',
    part1note: 'Phần 1: Kiến trúc', part2note: 'Phần 2: Trưng bày', part3note: 'Phần 3: Trải nghiệm', part4note: 'Phần 4: Kinh nghiệm',
    adminTitle: 'Quản trị nội dung', password: 'Mật khẩu', login: 'Đăng nhập', logout: 'Đăng xuất',
    wrongPass: 'Mật khẩu chưa đúng. Gợi ý: chamtoado2026 (xem README).',
    createNew: 'Tạo bài viết mới', edit: 'Sửa', del: 'Xoá', save: 'Lưu', cancel: 'Huỷ', confirmDel: 'Xoá mục này?',
    announcementMgr: 'Thanh thông báo trên cùng', exportJson: 'Xuất JSON', importJson: 'Nhập JSON', resetSeed: 'Khôi phục dữ liệu mẫu',
    exported: 'Đã xuất', imported: 'Đã nhập dữ liệu', resetDone: 'Đã khôi phục dữ liệu mẫu',
    galleryMgr: 'Quản lý ảnh', addImage: 'Thêm ảnh (URL)', upload: 'Tải ảnh lên máy', caption: 'Chú thích ảnh',
    titleVi: 'Tiêu đề (VI)', titleEn: 'Tiêu đề (EN)', coverUrl: 'URL ảnh bìa',
    statusLbl: 'Trạng thái', categoryLbl: 'Danh mục', districtLbl: 'Quận', costLbl: 'Chi phí',
    stats: 'Thống kê nhanh', totalArticles: 'Tổng bài viết', essays: 'Bộ ảnh', featuredLbl: 'Nổi bật trang chủ',
    lightboxOf: 'Ảnh', tipsKb: 'Phím ← → để duyệt ảnh · Esc để đóng',
    calendarTitle: 'Lịch sự kiện', monthView: 'Lịch tháng', listView: 'Danh sách', today: 'Hôm nay', eventsOnDay: 'sự kiện',
    saveEvent: 'Lưu sự kiện', addToGoogleCal: 'Thêm vào Google Calendar', readFullArticle: 'Đọc bài chi tiết',
  },
  en: {
    tagline: 'Hanoi Museum & Cultural Experience Map',
    heroHeadline: 'CHAM TOA DO - DIGITAL CULTURAL HANDBOOK FOR HANOI',
    heroSubtitle: 'Museums, the latest exhibition calendar and art & leisure spaces worth visiting in the capital, all in one elegant guide.',
    ctaExplore: 'Explore this weekend',
    ctaDirectory: 'Museum Directory',
    weekTitle: 'Worth visiting this week',
    weekSub: 'Curated by the Cham Toa Do editors',
    searchPlaceholder: 'Search museums, exhibitions, addresses, districts…',
    category: 'Category', time: 'Time', district: 'District', cost: 'Cost', sort: 'Sort',
    all: 'All', reset: 'Reset filters', results: 'places',
    ongoing: 'Ongoing', weekend: 'This weekend', upcoming: 'Upcoming', yearRound: 'Open year-round',
    free: 'Free', under50: 'Under 50,000đ', ticketed: 'Ticketed',
    newest: 'Newest', popular: 'Most popular', endingSoon: 'Ending soon',
    sparse: 'Sparse', medium: 'Medium', dense: 'Dense',
    saved: 'Saved', savePlace: 'Save place', savedPlace: 'Saved',
    viewMaps: 'Open Google Maps', viewGallery: 'View gallery', share: 'Share', copyLink: 'Copy link',
    copied: 'Link copied', updated: 'Updated', author: 'Cham Toa Do',
    overviewTitle: 'Space & architecture overview',
    highlightsTitle: 'Exhibition highlights / signature artefacts',
    experienceTitle: 'Real visit experience & photo spots',
    tipsTitle: 'Visiting tips',
    related: 'Related articles', tags: 'Tags',
    infoBox: 'Visit information', address: 'Address', openingHours: 'Opening hours', ticketPrice: 'Ticket price', schedule: 'Schedule',
    photoEssaysTitle: 'Cultural Stories', photoEssaysSub: 'Cultural stories, museum architecture perspectives and Hanoi spaces curated by Cham Toa Do.',
    viewAllPhotos: 'View all cultural stories', openLightbox: 'Open fullscreen',
    fanTitle: 'Quick updates from Cham Toa Do', fanSub: 'Hanoi cultural moments on our fanpage, through the lens of a community that loves the capital.',
    followFb: 'Follow Cham Toa Do', followUs: 'Follow us',
    submitEvent: 'Submit event / Contact', submitTitle: 'Submit a new event',
    eventName: 'Event name', eventTime: 'Time', eventLocation: 'Location', sourceLink: 'Source link (optional)',
    send: 'Send', sentOk: 'Thank you! Your event was saved on this device. Our editors will review it soon.',
    msgFb: 'Message us on Facebook', close: 'Close',
    navHome: 'Home', navMuseums: 'Museums', navExhibitions: 'Exhibitions / Workshops', navCulture: 'Cultural Events', navOther: 'Other', navPhotos: 'Cultural Stories',
    mySaved: 'Saved places', emptySaved: 'No saved places yet. Tap the bookmark on any card to plan your weekend.',
    clearSaved: 'Clear all', goWeekend: 'Plan my weekend',
    footerAbout: 'A digital cultural tourism handbook for Hanoi, aggregating the city’s museum network, art exhibitions, workshops and creative spaces.',
    explore: 'Explore', districts: 'Featured districts', admin: 'Admin',
    allRights: '© 2026 CHAM TOA DO. All rights reserved.',
    loadMore: 'Show more places', showing: 'Showing', of: '/',
    noResult: 'No matching places found. Try clearing filters or another keyword.',
    backHome: '← Back to home', backToList: 'View all places',
    hoursLabel: 'Hours', datesLabel: 'Dates',
    part1note: 'Part 1: Architecture', part2note: 'Part 2: Exhibition', part3note: 'Part 3: Experience', part4note: 'Part 4: Tips',
    adminTitle: 'Content administration', password: 'Password', login: 'Log in', logout: 'Log out',
    wrongPass: 'Incorrect password. Hint: chamtoado2026 (see README).',
    createNew: 'Create new article', edit: 'Edit', del: 'Delete', save: 'Save', cancel: 'Cancel', confirmDel: 'Delete this item?',
    announcementMgr: 'Top announcement bar', exportJson: 'Export JSON', importJson: 'Import JSON', resetSeed: 'Reset to seed data',
    exported: 'Exported', imported: 'Data imported', resetDone: 'Seed data restored',
    galleryMgr: 'Gallery manager', addImage: 'Add image (URL)', upload: 'Upload from device', caption: 'Caption',
    titleVi: 'Title (VI)', titleEn: 'Title (EN)', coverUrl: 'Cover URL',
    statusLbl: 'Status', categoryLbl: 'Category', districtLbl: 'District', costLbl: 'Cost',
    stats: 'Quick stats', totalArticles: 'Articles', essays: 'Photo essays', featuredLbl: 'Home featured',
    lightboxOf: 'Photo', tipsKb: 'Keys ← → to browse · Esc to close',
    calendarTitle: 'Events Calendar', monthView: 'Month view', listView: 'List view', today: 'Today', eventsOnDay: 'events',
    saveEvent: 'Save event', addToGoogleCal: 'Add to Google Calendar', readFullArticle: 'Read full article',
  },
} as const;

export type DictKey = keyof typeof dict.vi;
export function t(lang: Lang, key: DictKey): string { return dict[lang][key]; }

/** Label maps keyed by taxonomy keys (matching Article.category etc.) */
export const CATEGORY_LABELS: Record<CategoryKey, { vi: string; en: string }> = {
  'bao-tang':        { vi: 'Bảo tàng', en: 'Museums' },
  'trien-lam-workshop': { vi: 'Triển lãm / Workshop', en: 'Exhibitions / Workshops' },
  'su-kien-van-hoa': { vi: 'Sự kiện văn hoá', en: 'Cultural Events' },
  'khac':            { vi: 'Khác', en: 'Other' },
};

export const TIME_LABELS: Record<TimeStatusKey, { vi: string; en: string }> = {
  'dang-dien-ra': { vi: 'Đang diễn ra', en: 'Ongoing' },
  'sap-dien-ra':  { vi: 'Sắp diễn ra', en: 'Upcoming' },
  'mo-quanh-nam': { vi: 'Mở quanh năm', en: 'Open year-round' },
};

export const COST_LABELS: Record<CostTypeKey, { vi: string; en: string }> = {
  'mien-phi': { vi: 'Miễn phí', en: 'Free' },
  'co-ban-ve': { vi: 'Có bán vé', en: 'Ticketed' },
};

export const DISTRICT_LABELS: Record<string, string> = {
  'Ba Đình': 'Ba Đình', 'Hoàn Kiếm': 'Hoàn Kiếm', 'Đống Đa': 'Đống Đa',
  'Cầu Giấy': 'Cầu Giấy', 'Tây Hồ': 'Tây Hồ', 'Nam Từ Liêm': 'Nam Từ Liêm',
  'Hai Bà Trưng': 'Hai Bà Trưng', 'Thanh Xuân': 'Thanh Xuân',
  'Đông Anh': 'Đông Anh', 'Sơn Tây': 'Sơn Tây',
};

export function loc(lang: Lang, v: { vi: string; en: string }): string { return lang === 'vi' ? v.vi : v.en; }

/** Localize free-form display-date strings (seed data is authored in VI). */
export function displayDates(dates: string, lang: Lang): string {
  if (lang === 'vi' || !dates) return dates;
  const pairs: [string, string][] = [
    ['Các tối cuối tuần', 'Weekend evenings'],
    ['Cuối tuần hằng tuần', 'Every weekend'],
    ['Thứ Bảy – Chủ Nhật sắp tới', 'This coming Sat–Sun'],
    ['Đang diễn ra đến', 'Running until'],
    ['Mở quanh năm', 'Open year-round'],
    ['đến', 'until'],
  ];
  return pairs.reduce((s, [vi, en]) => s.split(vi).join(en), dates);
}

/** admin-editable site setting text, falling back to the built-in dictionary when blank */
export function stext(settings: any, lang: Lang, field: string, fallback: DictKey): string {
  const v = settings?.[field];
  const s = lang === 'vi' ? v?.vi : v?.en;
  return s && s.trim() ? s : t(lang, fallback);
}
