import type { Article, PhotoEssay, FanPost, StoreData, LocalizedText } from '../types';
import { ARTICLE_COORDS } from './geo';

/** Reliable Unsplash photo pool (museum / architecture / art / Vietnam / craft). SafeImage component provides graceful fallback if any URL fails.
 *  TODO (asset replacement): stock photos still generic for slugs — bao-tang-ha-noi (not the actual inverted pyramid),
 *  tour-dem-van-mieu (lanterns, not Văn Miếu at night), complex-01 (abstract neon), bao-tang-ho-chi-minh + nha-tu-hoa-lo
 *  (generic white architecture), and all fanPosts tiles (pool images). Replace IMG ids / per-article heroImage when real
 *  event photography is available; SafeImage falls back to the branded gradient meanwhile. */
const U = (id: string, w = 1400) => `https://images.unsplash.com/${id}?q=80&w=${w}&auto=format&fit=crop`;
export const IMG = {
  pyramid: U('photo-1486406146926-c627a92ad1ab'),
  glassArch: U('photo-1449157291145-7efd050a4d0e'),
  minimalArch: U('photo-1431576901776-e539bd916ba2'),
  whiteArch: U('photo-1481253127861-534498909948'),
  gallery1: U('photo-1515405295579-ba7b45403062'),
  gallery2: U('photo-1561214115-f2f134cc4912'),
  gallery3: U('photo-1536924940846-227afb31e2a5'),
  galleryWall: U('photo-1578301978693-85fa9c0320b9'),
  abstract1: U('photo-1541961017774-22349e4a1262'),
  abstract2: U('photo-1541701494587-cb58502866ab'),
  abstract3: U('photo-1557672172-298b5152cfdd'),
  paintHands: U('photo-1460661419201-fd4cecdf8a8b'),
  artSupplies: U('photo-1513364776144-60967b0f800f'),
  library1: U('photo-1521587760476-6c12a4b040da'),
  library2: U('photo-1507842217343-583bb7270b66'),
  library3: U('photo-1518998053901-5348d3961a04'),
  halong: U('photo-1528127269322-539801943592'),
  streetVie: U('photo-1509030450996-dd1a26dda07a'),
  lantern: U('photo-1557750255-c76072a7aad1'),
  pottery1: U('photo-1493106641515-6b5631de4bb9'),
  pottery2: U('photo-1459908676235-d5f02a50184b'),
  pottery3: U('photo-1578749556568-bc2c40e68b61'),
  pottery4: U('photo-1565193566173-7a0ee3dbe261'),
  concert: U('photo-1470229722913-7c0e2dbbafd3'),
  musicSheet: U('photo-1507838153414-b4b713384a76'),
  guitar: U('photo-1493225457124-a3eb161ffa5f'),
  mic: U('photo-1511671782779-c97d3d27a1d4'),
  kidsArt: U('photo-1503676260728-1c00da094a0b'),
  kidPaint2: U('photo-1596464716127-f2a82984de30'),
  cityDusk: U('photo-1444723121867-7a241cacace9'),
  cityNight: U('photo-1519501025264-65ba15a82390'),
  cityStreet: U('photo-1449824913935-59a10b8d2000'),
  citySky: U('photo-1514565131-fce0801e5785'),
  travelMap: U('photo-1526772662000-3f88f10405ff'),
  traveler: U('photo-1488646953014-85cb44e25828'),
  neon: U('photo-1545558014-8692077e9b5c'),
  darkPaint: U('photo-1550684376-efcbd6e3f031'),
  museumHall: U('photo-1554907984-15263bfd63bd'),
  scienceKids: U('photo-1547826039-bfc35e0f1ea8'),
};
const pool = Object.values(IMG);

function gallery(cover: string, seedShift: number, caps: string[]): { src: string; caption: string }[] {
  const out = [{ src: cover, caption: caps[0] || '' }];
  for (let i = 0; i < 5; i++) {
    const src = pool[(seedShift + i * 3) % pool.length];
    if (src !== cover) out.push({ src, caption: caps[i + 1] || 'Không gian trưng bày' });
  }
  return out;
}
const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const L = (vi: string, en: string) => ({ vi, en });

let _n = 0;
type SeedInput = Partial<Article> & Pick<Article, 'slug' | 'title' | 'excerpt' | 'category' | 'district'> & {
  overview?: LocalizedText; highlights?: LocalizedText; experience?: LocalizedText; tips?: LocalizedText;
};
function splitParas(v: LocalizedText | undefined): LocalizedText[] {
  if (!v) return [];
  const vi = v.vi.split(/\n\n+/).filter(Boolean);
  const en = v.en.split(/\n\n+/).filter(Boolean);
  const n = Math.max(vi.length, en.length);
  return Array.from({ length: n }, (_, i) => ({ vi: vi[i] || '', en: en[i] || '' }));
}
const SECTION_HEADINGS: LocalizedText[] = [
  { vi: 'Tổng quan không gian & kiến trúc', en: 'Space & architecture overview' },
  { vi: 'Điểm nhấn trưng bày / Hiện vật nổi bật', en: 'Exhibition highlights / signature artefacts' },
  { vi: 'Trải nghiệm thực tế & góc chụp đẹp', en: 'Real visit experience & photo spots' },
  { vi: 'Kinh nghiệm tham quan', en: 'Visiting tips' },
];
function art(p: SeedInput): Article {
  _n++;
  const { overview, highlights, experience, tips, ...rest } = p;
  const cover = rest.heroImage || pool[_n * 2 % pool.length];
  const timeStatus = rest.timeStatus || 'dang-dien-ra';
  const gal = gallery(cover, _n * 5, ['Ảnh bìa', 'Không gian chính', 'Chi tiết trưng bày', 'Góc chụp đẹp', 'Trải nghiệm khách tham quan', 'Không gian mở rộng']);
  const base: Article = {
    id: rest.slug, slug: rest.slug, title: rest.title, excerpt: rest.excerpt, category: rest.category, district: rest.district,
    timeStatus, costType: 'mien-phi',
    startDate: timeStatus === 'mo-quanh-nam' ? null : '2026-12-01',
    endDate: timeStatus === 'mo-quanh-nam' ? null : '2026-12-31',
    address: '', lat: rest.lat ?? ARTICLE_COORDS[rest.slug]?.[0] ?? null, lng: rest.lng ?? ARTICLE_COORDS[rest.slug]?.[1] ?? null,
    openingHours: L('08:00 – 17:00 (đóng cửa Thứ Hai)', '8:00 AM – 5:00 PM (closed Mondays)'),
    priceNote: L('Miễn phí tham quan', 'Free admission'),
    schedule: L('Mở cửa hằng ngày theo giờ hành chính của điểm đến.', 'Open daily during venue hours.'),
    dates: '2026', heroImage: cover, gallery: gal,
    articleSections: [
      { heading: SECTION_HEADINGS[0], body: splitParas(overview) },
      { heading: SECTION_HEADINGS[1], body: splitParas(highlights), caption: gal[1]?.caption },
      { heading: SECTION_HEADINGS[2], body: splitParas(experience) },
      { heading: SECTION_HEADINGS[3], body: splitParas(tips) },
    ],
    visitorTips: splitParas(tips),
    tags: [], author: 'Chấm Toạ Độ', updatedAt: '10/12/2026', createdAt: Date.now() - _n * 86400000 * 3,
    views: 1200 + _n * 733, mapsUrl: maps(rest.title.vi + ' ' + (rest.address || 'Hà Nội')),
  };
  return { ...base, ...rest, heroImage: cover, gallery: rest.gallery || gal } as Article;
}

export function seedArticles(): Article[] {
  _n = 0;
  const list: Article[] = [
    art({
      slug: 'bao-tang-ha-noi', featured: true, category: 'bao-tang', district: 'Nam Từ Liêm', timeStatus: 'mo-quanh-nam', costType: 'mien-phi',
      title: L('Bảo tàng Hà Nội', 'Hanoi Museum'),
      excerpt: L('Kim tự tháp ngược biểu tượng ở Mễ Trì — nơi kể câu chuyện 1.000 năm Thăng Long bằng kiến trúc, hiện vật và không gian triển lãm đương đại.', 'The iconic inverted pyramid in Me Tri tells 1,000 years of Thang Long through architecture, artefacts and contemporary exhibition design.'),
      address: 'Đường Phạm Hùng, phường Mễ Trì, quận Nam Từ Liêm, Hà Nội',
      openingHours: L('08:00 – 17:00, Thứ Ba – Chủ Nhật. Đóng cửa Thứ Hai.', '8:00 AM – 5:00 PM, Tue – Sun. Closed Mondays.'),
      priceNote: L('Miễn phí tham quan', 'Free admission'),
      schedule: L('Triển lãm thường trực “Thăng Long – Hà Nội” tầng 1–3; triển lãm chuyên đề luân phiên tầng 4.', 'Permanent “Thang Long – Hanoi” exhibition floors 1–3; rotating thematic shows on floor 4.'),
      dates: 'Mở quanh năm', mapsUrl: maps('Bảo tàng Hà Nội Phạm Hùng Mễ Trì'),
      heroImage: IMG.pyramid, tags: ['Bảo tàng', 'Kiến trúc', 'Thăng Long', 'Mùa thu Hà Nội'],
      overview: L('Nằm trên trục Phạm Hùng – Mễ Trì, Bảo tàng Hà Nội là công trình kiến trúc biểu tượng với hình kim tự tháp ngược dốc lên trời: mặt đáy thu hẹp ở dưới, tầng trên mở rộng như tán mây. Thiết kế của Nikken Sekkei (Nhật Bản) biến bảo tàng thành một “ngọn núi” chứa ký ức thành phố — bốn mặt kính đón sáng tự nhiên, cầu thang và hành lang dẫn dắt người xem đi dần từ cổ xưa đến đương đại. Không gian bên ngoài rộng, nhiều mặt nước và mảng xanh, là điểm hẹn chụp ảnh kiến trúc được yêu thích nhất nhì Hà Nội.', 'On the Pham Hung – Me Tri axis, the Hanoi Museum is an architectural icon: an inverted pyramid rising skyward, its widened top like a canopy of clouds. Designed by Nikken Sekkei (Japan), the glass facades flood the galleries with daylight while ramps and stairs lead visitors from antiquity to the present. Broad plazas, reflecting pools and greenery outside make it one of the city’s most photographed buildings.'),
      highlights: L('Phần trưng bày thường trực kể 1.000 năm Thăng Long theo 6 chủ đề: từ thời tiền Thăng Long, các triều đại phong kiến, bảo vật quốc gia đến Hà Nội kháng chiến, đổi mới và hội nhập. Điểm nhấn là bản đồ Hà Nội qua các thời kỳ, bộ sưu tập gốm – tiền cổ, hiện vật Hoàng thành và không gian “Hà Nội xưa” tái hiện phố nghề, kèm tư liệu ảnh tư liệu quý. Tầng 4 thường xuyên đổi triển lãm chuyên đề về di sản, nghệ thuật đương đại.', 'The permanent display narrates 1,000 years of Thang Long in six chapters — from pre-Thang Long eras and feudal dynasties to national treasures, wartime Hanoi, renewal and integration. Highlights include time-layered city maps, ceramics and ancient coin collections, citadel artefacts and a lovingly recreated “old Hanoi” streetscape. Floor 4 hosts rotating heritage and contemporary exhibitions.'),
      experience: L('Đi sáng sớm hoặcbool cuối chiều để chụp mặt kính phản chiếu bầu trời — khung giờ vàng của bảo tàng. Bên trong, hãy men theo cầu thang xoắn ở giếng trời, dừng ở các ô cửa sổ lớn nhìn ra trục Phạm Hùng. Cuối tuần, sân quảng trường và sảnh tầng 1 tổ chức nhiều hoạt động trải nghiệm cho gia đình, nhiếp ảnh gia và sinh viên kiến trúc.', 'Come early or in late afternoon — the golden hour when the glass facade mirrors the sky. Inside, follow the spiral stair around the atrium and pause at the great windows over Pham Hung boulevard. On weekends the plaza and ground-floor hall host family activities popular with photographers and architecture students.'),
      tips: L('Thuê xe máy gửi ở bãi phía Nam bảo tàng (có phí trông xe). Mặc trang phục lịch sự, không mang đồ ăn uống vào phòng trưng bày. Giờ chụp đẹp nhất: 15:00–17:00 mùa thu. Kết hợp ghé Cung Trí thức, khách sạn Marriott gần đó hoặc dạo công viên Mễ Trì buổi tối.', 'Park motorbikes in the south lot (small fee). Dress neatly; food and drinks are not allowed in galleries. Best light: 3–5 PM in autumn. Pair your visit with nearby Me Tri park on a cool evening.'),
      views: 98500,
    }),
    art({
      slug: 'bao-tang-ho-chi-minh', category: 'bao-tang', district: 'Ba Đình', timeStatus: 'mo-quanh-nam', costType: 'co-ban-ve',
      title: L('Bảo tàng Hồ Chí Minh', 'Ho Chi Minh Museum'),
      excerpt: L('Hình tượng bông sen trắng thanh thoát giữa quảng trường Ba Đình — bảo tàng nghệ thuật, giàu tính biểu tượng về cuộc đời và tư tưởng Hồ Chí Minh.', 'The graceful white lotus facing Ba Dinh Square — an artistic museum rich in symbolism about Ho Chi Minh’s life and thought.'),
      address: 'Số 19 phố Ngọc Hà, quận Ba Đình, Hà Nội',
      openingHours: L('08:00 – 16:30. Đóng cửa Thứ Hai & chiều Thứ Sáu.', '8:00 AM – 4:30 PM. Closed Mondays & Friday afternoons.'),
      priceNote: L('40.000đ/người lớn; miễn vé cho công dân Việt Nam (xuất trình giấy tờ).', '40,000đ/adult; free for Vietnamese citizens (ID required).'),
      schedule: L('Triển lãm thường trực 3 tầng; tham quan theo đoàn đăng ký trước tại quầy lễ tân.', 'Three-floor permanent exhibition; group visits by advance registration at reception.'),
      dates: 'Mở quanh năm', mapsUrl: maps('Bảo tàng Hồ Chí Minh Ngọc Hà Ba Đình'),
      heroImage: IMG.whiteArch, tags: ['Ba Đình', 'Di tích', 'Kiến trúc'],
      overview: L('Khánh thành năm 1990 nhân dịp 100 năm ngày sinh Chủ tịch Hồ Chí Minh, bảo tàng do kiến trúc sư người Nga Garold Isakovich thiết kế với hình tượng bông sen trắng — biểu tượng thuần khiết, cao quý của Việt Nam. Công trình cao 37m, ba tầng trưng bày bao quanh giếng trời hình bầu dục, ánh sáng tự nhiên tràn vào như trong một bông sen đang nở. Vị trí đối diện Lăng Chủ tịch và gần Phủ Chủ tịch, chùa Một Cột tạo thành quần thể di tích đặc biệt của Thủ đô.', 'Inaugurated in 1990 for the centennial of President Ho Chi Minh’s birth, the museum by Russian architect Garold Isakovich is shaped as a white lotus — Vietnam’s symbol of purity and nobility. The 37-metre building wraps three galleries around an oval atrium where daylight pours in like a blooming lotus. Facing the Mausoleum and near the Presidential Palace and One Pillar Pagoda, it anchors a unique heritage complex.'),
      highlights: L('Hơn 2.000 hiện vật, phim, ảnh và tài liệu gốc theo dòng thời gian: từ tuổi thơ ở Hoàng Trù, hành trình cứu nước 1911–1945, đến những năm tháng lãnh đạo đất nước. Điểm nhấn nghệ thuật là các tác phẩm điêu khắc, tranh sơn mài và không gian mô phỏng nhà sàn, ao cá, vườn cây Phủ Chủ tịch — nơi Bác sống và làm việc 1958–1969.', 'Over 2,000 artefacts, films and original documents trace the journey from a childhood in Hoang Tru, the 1911–1945 search for national salvation, to years leading the country. Sculptures, lacquer paintings and a recreated stilt house with fish pond evoke where he lived and worked from 1958–1969.'),
      experience: L('Đi theo thứ tự tầng 1 lên 3, dành ít nhất 90 phút. Góc chụp đẹp: toàn cảnh từ quảng trường, sảnh giếng trời với ánh sáng hắt lên tường trắng. Kết hợp viếng Lăng (sáng sớm), chùa Một Cột và dạo đường Ngọc Hà — Hoàng Hoa Thám rợp bóng cây.', 'Follow floors 1 to 3 and allow at least 90 minutes. Best photos: the full facade from the square and the atrium light on white walls. Pair with an early Mausoleum visit, One Pillar Pagoda and a shaded stroll along Ngoc Ha – Hoang Hoa Tham.'),
      tips: L('Vé: người Việt được miễn — nhớ mang CCCD/hộ chiếu. Lăng Bác không nhận khách thứ Hai & Thứ Sáu, bảo tàng cũng đóng cửa Thứ Hai nên hãy tránh ngày đầu tuần. Gửi xe ở bãi Ngọc Hà / Lê Hồng Phong. Không chụp ảnh tại khu vực Lăng.', 'Vietnamese citizens enter free — bring ID. Both the Mausoleum and museum close on Mondays (and the Mausoleum on Fridays), so avoid early-week visits. Park on Ngoc Ha / Le Hong Phong. No photography inside the Mausoleum.'),
      views: 76400,
    }),
    art({
      slug: 'bao-tang-my-thuat-viet-nam', category: 'bao-tang', district: 'Ba Đình', timeStatus: 'mo-quanh-nam', costType: 'co-ban-ve',
      title: L('Bảo tàng Mỹ thuật Việt Nam', 'Vietnam National Fine Arts Museum'),
      excerpt: L('Dinh thự Pháp cổ giữa lòng Ba Đình, kho tàng quốc gia của sơn mài, tranh dân gian và nghệ thuật đương đại — điểm hẹn không thể bỏ qua của người yêu mỹ thuật.', 'A French-colonial villa in Ba Dinh holding national treasures of lacquer, folk painting and contemporary art — unmissable for art lovers.'),
      address: 'Số 66 phố Nguyễn Thái Học, quận Ba Đình, Hà Nội',
      openingHours: L('08:30 – 17:00 hằng ngày (kể cả cuối tuần).', '8:30 AM – 5:00 PM daily.'),
      priceNote: L('40.000đ/người lớn; giảm giá học sinh, sinh viên, người cao tuổi.', '40,000đ/adult; concessions for students & seniors.'),
      schedule: L('Trưng bày thường trực + triển lãm chuyên đề theo quý. Tour hướng dẫn miễn phí cuối tuần (đăng ký trước).', 'Permanent displays + quarterly thematic exhibitions. Free guided tours at weekends (pre-register).'),
      dates: 'Mở quanh năm', mapsUrl: maps('Bảo tàng Mỹ thuật Việt Nam Nguyễn Thái Học'),
      heroImage: IMG.gallery3, tags: ['Mỹ thuật', 'Sơn mài', 'Ba Đình'],
      overview: L('Tiền thân là Trường Cao đẳng Mỹ thuật Đông Dương, toà dinh thự xây năm 1937 mang kiến trúc Pháp với mái ngói, hành lang vòm và cầu thang uốn cong thanh lịch. Giữa phố Nguyễn Thái Học rộn ràng, bảo tàng như một ốc đảo tĩnh lặng với sân trong xanh mát, nơi những hàng cây cổ thụ làm nền cho các tác phẩm điêu khắc ngoài trời.', 'Once the Indochina College of Fine Arts, the 1937 villa blends French architecture — tiled roofs, arched loggias and a graceful curved stair — with a calm green courtyard along busy Nguyen Thai Hoc street. Ancient trees shade outdoor sculptures beyond the galleries.'),
      highlights: L('Hơn 20.000 tác phẩm: tranh dân gian Đông Hồ, Hàng Trống; sơn mài kinh điển của Nguyễn Gia Trí, Trần Văn Cẩn; tranh lụa, tượng gỗ dân gian và nghệ thuật đương đại. “Bảo vật quốc gia” gồm tranh sơn mài “Vườn xuân Trung Nam Bắc” và nhiều tác phẩm được UNESCO ghi nhận. Các phòng triển lãm chuyên đề đổi mới liên tục với nghệ sĩ trẻ.', 'More than 20,000 works span Dong Ho and Hang Trong folk woodcuts, classic lacquers by Nguyen Gia Tri and Tran Van Can, silk painting, folk wood sculpture and contemporary art. National treasures include celebrated lacquer panels recognised by UNESCO, while rotating shows spotlight younger artists.'),
      experience: L('Dành nửa ngày: bắt đầu từ tranh dân gian ở tầng trệt, lên sơn mài – hội hoạ hiện đại, rồi ngồi cà phê sân trong nghe tiếng chim. Đừng bỏ lỡ cầu thang gỗ cong và cửa sổ vòm — hai góc chụp “ăn ảnh” nhất trong bảo tàng.', 'Give it half a day: folk painting downstairs, lacquer and modern painting above, then coffee in the courtyard. The curved wooden staircase and arched windows are the museum’s most photogenic corners.'),
      tips: L('Đi ngày thường vắng hơn cuối tuần. Gửi xe máy ở cổng Nguyễn Thái Học. Kết hợp dạo Văn Miếu – Quốc Tử Giám cách đó 10 phút đi bộ, hoặc ghé phố cà phê Nguyễn Thái Học buổi chiều.', 'Weekdays are calmer than weekends. Park at the Nguyen Thai Hoc gate. Pair with the Temple of Literature, a 10-minute walk away, or afternoon coffee on Nguyen Thai Hoc.'),
      views: 71200,
    }),
    art({
      slug: 'vcca-tri-en-lam-nghe-thuat', category: 'trien-lam-workshop', district: 'Thanh Xuân', timeStatus: 'dang-dien-ra', costType: 'mien-phi',
      title: L('Triển lãm nghệ thuật thị giác tại VCCA — Vincom Center for Contemporary Art', 'Visual Arts Exhibition at VCCA — Vincom Center for Contemporary Art'),
      excerpt: L('Trung tâm nghệ thuật đương đại rộng 4.000m² trong Vincom Mega Mall Royal City — triển lãm tương tác, sắp đặt và tour nghệ thuật cuối tuần cho mọi lứa tuổi.', 'A 4,000m² contemporary art centre inside Vincom Mega Mall Royal City — interactive exhibitions, installations and weekend art tours for all ages.'),
      address: 'Tầng B1–R6, Vincom Mega Mall Royal City, Nguyễn Trãi, Thanh Xuân, Hà Nội',
      openingHours: L('10:00 – 22:00 hằng ngày.', '10:00 AM – 10:00 PM daily.'),
      priceNote: L('Miễn phí tham quan (một số workshop có phí riêng).', 'Free admission (some workshops ticketed separately).'),
      schedule: L('Triển lãm theo mùa; tour nghệ thuật cuối tuần 10:00 & 15:00; workshop sáng tạo cho trẻ em cuối tuần.', 'Seasonal exhibitions; weekend art tours at 10 AM & 3 PM; creative kids’ workshops at weekends.'),
      dates: 'Đang diễn ra đến 28/02/2027', mapsUrl: maps('VCCA Vincom Mega Mall Royal City Nguyễn Trãi'),
      heroImage: IMG.gallery1, tags: ['Đương đại', 'Tương tác', 'Gia đình'],
      overview: L('VCCA là một trong những trung tâm nghệ thuật đương đại tư nhân lớn nhất miền Bắc, khai trương 2017 trong quần thể Royal City. Không gian trắng tối giản, trần cao và hệ thống chiếu sáng chuyên nghiệp biến mỗi mùa triển lãm thành một “thế giới thị giác” — từ sắp đặt ánh sáng, video art đến hội hoạ khổ lớn.', 'Opened in 2017 inside Royal City, VCCA is among northern Vietnam’s largest private contemporary art centres. Minimalist white halls, soaring ceilings and professional lighting turn each season into a visual world of light installations, video art and monumental painting.'),
      highlights: L('Các mùa triển lãm luân phiên giới thiệu nghệ sĩ Việt Nam và quốc tế: sắp đặt tương tác phản ứng theo chuyển động, tranh in khổ lớn, điêu khắc ánh sáng và khu vực “art playground” cho trẻ em vẽ tranh trực tiếp. Tour cuối tuần do curator dẫn chuyện khiến tác phẩm trở nên gần gũi với người xem đại chúng.', 'Rotating seasons present Vietnamese and international artists: motion-responsive installations, large-scale prints, light sculpture and an “art playground” where children paint live. Curator-led weekend tours make demanding work feel accessible.'),
      experience: L('Đi buổi tối kết hợp ăn uống, xem phim trong Royal City. Chụp ảnh nghệ thuật tại các phòng sắp đặt ánh sáng — nhớ tắt flash để giữ màu. Cuối tuần có lớp vẽ cho bé và tour tiếng Anh cho khách quốc tế.', 'Go in the evening and combine dinner and a film at Royal City. Photograph the light installations flash-off to keep their colours true. Weekend kids’ painting classes and English tours run regularly.'),
      tips: L('Vé vào cửa miễn phí nhưng workshop giới hạn chỗ — đặt trước qua fanpage VCCA. Gửi xe hầm Royal City. Kết hợp mua sắm, ăn uống và khu vui chơi dưới lòng đất lớn nhất Hà Nội ngay trong cùng toà nhà.', 'Entry is free but workshops have limited seats — book via the VCCA fanpage. Park in the Royal City basement and round out the day with dining and the city’s largest underground entertainment complex.'),
      views: 59800,
    }),
    art({
      slug: 'tour-dem-van-mieu', category: 'trien-lam-workshop', district: 'Đống Đa', timeStatus: 'sap-dien-ra', costType: 'co-ban-ve',
      title: L('Tour đêm Văn Miếu — Quốc Tử Giám: “Tinh hoa Đạo học”', 'Van Mieu Night Tour: “The Essence of Learning”'),
      excerpt: L('Trải nghiệm 3D Mapping, trình diễn ánh sáng và VR trong đêm tại di tích 1.000 năm tuổi — hành trình xuyên thời gian chỉ diễn ra tối cuối tuần.', '3D mapping, light shows and VR inside a 1,000-year-old monument — a time-travelling night experience on weekend evenings only.'),
      address: '58 phố Quốc Tử Giám, quận Đống Đa, Hà Nội',
      openingHours: L('Buổi tối Thứ Sáu, Thứ Bảy, Chủ Nhật; xuất phát 19:00 & 20:30.', 'Fri–Sun evenings; departures 7:00 PM & 8:30 PM.'),
      priceNote: L('300.000đ – 450.000đ/người tuỳ loại tour; trẻ em giảm giá.', '300,000đ – 450,000đ/person by tour type; child discounts.'),
      schedule: L('3D Mapping tại Đại Thành Môn; trải nghiệm VR “một ngày học sĩ tử”; biểu diễn ánh sáng tại sân Thái Học.', '3D mapping at Dai Thanh Gate; VR “a day as a scholar”; light performance at Thai Hoc courtyard.'),
      dates: 'Các tối cuối tuần', mapsUrl: maps('Văn Miếu Quốc Tử Giám Hà Nội'),
      heroImage: IMG.lantern, tags: ['Tour đêm', 'Di sản', '3D Mapping'],
      overview: L('Văn Miếu – Quốc Tử Giám, trường đại học đầu tiên của Việt Nam (1076), ban đêm khoác lên mình vẻ huyền ảo hoàn toàn khác: đèn lồng, ánh sáng kiến trúc và âm nhạc cổ truyền hoà quyện. Tour đêm “Tinh hoa Đạo học” khai thác tối đa không gian 5 sân vườn — từ Đại Thành Môn, Khuê Văn Các đến Giếng Thiên Quang.', 'By night, the Temple of Literature — Vietnam’s first university (1076) — turns luminous: lanterns, architectural lighting and traditional music across its five courtyards, from Dai Thanh Gate and Khue Van Cac to the Well of Heavenly Light.'),
      highlights: L('Điểm nhấn là show 3D Mapping kể lịch sử khoa cử trên mặt tiền Đại Thành Môn, khu trải nghiệm VR hoá thân sĩ tử đi thi, và màn trình diễn ánh sáng – nhạc cụ dân tộc tại Giàn Thiên Quang. Du khách được viết thư pháp, in tranh dân gian và nghe kể chuyện bia tiến sĩ trong ánh đèn lồng.', 'Highlights include a 3D-mapping history of the examinations on the gate facade, a VR “scholar for a day” experience and light-and-music performance at the courtyard. Guests try calligraphy, woodblock printing and hear the doctors’ stele stories by lantern light.'),
      experience: L('Đến trước 20 phút để nhận tai nghe thuyết minh. Chụp ảnh đẹp nhất ở Khuê Văn Các phản chiếu hồ. Tour kéo dài ~90 phút, đi bộ nhẹ nhàng, có điểm dừng nghỉ và nước uống.', 'Arrive 20 minutes early for audio guides. The finest photos are Khue Van Cac reflected in its pond. The gentle ~90-minute walk includes rest stops and water.'),
      tips: L('Đặt vé online trước cuối tuần (thường hết chỗ sớm). Mặc đồ lịch sự, đi giày thoải mái. Kinh nghiệm: tour 20:30 vắng hơn, ánh sáng lên màu đẹp hơn. Gửi xe ở bãi Quốc Tử Giám.', 'Book online ahead — weekend slots sell out. Dress neatly and wear comfortable shoes. The 8:30 PM tour is quieter with richer light. Park at the Quoc Tu Giam lot.'),
      views: 84100,
    }),
    art({
      slug: 'bao-tang-lich-su-quoc-gia', category: 'bao-tang', district: 'Hoàn Kiếm', timeStatus: 'mo-quanh-nam', costType: 'co-ban-ve',
      title: L('Bảo tàng Lịch sử Quốc gia', 'Vietnam National Museum of History'),
      excerpt: L('Từ trống đồng Đông Sơn đến Đại Việt — kho tàng hiện vật quốc bảo trong toà nhà Pháp cổ kính ngay sát Hồ Hoàn Kiếm.', 'From Dong Son bronze drums to Dai Viet — a treasury of national treasures in a French-colonial landmark by Hoan Kiem Lake.'),
      address: 'Số 1 phố Tràng Tiền, quận Hoàn Kiếm, Hà Nội',
      openingHours: L('08:00 – 12:00 & 13:30 – 17:00, Thứ Ba – Chủ Nhật. Nghỉ Thứ Hai.', '8 AM – 12 PM & 1:30–5 PM, Tue–Sun. Closed Mondays.'),
      priceNote: L('40.000đ/người lớn.', '40,000đ/adult.'),
      schedule: L('Trưng bày thường trực theo niên đại; thuyết minh tiếng Anh cuối tuần.', 'Chronological permanent galleries; weekend English tours.'),
      dates: 'Mở quanh năm', mapsUrl: maps('Bảo tàng Lịch sử Quốc gia Tràng Tiền'),
      heroImage: IMG.museumHall, tags: ['Hoàn Kiếm', 'Quốc bảo', 'Lịch sử'],
      overview: L('Toà nhà năm 1926 của Viện Bảo tàng Louis Finot là một trong những công trình kiến trúc Pháp đẹp nhất còn nguyên vẹn tại Hà Nội — mái ngói cong, hành lang viền kính màu và cầu thang đá. Nằm giữa Tràng Tiền và Nhà hát Lớn, bảo tàng là cầu nối hoàn hảo giữa phố cổ và khu trung tâm.', 'Built in 1926 as the Louis Finot Museum, this is among Hanoi’s finest surviving French buildings — curved tile roofs, stained-glass corridors and a stone staircase — bridging the Old Quarter and the civic centre between Trang Tien and the Opera House.'),
      highlights: L('Hàng chục nghìn hiện vật từ thời tiền sử đến thế kỷ XX: trống đồng Ngọc Lũ, tượng Phật thời Lý – Trần, bia đá, tiền cổ và bộ sưu tập gốm men rạn. Nhiều hiện vật được công nhận bảo vật quốc gia, trưng bày theo dòng thời gian dễ theo dõi cho học sinh, sinh viên.', 'Tens of thousands of objects from prehistory to the 20th century: the Ngoc Lu bronze drum, Ly–Tran Buddhist sculpture, stone steles, ancient coins and crackle-glaze ceramics — many designated national treasures, arranged chronologically for students.'),
      experience: L('Đi theo timeline từ tầng 1 lên 2. Góc chụp: cầu thang chính, hành lang kính màu và sân trong. Kết hợp dạo Hồ Gươm buổi sáng, ghé Nhà hát Lớn và phố Tràng Tiền mua sắm sau khi tham quan.', 'Walk the timeline from floor 1 to 2. Photogenic spots: the main stair, stained-glass corridor and inner court. Pair with a morning lake stroll, the Opera House and Trang Tien shopping.'),
      tips: L('Nghỉ trưa 12:00–13:30 — tránh đến giờ này. Gửi xe ở phố Tràng Tiền hoặc Lý Thái Tổ. Vé đoàn học sinh cần liên hệ trước để được hướng dẫn viên.', 'Closed midday 12:00–1:30 PM — avoid those hours. Park on Trang Tien or Ly Thai To. School groups should pre-book guides.'),
      views: 67300,
    }),
    art({
      slug: 'bao-tang-dan-toc-hoc', category: 'bao-tang', district: 'Cầu Giấy', timeStatus: 'mo-quanh-nam', costType: 'co-ban-ve',
      title: L('Bảo tàng Dân tộc học Việt Nam', 'Vietnam Museum of Ethnology'),
      excerpt: L('54 dân tộc anh em trong vườn xanh Nghĩa Đô — nhà sàn, nhà dài, lễ hội và nhạc cụ trong một trong những bảo tàng ngoài trời đẹp nhất Đông Nam Á.', 'All 54 ethnic groups in the green gardens of Nghia Do — stilt houses, longhouses, festivals and instruments in one of Southeast Asia’s finest open-air museums.'),
      address: 'Đường Nguyễn Văn Huyên, quận Cầu Giấy, Hà Nội',
      openingHours: L('08:30 – 17:30, Thứ Ba – Chủ Nhật. Đóng cửa Thứ Hai.', '8:30 AM – 5:30 PM, Tue–Sun. Closed Mondays.'),
      priceNote: L('50.000đ/người lớn; ưu đãi học sinh, sinh viên, trẻ em.', '50,000đ/adult; concessions available.'),
      schedule: L('Trống, Trưng bày ngoài trời + trong nhà; biểu diễn văn nghệ dân gian cuối tuần.', 'Drum Tower permanent indoor + outdoor displays; folk performances at weekends.'),
      dates: 'Mở quanh năm', mapsUrl: maps('Bảo tàng Dân tộc học Việt Nam Nguyễn Văn Huyên'),
      heroImage: IMG.halong, tags: ['Dân tộc học', 'Cầu Giấy', 'Gia đình'],
      overview: L('Khánh thành năm 1997, bảo tàng tại Nghĩa Đô được mệnh danh là một trong 25 bảo tàng đẹp nhất thế giới (CNN/Wikipedia bình chọn). Ngoài toà Trống Đồng hiện đại, khu vườn 15.385m² tái hiện nguyên bản nhà dài Ê Đê, nhà sàn Thái, lăng mộ Giarai, nhà rông Bahnar… với lối đi uốn lượn qua hồ nước và cây xanh.', 'Opened in 1997 in Nghia Do, the museum is often ranked among the world’s 25 most beautiful. Beyond the modern Drum building, its 15,385m² garden faithfully recreates Ede longhouses, Thai stilt houses, Giarai tombs and Bahnar rong houses along winding paths, ponds and mature trees.'),
      highlights: L('Hơn 27.000 hiện vật: trang phục, nhạc cụ, đồ dùng sinh hoạt của 54 dân tộc. Điểm nhấn là các công trình kiến trúc nguyên bản và hoạt động trải nghiệm — quay tơ, dệt vải, múa sạp, làm gốm — đặc biệt hấp dẫn trẻ em và du khách quốc tế.', 'Over 27,000 objects — costume, instruments and daily life of all 54 groups — plus full-scale original architecture and hands-on activities: silk reeling, weaving, bamboo dancing and pottery, beloved by children and international visitors.'),
      experience: L('Đi cả ngày cuối tuần: buổi sáng trong nhà, chiều dạo vườn nhà sàn, xem biểu diễn 15:00. Đứa trẻ sẽ mê khu trò chơi dân gian và hồ cá. Chụp ảnh đẹp ở nhà dài Ê Đê và cầu qua hồ.', 'Spend a full weekend day: indoors in the morning, outdoor houses and the 3 PM performance after. Children love the folk games and koi pond; the Ede longhouse and lake bridge are the photographic stars.'),
      tips: L('Mang mũ, nước uống, giày đi bộ — vườn rất rộng. Vé 50.000đ (sinh viên giảm). Gửi xe ô tô trong khuôn viên. Kết hợp chợ Nghĩa Tân buổi sáng hoặc cà phê Nguyễn Văn Huyên.', 'Bring a hat, water and walking shoes — the grounds are vast. Parking on site; pair with a morning at Nghia Tan market or coffee on Nguyen Van Huyen.'),
      views: 72600,
    }),
    art({
      slug: 'nha-tu-hoa-lo', category: 'bao-tang', district: 'Hoàn Kiếm', timeStatus: 'mo-quanh-nam', costType: 'co-ban-ve',
      title: L('Di tích Nhà tù Hoả Lò', 'Hoa Lo Prison Relic'),
      excerpt: L('“Hanoi Hilton” giữa phố cổ — di tích lịch sử xúc động bậc nhất Hà Nội, nơi kể câu chuyện kháng chiến bằng hiện vật và không gian nguyên bản.', 'The “Hanoi Hilton” in the Old Quarter — Hanoi’s most moving historic site, telling the resistance story through original spaces and artefacts.'),
      address: 'Số 1 phố Hoả Lò, quận Hoàn Kiếm, Hà Nội',
      openingHours: L('08:00 – 17:00 hằng ngày (kể cả lễ, Tết).', '8:00 AM – 5:00 PM daily, including holidays.'),
      priceNote: L('30.000đ/người lớn; giảm giá cho học sinh, sinh viên, cựu chiến binh.', '30,000đ/adult; concessions for students & veterans.'),
      schedule: L('Tham quan tự do theo tuyến; audio guide 5 ngôn ngữ; triển lãm chuyên đề theo năm.', 'Self-guided route; audio guides in 5 languages; annual thematic exhibitions.'),
      dates: 'Mở quanh năm', mapsUrl: maps('Di tích Nhà tù Hoả Lò Hà Nội'),
      heroImage: IMG.whiteArch, tags: ['Hoàn Kiếm', 'Lịch sử', 'Di tích'],
      overview: L('Xây dựng năm 1896 thời Pháp thuộc, Nhà tù Hoả Lò từng là nơi giam giữ hàng nghìn chiến sĩ yêu nước. Giữa phố cổ xô bồ, phần di tích còn lại gồm cổng chính, nhà tù nữ, xà lim, sân khổ sai… được giữ nguyên với tường đá và song sắt mang dấu thời gian.', 'Built in 1896 under French rule, Hoa Lo held thousands of patriots. Amid the bustle of the Old Quarter, the surviving relic — main gate, women’s quarter, cells and prisoner yard — preserves its stone walls and iron bars worn by time.'),
      highlights: L('Hiện vật gây xúc động mạnh: máy chém, xà lim tập thể, hầm ngầm, tranh và thư của các chiến sĩ, cùng chuyên đề “tinh thần Việt” kể về tù binh phi công Mỹ giai đoạn kháng chiến chống Mỹ. Không gian tối, hẹp tạo trải nghiệm lắng đọng hiếm có.', 'Deeply affecting exhibits: the guillotine, communal cells, underground tunnels, prisoners’ letters and paintings, plus a section on American POW pilots. Dark, narrow spaces create a rare, sobering atmosphere.'),
      experience: L('Đi chậm, đọc kỹ từng bảng chú thích. Audio guide giúp hiểu bối cảnh. Sau tham quan, dạo phố Hoả Lò – Phan Bội Châu, ghé quán cà phê có từ thời bao cấp hoặc chợ Hàng Bè gần đó.', 'Walk slowly and read every panel; the audio guide adds context. Afterwards, explore nearby Hoa Lo – Phan Boi Chau streets, a subsidy-era café or Hang Be market.'),
      tips: L('Không phù hợp trẻ quá nhỏ vì không khí nặng nề. Giữ trật tự, không ồn ào. Mở cửa cả ngày lễ — lựa chọn tốt cho dịp Tết khi nhiều điểm đóng cửa. Gửi xe cổng sau phố Hoả Lò.', 'Not ideal for very young children given the sombre tone. Keep voices low. Open on holidays when many sites close — a good Tet option. Park via the rear Hoa Lo gate.'),
      views: 68900,
    }),
    art({
      slug: 'trung-tam-22-hang-buom', category: 'khac', district: 'Hoàn Kiếm', timeStatus: 'dang-dien-ra', costType: 'mien-phi',
      title: L('Trung tâm Văn hoá Nghệ thuật 22 Hàng Buồm', '22 Hang Buom Cultural & Arts Centre'),
      excerpt: L('Ngôi nhà cổ phố Hàng Buồm (phố tơ lụa xưa) — triển lãm nghệ thuật, trình diễn và workshop thủ công miễn phí ngay trong phố cổ.', 'A heritage house on Hang Buom (the old silk street) — free exhibitions, performances and craft workshops in the heart of the Old Quarter.'),
      address: 'Số 22 phố Hàng Buồm, quận Hoàn Kiếm, Hà Nội',
      openingHours: L('09:00 – 18:00, Thứ Ba – Chủ Nhật.', '9:00 AM – 6:00 PM, Tue–Sun.'),
      priceNote: L('Miễn phí tham quan & triển lãm.', 'Free exhibitions.'),
      schedule: L('Triển lãm nghệ thuật thị giác, nhiếp ảnh; workshop thủ công cuối tuần (đăng ký trước).', 'Visual art & photography exhibitions; weekend craft workshops (pre-register).'),
      dates: 'Đang diễn ra', mapsUrl: maps('22 Hàng Buồm Hà Nội'),
      heroImage: IMG.lantern, tags: ['Phố cổ', 'Thủ công', 'Miễn phí'],
      overview: L('Nằm trên tuyến phố nghề Hàng Buồm xưa, trung tâm văn hoá tại số 22 là nhà cổ thương gia với mặt tiền hẹp, sân trong và mái ngói âm dương đặc trưng Phố cổ. Không gian được cải tạo tối giản để trở thành gallery, sân khấu nhỏ và xưởng nghề — nơi di sản gặp sáng tạo đương đại.', 'On historic Hang Buom silk street, No. 22 is a merchant’s heritage house — narrow facade, inner courtyard and yin-yang tiled roof typical of the Old Quarter — minimally adapted into a gallery, small stage and craft studio where heritage meets contemporary creation.'),
      highlights: L('Triển lãm luân phiên của nghệ sĩ trẻ, bộ sưu tập ảnh phố cổ, khu trưng bày nghề truyền thống: sơn mài, tranh dân gian, lụa… Cuối tuần có workshop làm đèn lồng, in tranh Hàng Trống và trình diễn nhạc cụ dân tộc trong sân nhà cổ.', 'Rotating exhibitions by young artists, Old Quarter photography and displays of traditional crafts — lacquer, folk painting, silk — with weekend lantern-making, Hang Trong print workshops and traditional music in the courtyard.'),
      experience: L('Ghé vào sáng sớm để dạo Hàng Buồm khi phố còn yên tĩnh, xem triển lãm, rồi đi bộ sang Hàng Mã, Hàng Lược mua đồ thủ công. Góc chụp: mặt tiền nhà số 22 và sân trong rợp bóng.', 'Come early when Hang Buom is quiet, see the exhibition, then walk to Hang Ma and Hang Luoc for crafts. Best photos: the No. 22 facade and its shaded courtyard.'),
      tips: L('Miễn phí vé nhưng workshop cần đăng ký và giới hạn người. Phố cổ đông cuối tuần — đi bộ là lựa chọn tối ưu. Kết hợp tour “phố nghề” Hàng Đào – Hàng Ngang – Hàng Buồm.', 'Entry free; workshops need registration. The Old Quarter is busy at weekends — walk. Combine the craft-street loop Hang Dao – Hang Ngang – Hang Buom.'),
      views: 41200,
    }),
    art({
      slug: 'manzi-art-space', category: 'khac', district: 'Ba Đình', timeStatus: 'dang-dien-ra', costType: 'mien-phi',
      title: L('Manzi Art Space', 'Manzi Art Space'),
      excerpt: L('Không gian nghệ thuật độc lập được yêu thích nhất Hà Nội tại ngõ trong phố Phan Huy Ích — triển lãm, chiếu phim và cà phê nghệ thuật rất “chất”.', 'Hanoi’s best-loved independent art space down an alley off Phan Huy Ich — exhibitions, screenings and very good art coffee.'),
      address: 'Ngõ 14 phố Phan Huy Ích, quận Ba Đình, Hà Nội',
      openingHours: L('09:00 – 18:00, Thứ Ba – Chủ Nhật; quầy cà phê mở đến tối.', '9:00 AM – 6:00 PM Tue–Sun; café into the evening.'),
      priceNote: L('Miễn phí tham quan triển lãm.', 'Free exhibitions.'),
      schedule: L('Triển lãm nghệ thuật đương đại + chiếu phim nghệ thuật định kỳ; talk & workshop theo sự kiện.', 'Contemporary exhibitions + regular art screenings; talks & workshops per programme.'),
      dates: 'Đang diễn ra', mapsUrl: maps('Manzi Art Space Phan Huy Ích Hà Nội'),
      heroImage: IMG.gallery2, tags: ['Độc lập', 'Ba Đình', 'Cà phê nghệ thuật'],
      overview: L('Ẩn trong ngõ yên tĩnh phố Phan Huy Ích, Manzi kết hợp gallery trắng tối giản và quán cà phê sân vườn — mô hình art space kiểu châu Âu hiếm hoi tại Hà Nội. Đây là nơi sinh viên mỹ thuật, giới sáng tạo và du khách quốc tế gặp gỡ.', 'Hidden down a quiet alley off Phan Huy Ich, Manzi pairs a minimalist white gallery with a garden café — a rare European-style art space where art students, creatives and travellers meet.'),
      highlights: L('Chương trình triển lãm chất lượng cao hướng đến nghệ sĩ Việt Nam và khu vực: hội hoạ, sắp đặt, trình diễn và dự án nghiên cứu dài hạn. Thư viện nghệ thuật nhỏ với sách ngoại văn là điểm cộng lớn cho người yêu lý thuyết mỹ thuật.', 'A high-quality programme championing Vietnamese and regional artists: painting, installation, performance and long-term research projects. The small art library of foreign titles is a treasure for theory lovers.'),
      experience: L('Đi chiều muộn: xem triển lãm, cà phê sân vườn khi nắng xiên, đọc sách nghệ thuật. Cuối tuần thường có screening phim độc lập và talk với nghệ sĩ — theo dõi fanpage Manzi để cập nhật.', 'Go late afternoon: exhibition, garden coffee in slanted sun, art books. Weekends often bring indie screenings and artist talks — follow Manzi’s fanpage.'),
      tips: L('Ngõ nhỏ — đi bộ/xe máy vào trong, gửi xe đầu ngõ. Không gian yên tĩnh, phù hợp làm việc nhẹ nhàng. Kết hợp đi dạo phố Phan Huy Ích – Nguyễn Trường Tộ, khu cafe Hà Nội rất “vibe”.', 'A small alley — walk or ride in and park at its head. Calm and work-friendly. Pair with the café-lined Phan Huy Ich – Nguyen Truong To neighbourhood.'),
      views: 44800,
    }),
    art({
      slug: 'complex-01', category: 'khac', district: 'Đống Đa', timeStatus: 'dang-dien-ra', costType: 'co-ban-ve',
      title: L('Complex 01 — Tổ hợp sáng tạo Đống Đa', 'Complex 01 Creative Compound'),
      excerpt: L('Nhà máy cũ thành tổ hợp sáng tạo: gallery, shop, quán cà phê và sự kiện giới trẻ — “thánh địa check-in” công nghiệp ngay giữa Đống Đa.', 'A former factory turned creative compound: galleries, indie shops, cafés and youth events — an industrial check-in landmark in Dong Da.'),
      address: 'Tổ hợp Complex 01, phố Tây Sơn, quận Đống Đa, Hà Nội',
      openingHours: L('09:00 – 22:00 hằng ngày; sự kiện tối theo lịch.', '9:00 AM – 10:00 PM daily; evening events per schedule.'),
      priceNote: L('Vào cổng miễn phí; vé sự kiện/workshop tuỳ chương trình (50.000đ – 250.000đ).', 'Free entry; event/workshop tickets 50,000đ – 250,000đ.'),
      schedule: L('Triển lãm, chợ phiên sáng tạo, workshop và đêm nhạc cuối tuần.', 'Exhibitions, creative markets, workshops and weekend music nights.'),
      dates: 'Đang diễn ra', mapsUrl: maps('Complex 01 Tây Sơn Đống Đa Hà Nội'),
      heroImage: IMG.neon, tags: ['Check-in', 'Giới trẻ', 'Sự kiện'],
      overview: L('Khu nhà xưởng cũ trên phố Tây Sơn được “hô hấp” thành Complex 01 — giữ nguyên khung thép, tường gạch và biển hiệu cũ, lấp đầy bằng gallery, studio, shop đồ sáng tạo và quán cà phê sân. Kiến trúc công nghiệp thô mộc là phông nền hoàn hảo cho mọi concept ảnh.', 'A former factory on Tay Son street reborn as Complex 01 — steel frames, brick walls and vintage signs intact, filled with galleries, studios, creative shops and a courtyard café. Raw industrial architecture is the perfect backdrop for any photo concept.'),
      highlights: L('Điểm nhấn là các triển lãm ảnh/đồ hoạ của giới trẻ, pop-up store của local brand, và chuỗi workshop “handmade weekend”: làm nến, in lụa, vẽ tote… Buổi tối cuối tuần thường có DJ set / acoustic trong sân xưởng.', 'Youth photography and illustration shows, local-brand pop-ups and “handmade weekend” workshops — candle-making, screen printing, tote painting — plus weekend acoustic and DJ nights in the factory yard.'),
      experience: L('Đi chiều đến tối để chụp ảnh “industrial chic” và tham gia sự kiện. Quán cà phê trong sân rất được lòng giới sáng tạo — laptop-friendly ban ngày, sôi động buổi tối.', 'Come afternoon into evening for industrial-chic photos and events. The courtyard café is a creative hub — laptop-friendly by day, buzzing by night.'),
      tips: L('Gửi xe máy ngay trong cổng (có phí). Sự kiện cuối tuần đông — đặt vé workshop trước. Kết hợp dạo chùa Láng, phố Tây Sơn ẩm thực và ga Cát Linh xem tàu trên cao.', 'Park inside the gate (fee). Weekend events draw crowds — pre-book workshops. Pair with Chua Lang pagoda, Tay Son food street and a ride on the elevated metro at Cat Linh.'),
      views: 52300,
    }),
    art({
      slug: 'workshop-gom-tay-ho', category: 'trien-lam-workshop', district: 'Tây Hồ', timeStatus: 'sap-dien-ra', costType: 'co-ban-ve',
      title: L('Workshop gốm Bát Tràng tại studio Tây Hồ', 'Bat Trang Pottery Workshop at a Tay Ho Studio'),
      excerpt: L('Tự tay chuốt một chiếc bình gốm rồi để người thợ nung men Bát Tràng — trải nghiệm thủ công thư giãn bậc nhất ven Hồ Tây cuối tuần.', 'Wheel-throw your own vessel and have it glazed in Bat Trang style — the most relaxing hands-on craft by West Lake at weekends.'),
      address: 'Studio gốm, khu ven Hồ Tây, quận Tây Hồ, Hà Nội (hẹn trước qua fanpage)',
      openingHours: L('Ca sáng 09:00 & ca chiều 14:30, Thứ Bảy – Chủ Nhật.', '9:00 AM & 2:30 PM sessions, Sat–Sun.'),
      priceNote: L('150.000đ – 300.000đ/người (gồm đất, men, nung 2 tác phẩm).', '150,000đ – 300,000đ/person incl. clay, glaze & firing of 2 pieces.'),
      schedule: L('90 phút: làm quen đất → chuốt bàn xoay → trang trí men → chọn màu nung; nhận sản phẩm sau 7–10 ngày.', '90 minutes: clay → wheel → glaze decorating → firing colour; collect pieces in 7–10 days.'),
      dates: 'Cuối tuần hằng tuần', mapsUrl: maps('Workshop gốm Hồ Tây Hà Nội'),
      heroImage: IMG.pottery1, tags: ['Gốm Bát Tràng', 'Workshop', 'Tây Hồ'],
      overview: L('Studio gốm ven Hồ Tây trong căn nhà vườn yên tĩnh, bàn xoay đặt cạnh cửa sổ nhìn ra mặt nước. Nghệ nhân trẻ từng tu nghiệp ở Bát Tràng hướng dẫn từng bước, từ nhào đất, lấy cân tâm đến chuốt miệng bình — một buổi sáng chậm rãi đúng nghĩa.', 'A pottery studio in a quiet garden house by West Lake, wheels by windows over the water. Young artisans trained in Bat Trang guide every step — wedging, centring, pulling the wall — a genuinely slow Saturday morning.'),
      highlights: L('Trải nghiệm gồm chuốt 2 tác phẩm (bình/chén), học pha men rạn, men lam truyền thống và ký tên dưới đáy. Sản phẩm được nung lò địa phương, men chảy tự nhiên tạo hoa văn không trùng lặp — món quà thủ công duy nhất mang về nhà.', 'Make two pieces (vase/bowls), learn crackle and traditional blue glazes, and sign the bases. Fired locally, the glaze flows into unrepeatable patterns — a truly one-of-a-kind handmade souvenir.'),
      experience: L('Đến sớm uống trà, chụp ảnh tay dính đất bên cửa sổ. Hồ Tây buổi sáng mát lành. Sau workshop, đạp xe quanh hồ, ăn bánh tôm Hồ Tây hoặc cafe ven đường Thanh Niên.', 'Arrive early for tea and clay-covered-hands photos by the window. Mornings by the lake are cool. Afterwards cycle the lake, eat Ho Tay shrimp cakes or coffee along Thanh Nien street.'),
      tips: L('Mặc đồ dễ dính đất, cột tóc, tháo nhẫn. Đặt chỗ trước cuối tuần. Sản phẩm gửi lại studio nung — nhớ lưu biên nhận. Kết hợp làng hoa Quảng Bá mùa thu hoặc phủ Tây Hồ tâm linh.', 'Wear clothes that can take clay; tie hair back, remove rings. Book ahead for weekends and keep your collection receipt. Pair with Quang Ba flower village in autumn.'),
      views: 38700,
    }),
    art({
      slug: 'bao-tang-phu-nu', category: 'bao-tang', district: 'Hai Bà Trưng', timeStatus: 'mo-quanh-nam', costType: 'co-ban-ve',
      title: L('Bảo tàng Phụ nữ Việt Nam', 'Vietnamese Women’s Museum'),
      excerpt: L('Không gian tôn vinh phụ nữ Việt qua các thời kỳ — từ nữ tướng Bà Trưng đến áo dài, nghề truyền thống và phụ nữ đương đại, trong toà kiến trúc Pháp đẹp ở Lý Thường Kiệt.', 'Honouring Vietnamese women across history — from the Trung sisters to ao dai, traditional trades and today — in a beautiful French building on Ly Thuong Kiet.'),
      address: 'Số 36 phố Lý Thường Kiệt, quận Hoàn Kiếm (giáp Hai Bà Trưng), Hà Nội',
      openingHours: L('08:00 – 17:00 hằng ngày.', '8:00 AM – 5:00 PM daily.'),
      priceNote: L('40.000đ/người lớn; ưu đãi theo đối tượng.', '40,000đ/adult; concessions apply.'),
      schedule: L('Trưng bày thường trực 4 tầng + triển lãm chuyên đề; tour thuyết minh theo yêu cầu.', 'Four-floor permanent displays + thematic shows; guided tours on request.'),
      dates: 'Mở quanh năm', mapsUrl: maps('Bảo tàng Phụ nữ Việt Nam Lý Thường Kiệt'),
      heroImage: IMG.galleryWall, tags: ['Phụ nữ', 'Di sản', 'Áo dài'],
      overview: L('Toà nhà Pháp năm 1920s tại phố Lý Thường Kiệt được cải tạo thành bảo tàng chuyên đề phụ nữ đầu tiên tại Việt Nam. Không gian trưng bày hiện đại, giàu cảm xúc với ảnh tư liệu, hiện vật nghề nghiệp và các góc tương tác viết thư, may vá, nghe chuyện kể của các thế hệ nữ.', 'A 1920s French building on Ly Thuong Kiet reimagined as Vietnam’s first museum dedicated to women. Modern, emotive displays mix documentary photography, occupational artefacts and interactive corners — letter-writing, sewing, listening to women’s stories across generations.'),
      highlights: L('Bốn tầng kể bốn câu chuyện: phụ nữ trong lịch sử (Bà Trưng, Bà Triệu), trong gia đình & nghề truyền thống (dệt lụa, làm gốm, tranh dân gian), trong kháng chiến và phụ nữ thời đổi mới – hội nhập (doanh nhân, nghệ sĩ, nhà khoa học). Bộ sưu tập áo dài qua các thập kỷ là điểm nhấn thị giác.', 'Four floors, four stories: women in history (the Trung and Trieu sisters), family and traditional trades (silk, pottery, folk painting), resistance years and women in the reform era — entrepreneurs, artists, scientists. The decades-spanning ao dai collection is a visual highlight.'),
      experience: L('Đi chậm, dành thời gian ở góc “ký ức” nghe kể chuyện bằng tai nghe. Cửa hàng lưu niệm bán sản phẩm thủ công do phụ nữ các làng nghề làm — mua quà rất có ý nghĩa. Sân trong có cây xanh và ghế nghỉ.', 'Take it slowly, lingering at the memory corner with its audio stories. The gift shop sells crafts made by women’s village collectives — meaningful souvenirs. The green courtyard offers a rest.'),
      tips: L('Kết hợp dạo phố cổ, Nhà thờ Lớn và Hồ Gươm cuối tuần. Gửi xe ở Lý Thường Kiệt / Lê Văn Linh. Chương trình “Ngày của mẹ” và 8/3 có nhiều hoạt động đặc biệt — theo dõi fanpage bảo tàng.', 'Combine with the Old Quarter, St Joseph’s Cathedral and Hoan Kiem Lake. Park on Ly Thuong Kiet. Mother’s Day and March 8 bring special programmes — check the museum fanpage.'),
      views: 33900,
    }),
    art({
      slug: 'workshop-tranh-hang-trong', category: 'trien-lam-workshop', district: 'Hoàn Kiếm', timeStatus: 'sap-dien-ra', costType: 'co-ban-ve',
      title: L('Workshop in tranh dân gian Hàng Trống — Phố cổ', 'Hang Trong Folk Painting Print Workshop — Old Quarter'),
      excerpt: L('Tự tay in một bức tranh Hàng Trống bằng mộc bản gỗ lê truyền thống — trải nghiệm di sản sống động ngay tại phố nghề Hàng Trống.', 'Print your own Hang Trong folk painting from a traditional pear-wood block — living heritage in its namesake Old Quarter street.'),
      address: 'Không gian di sản phố Hàng Trống, quận Hoàn Kiếm, Hà Nội',
      openingHours: L('09:00 – 11:30 & 14:00 – 16:30 cuối tuần.', 'Weekend sessions 9:00–11:30 AM & 2:00–4:30 PM.'),
      priceNote: L('100.000đ – 200.000đ/người (gồm giấy dó, màu thủ công, khung tranh).', '100,000đ – 200,000đ/person incl. do paper, handmade colours & frame.'),
      schedule: L('120 phút: nghe kể nguồn gốc tranh Hàng Trống → in từng màu → bồi giấy → đóng khung mang về.', '120 minutes: the story of Hang Trong painting → printing colour by colour → mounting → framing to take home.'),
      dates: 'Cuối tuần hằng tuần', mapsUrl: maps('Hàng Trống Hà Nội tranh dân gian'),
      heroImage: IMG.artSupplies, tags: ['Tranh dân gian', 'Di sản', 'Phố cổ'],
      overview: L('Phố Hàng Trống xưa là nơi ra đời dòng tranh dân gian cùng tên với Đông Hồ, nổi tiếng với tranh thờ, tranh Tết và màu sắc rực rỡ vẽ tay trên giấy dó. Workshop tại chính con phố này giúp người tham gia chạm vào một di sản đang được các nghệ nhân trẻ hồi sinh.', 'Hang Trong street gave its name to a folk painting lineage alongside Dong Ho — famous for worship and Tet paintings in vivid hand-applied colour on do paper. A workshop on the very street lets you touch a heritage young artisans are reviving.'),
      highlights: L('Dưới sự hướng dẫn của nghệ nhân, bạn sẽ in các mẫu kinh điển: “Cá chép trông trăng”, “Chợ quê”, “Vinh quy” bằng mộc bản khắc tay — mỗi màu là một bản khắc riêng, phải phết màu sáp ong thủ công. Thành phẩm được bồi lụa, đóng khung gỗ và ký tên.', 'Guided by artisans, print classics — “Carp watching the moon”, “Village market”, “The scholar’s return” — each colour from its own hand-carved block with beeswax-based pigment. Finished pieces are silk-mounted, wood-framed and signed.'),
      experience: L('Không gian workshop trưng bày nhiều mộc bản cổ và tranh gốc. Tiếng kể chuyện nghệ nhân, mùi màu bột và giấy dó tạo nên trải nghiệm rất “Hà Nội xưa”. Chụp ảnh quá trình in rất đẹp cho mạng xã hội.', 'The studio displays antique blocks and original paintings; artisans’ stories, pigment and do-paper scents make it pure old Hanoi. Process photos turn out beautifully.'),
      tips: L('Mặc đồ không sợ dính màu. Đặt chỗ trước vì lớp giới hạn 12 người. Kết hợp dạo Nhà thờ Lớn, phố Hàng Trống – Hàng Gai mua lụa và đồ lưu niệm. Sản phẩm mang về ngay trong ngày.', 'Wear clothes that can take pigment stains. Book ahead — classes cap at 12. Pair with St Joseph’s Cathedral and silk shopping on Hang Gai; take your framed piece home the same day.'),
      views: 29600,
    }),
    art({
      slug: 'trien-lam-heritage-space', category: 'trien-lam-workshop', district: 'Nam Từ Liêm', timeStatus: 'sap-dien-ra', costType: 'mien-phi',
      title: L('Triển lãm nghệ thuật sắp đặt tại Heritage Space', 'Installation Art Exhibition at Heritage Space'),
      excerpt: L('Không gian nghệ thuật trong tháp Dolphin Plaza Mỹ Đình — triển lãm sắp đặt & trình diễn kết hợp nghệ sĩ Việt – Hàn, mở cửa miễn phí mùa cuối năm.', 'An art space inside Dolphin Plaza, My Dinh — installation & performance by Vietnamese–Korean artists, free this season.'),
      address: 'Tầng 1, Dolphin Plaza, 28 Trần Bình, quận Nam Từ Liêm, Hà Nội',
      openingHours: L('09:00 – 19:00, Thứ Ba – Chủ Nhật (nghỉ Thứ Hai).', '9:00 AM – 7:00 PM Tue–Sun (closed Mondays).'),
      priceNote: L('Miễn phí tham quan triển lãm.', 'Free admission.'),
      schedule: L('Khai mạc tháng 12/2026; nghệ sĩ talk cuối tuần khai mạc & bế mạc.', 'Opens December 2026; artist talks on opening/closing weekends.'),
      dates: '20/12/2026 – 15/02/2027 (sắp diễn ra)', mapsUrl: maps('Heritage Space Dolphin Plaza Mỹ Đình'),
      heroImage: IMG.darkPaint, tags: ['Sắp đặt', 'Việt – Hàn', 'Mỹ Đình'],
      overview: L('Heritage Space tại Dolphin Plaza là gallery tư nhân lâu năm ở Mỹ Đình, thường xuyên tổ chức trao đổi nghệ thuật Việt Nam – Hàn Quốc và khu vực. Không gian tầng trệt rộng, trần cao, phù hợp các sắp đặt quy mô lớn và trình diễn trực tiếp mà ít gallery nào tại Hà Nội đáp ứng được.', 'Heritage Space at Dolphin Plaza is a long-standing private gallery in My Dinh hosting Vietnam–Korea artistic exchanges. Its tall ground-floor hall suits large installations and live performance few Hanoi galleries can accommodate.'),
      highlights: L('Mùa triển lãm cuối năm quy tụ nghệ sĩ sắp đặt, video art và trình diễn của Việt Nam – Hàn Quốc với chủ đề ký ức đô thị và di sản phi vật thể. Nhiều tác phẩm tương tác với ánh sáng, âm thanh và vật liệu tái chế — trải nghiệm đa giác quan cho người xem.', 'This season gathers Vietnamese–Korean installation, video and performance artists around urban memory and intangible heritage. Interactive light, sound and recycled-material works offer a multisensory experience.'),
      experience: L('Đi buổi chiếu sáng tự nhiên qua kính mặt tiền buổi sáng chụp rất đẹp. Buổi tối cuối tuần có talk với nghệ sĩ. Kết hợp dạo Mỹ Đình, sân vận động quốc gia và phố ẩm thực Trần Bình.', 'Morning daylight through the glazed facade photographs beautifully. Weekend evenings bring artist talks. Pair with My Dinh stadium area and Tran Binh food street.'),
      tips: L('Miễn phí nhưng nên theo dõi lịch talk để gặp nghệ sĩ. Gửi xe hầm Dolphin Plaza. Tránh Thứ Hai (đóng cửa). Kết hợp workshop nghệ sĩ cuối tuần nếu có thông báo.', 'Free entry — follow the talk schedule to meet artists. Park in the Dolphin Plaza basement; closed Mondays. Watch for weekend artist workshops.'),
      views: 18400,
    }),
    art({
      slug: 'bao-tang-lich-su-quan-su', category: 'bao-tang', district: 'Ba Đình', timeStatus: 'mo-quanh-nam', costType: 'mien-phi',
      title: L('Bảo tàng Lịch sử Quân sự Việt Nam', 'Vietnam Military History Museum'),
      excerpt: L('Kỳ đài Thăng Long – Hà Nội và kho tàng hiện vật kháng chiến trong khuôn viên Hoàng thành — tham quan miễn phí, giàu tư liệu cho học sinh, sinh viên.',
      'Thang Long Flag Tower and a vast collection of resistance artefacts inside the Imperial Citadel — free entry, rich in material for students.'),
      address: '28A Điện Biên Phủ, quận Ba Đình, Hà Nội (trong Hoàng thành Thăng Long)',
      openingHours: L('08:00 – 16:30, Thứ Ba – Thứ Sáu & cuối tuần theo lịch di tích.', '8:00 AM – 4:30 PM, Tue–Fri & weekends per heritage site schedule.'),
      priceNote: L('Miễn phí tham quan (khu di tích Hoàng thành có vé riêng theo quy định).', 'Free museum entry (Citadel heritage zone ticketed separately).'),
      schedule: L('Trưng bày theo các thời kỳ kháng chiến; thuyết minh tập thể cho trường học theo lịch đăng ký.', 'Period galleries on resistance eras; group tours for schools by booking.'),
      dates: 'Mở quanh năm', mapsUrl: maps('Bảo tàng Lịch sử Quân sự Việt Nam Điện Biên Phủ'),
      heroImage: IMG.cityDusk, tags: ['Quân sự', 'Hoàng thành', 'Miễn phí'],
      overview: L('Tọa lạc trong Hoàng thành Thăng Long với Kỳ đài cao 41m — biểu tượng của Hà Nội — bảo tàng lưu giữ hàng chục nghìn hiện vật, vũ khí, tư liệu về 30 năm kháng chiến và xây dựng đất nước. Kiến trúc hành chính Pháp xen kẽ sân vườn cổ kính tạo không gian tham quan trang nghiêm.', 'Inside the Thang Long Imperial Citadel beneath the 41-metre Flag Tower — a symbol of Hanoi — the museum holds tens of thousands of artefacts, weapons and documents from 30 years of resistance and nation-building, between French administrative buildings and ancient courtyards.'),
      highlights: L('Điểm nhấn: máy bay, xe tăng và pháo trưng bày ngoài trời, bản đồ các chiến dịch lớn (Điện Biên Phủ, Đường mòn Hồ Chí Minh), thư – nhật ký chiến sĩ và các chuyên đề về lực lượng vũ trang nhân dân. Rất phù hợp cho chuyến đi thực tế của lớp học lịch sử.', 'Outdoor aircraft, tanks and artillery; campaign maps (Dien Bien Phu, the Ho Chi Minh Trail), soldiers’ letters and diaries, and galleries on the people’s armed forces — ideal for history class field trips.'),
      experience: L('Leo Kỳ đài ngắm toàn cảnh trung tâm Ba Đình – Hoàn Kiếm từ trên cao. Chụp ảnh xe tăng, máy bay ngoài sân rất ấn tượng cho các bạn trẻ yêu lịch sử và kỹ thuật quân sự.', 'Climb the Flag Tower for a panorama over Ba Dinh–Hoan Kiem. Tanks and aircraft in the yard make striking photos for history and technology enthusiasts.'),
      tips: L('Mang giấy tờ tuỳ thân khi vào khu di tích. Tránh buổi trưa nắng gắt. Kết hợp tham quan Đoan Môn, di tích 18 Hoàng Diệu (hầm chỉ huy) ngay trong Hoàng thành.', 'Carry ID into the heritage zone. Avoid harsh midday sun. Combine with Doan Mon Gate and the 18 Hoang Dieu command bunker inside the Citadel.'),
      views: 31400,
    }),
    art({
      slug: 'hoi-nghi-am-nhac-pho-co', category: 'su-kien-van-hoa', district: 'Hoàn Kiếm', timeStatus: 'sap-dien-ra', costType: 'co-ban-ve',
      title: L('Đêm nhạc dân tộc & Fusion tại phố đi bộ Hồ Gươm', 'Folk & Fusion Music Night at Hoan Kiem Walking Street'),
      excerpt: L('Đàn tranh, đàn bầu gặp beat điện tử bên Hồ Gươm — đêm nhạc fusion ngoài trời cuối tuần tại phố đi bộ, quy tụ các nghệ sĩ trẻ biểu diễn nhạc cụ truyền thống.',
      'Dan tranh and dan bau meet electronic beats by the lake — a weekend open-air fusion night on the walking street with young traditional-instrument artists.'),
      address: 'Phố đi bộ Hồ Hoàn Kiếm (đoạn Đinh Tiên Hoàng), quận Hoàn Kiếm, Hà Nội',
      openingHours: L('20:00 – 22:00 tối Thứ Bảy & Chủ Nhật sắp tới.', '8:00–10:00 PM this Saturday & Sunday.'),
      priceNote: L('Mở cửa tự do (khu vực khán đài ưu tiên bán vé 150.000đ).', 'Open access; priority seating 150,000đ.'),
      dates: 'Thứ Bảy – Chủ Nhật sắp tới', mapsUrl: maps('Phố đi bộ Hồ Gươm Đinh Tiên Hoàng'),
      heroImage: IMG.concert, tags: ['Âm nhạc', 'Fusion', 'Phố đi bộ'],
      overview: L('Phố đi bộ Hồ Gươm cuối tuần trở thành sân khấu ngoài trời bên mặt nước Hồ Hoàn Kiếm. Sân khấu dựng tại đoạn Đinh Tiên Hoàng với hệ thống ánh sáng LED và âm thanh hiện đại, giữa hàng cây cổ thụ và tháp Rùa thấp thoáng trong sương đêm.', 'The Hoan Kiem walking street becomes an open-air stage by the lake. The Đinh Tien Hoang stage pairs LED lighting and modern sound with ancient trees and Turtle Tower glimpsed through evening mist.'),
      highlights: L('Chương trình kết hợp nhạc cụ dân tộc (đàn tranh, đàn bầu, sáo trúc, trống) với beat điện tử và DJ set — các nghệ sĩ trẻ từng biểu diễn tại festival quốc tế. Xen kẽ là màn múa lân, trình diễn áo dài và tương tác cùng khán giả quanh hồ.', 'Traditional instruments (dan tranh, dan bau, bamboo flute, drums) fuse with electronic beats and DJ sets by young artists seasoned on international stages, interleaved with lion dance, ao dai showcases and audience interaction around the lake.'),
      experience: L('Đến từ 19:00 để dạo phố đi bộ, chụp ảnh Tháp Rùa hoàng hôn rồi chọn vị trí sân khấu. Không khí lễ hội, rất hợp gia đình và nhóm bạn trẻ. Sau chương trình, phố ẩm thực Hàng Bài – Phan Chu Trinh mở đến khuya.', 'Arrive from 7 PM: stroll the walking street, catch Turtle Tower at sunset, then claim a stage spot. Festive and family-friendly; afterwards, Hang Bai food street runs late.'),
      tips: L('Đây là sự kiện sắp tới — đến sớm giữ chỗ tốt. Giữ đồ cá nhân cẩn thận nơi đông người. Phố đi bộ cấm xe — gửi xe ở Lý Thái Tổ, Trần Hưng Đạo. Kiểm tra thời tiết trước khi đi.', 'This weekend only — arrive early for good spots. Mind belongings in crowds. The walking street is car-free: park on Ly Thai To / Tran Hung Dao and check the weather.'),
      views: 47200,
    }),
    art({
      slug: 'khong-gian-checkpoint', category: 'khac', district: 'Hoàn Kiếm', timeStatus: 'dang-dien-ra', costType: 'mien-phi',
      title: L('CHECKPOINT — Điểm hẹn sách nghệ thuật', 'CHECKPOINT — Art Book Space'),
      excerpt: L('Nhà sách nghệ thuật và không gian thử nghiệm nhỏ tại phố cổ — nơi sách ảnh, tạp chí indie và triển lãm mini gặp nhau, điểm dừng chân của giới sáng tạo.',
      'An art bookshop and small experimental space in the Old Quarter — photobooks, indie magazines and mini exhibitions for creatives.'),
      address: 'Khu phố cổ, quận Hoàn Kiếm, Hà Nội (theo hướng dẫn khi đăng ký sự kiện)',
      openingHours: L('10:00 – 19:00, Thứ Năm – Chủ Nhật.', '10:00 AM – 7:00 PM, Thu–Sun.'),
      priceNote: L('Miễn phí tham quan; sách & ấn phẩm bán trực tiếp tại không gian.', 'Free entry; publications sold on site.'),
      schedule: L('Triển lãm sách nghệ thuật luân phiên; workshop biên tập & in ấn cuối tuần.', 'Rotating art-book exhibitions; weekend editing & print workshops.'),
      dates: 'Đang diễn ra', mapsUrl: maps('CHECKPOINT art book Hanoi Hoàn Kiếm'),
      heroImage: IMG.library3, tags: ['Sách nghệ thuật', 'Indie', 'Phố cổ'],
      overview: L('CHECKPOINT là mô hình không gian trải nghiệm quy mô nhỏ tại phố cổ, nơi trưng bày sách ảnh, zine, tạp chí indie và các dự án in ấn thử nghiệm của nghệ sĩ Việt Nam, khu vực. Không gian mộc mạc với kệ gỗ, bàn dài và ánh sáng vàng ấm — rất “sống chậm”.', 'CHECKPOINT is a small creative space in the Old Quarter showing photobooks, zines, indie magazines and experimental print projects by Vietnamese and regional artists. Wooden shelves, a long table and warm light make it deeply slow-living.'),
      highlights: L('Kệ sách nghệ thuật nhập khẩu và tự xuất bản, khu vực đọc miễn phí, triển lãm mini về nhiếp ảnh đường phố Hà Nội và workshop làm zine / in riso. Đây cũng là điểm hẹn của cộng đồng xuất bản độc lập tại Hà Nội.', 'Imported and self-published art books, a free reading corner, mini exhibitions on Hanoi street photography and zine/risograph workshops — a hub for the city’s indie publishing community.'),
      experience: L('Ngồi đọc sách, ngắm phố cổ qua cửa sổ, trò chuyện với người làm sách. Không gian nhỏ nên rất yên tĩnh — phù hợp cho ai muốn nạp lại năng lượng sáng tạo giữa phố cổ ồn ào.', 'Read, watch the Old Quarter from the window, chat with the makers. Small and quiet — perfect to recharge creativity amid the rightly noisy Old Quarter.'),
      tips: L('Không gian nhỏ, nên đi nhóm dưới 6 người. Giờ mở cửa giới hạn cuối tuần — kiểm tra fanpage trước khi đến. Kết hợp dạo phố cổ, Nhà thờ Lớn và các gallery quanh đó.', 'Small space — come in groups under six. Weekend hours only; check the fanpage before visiting. Pair with the Cathedral and nearby galleries.'),
      views: 15800,
    }),
  ];
  // Concrete calendar windows + taxonomy overrides ([CTĐ26] BND)
  const bySlug = (s: string) => list.find((a) => a.slug === s)!;
  Object.assign(bySlug('tour-dem-van-mieu'), { category: 'su-kien-van-hoa', startDate: '2026-12-18', endDate: '2026-12-20' });
  Object.assign(bySlug('hoi-nghi-am-nhac-pho-co'), { category: 'su-kien-van-hoa', timeStatus: 'sap-dien-ra', startDate: '2026-12-19', endDate: '2026-12-20', costType: 'mien-phi' });
  Object.assign(bySlug('vcca-tri-en-lam-nghe-thuat'), { startDate: '2026-11-15', endDate: '2027-02-28' });
  Object.assign(bySlug('trien-lam-heritage-space'), { startDate: '2026-12-20', endDate: '2027-02-15' });
  Object.assign(bySlug('workshop-gom-tay-ho'), { timeStatus: 'sap-dien-ra', startDate: '2026-12-19', endDate: '2026-12-20' });
  Object.assign(bySlug('workshop-tranh-hang-trong'), { timeStatus: 'sap-dien-ra', startDate: '2026-12-19', endDate: '2026-12-20' });
  Object.assign(bySlug('manzi-art-space'), { startDate: '2026-11-01', endDate: '2027-01-31' });
  Object.assign(bySlug('trung-tam-22-hang-buom'), { startDate: '2026-10-01', endDate: '2027-03-31' });
  Object.assign(bySlug('complex-01'), { startDate: '2026-12-01', endDate: '2027-01-31' });
  Object.assign(bySlug('khong-gian-checkpoint'), { startDate: '2026-11-01', endDate: '2027-01-31' });
  return list;
}

export function seedEssays(): PhotoEssay[] {
  const E = (id: string, slug: string, title: any, excerpt: any, cover: string, shift: number, location: string, tags: string[], date: string): PhotoEssay => ({
    id, slug, title, excerpt, cover, location, tags, date, author: 'Chấm Toạ Độ',
    gallery: gallery(cover, shift, ['Ảnh bìa', 'Chi tiết kiến trúc', 'Ánh sáng tự nhiên', 'Không gian trưng bày', 'Con người & trải nghiệm', 'Góc nhìn khác']),
  });
  return [
    E('pe1', 'bo-anh-kim-tu-thap-bao-tang-ha-noi', L('Bộ ảnh: Kim tự tháp ngược — Bảo tàng Hà Nội', 'Photo Essay: The Inverted Pyramid — Hanoi Museum'),
      L('Ngắm kiến trúc biểu tượng của Bảo tàng Hà Nội qua những ô kính khổng lồ, mặt nước phản chiếu và cầu thang xoắn giếng trời — bộ ảnh kiến trúc được yêu thích nhất của Chấm Toạ Độ.', 'Admire the Hanoi Museum’s iconic architecture through giant glass panels, reflecting pools and the atrium spiral stair — our most-loved architecture essay.'), IMG.pyramid, 3, 'Nam Từ Liêm', ['Kiến trúc', 'Bảo tàng Hà Nội', 'Nhiếp ảnh'], '08/12/2026'),
    E('pe2', 'bo-anh-ben-trong-my-thuat', L('Bộ ảnh: Bên trong Bảo tàng Mỹ thuật Việt Nam', 'Photo Essay: Inside the Vietnam National Fine Arts Museum'),
      L('Dinh thự Pháp 1937, cầu thang gỗ cong và những bức sơn mài quốc bảo — hành trình thị giác vào kho tàng mỹ thuật Việt Nam tại Nguyễn Thái Học.', 'The 1937 French villa, curved wooden staircase and national-treasure lacquers — a visual journey into Vietnam’s art treasury on Nguyen Thai Hoc.'), IMG.gallery3, 7, 'Ba Đình', ['Mỹ thuật', 'Sơn mài', 'Ba Đình'], '05/12/2026'),
    E('pe3', 'bo-anh-van-mieu-ve-dem', L('Bộ ảnh: Văn Miếu về đêm — Tinh hoa Đạo học', 'Photo Essay: The Temple of Literature by Night'),
      L('Khuê Văn Các phản chiếu mặt hồ, đèn lồng và ánh sáng 3D Mapping biến Quốc Tử Giám nghìn năm thành thế giới cổ tích giữa lòng Đống Đa.', 'Khue Van Cac reflected in its pond, lanterns and 3D mapping turn the millennium-old Temple of Literature into a fairyland in Dong Da.'), IMG.lantern, 11, 'Đống Đa', ['Di sản', 'Tour đêm', 'Ánh sáng'], '01/12/2026'),
    E('pe4', 'bo-anh-pho-co-hang-buom', L('Bộ ảnh: Phố cổ Hàng Buồm — phố tơ lụa xưa', 'Photo Essay: Hang Buom — the Old Silk Street'),
      L('Những ngôi nhà cổ mặt tiền hẹp, mái ngói âm dương và ánh nắng xiên qua sân trong tại Trung tâm 22 Hàng Buồm — vẻ đẹp trầm mặc của phố nghề nghìn năm.', 'Narrow heritage facades, yin-yang roofs and sunlight slanting into courtyards at 22 Hang Buom — the quiet beauty of a millennium-old craft street.'), IMG.streetVie, 17, 'Hoàn Kiếm', ['Phố cổ', 'Di sản', 'Thánh địa chụp ảnh'], '28/11/2026'),
    E('pe5', 'bo-anh-complex-01-cong-nghiep', L('Bộ ảnh: Complex 01 — nhà máy của sự sáng tạo', 'Photo Essay: Complex 01 — a Factory of Creativity'),
      L('Khung thép, tường gạch trần và biển hiệu cũ tại tổ hợp sáng tạo Đống Đa — phông nền “industrial chic” cho mọi concept ảnh của giới trẻ Hà Nội.', 'Steel frames, bare brick and vintage signs at Dong Da’s creative compound — the industrial-chic backdrop for every Hanoi youth photo concept.'), IMG.neon, 23, 'Đống Đa', ['Công nghiệp', 'Check-in', 'Đương đại'], '24/11/2026'),
    E('pe6', 'bo-anh-ho-guom-sang-som', L('Bộ ảnh: Hồ Gươm sáng sớm — Hà Nội thở chậm', 'Photo Essay: Hoan Kiem at Dawn — Hanoi Breathes Slowly'),
      L('Sương mỏng trên mặt hồ, tháp Rùa mờ ảo và những người tập thái cực quyền lúc bình minh — khoảnh khắc yên bình nhất trong ngày tại trung tâm Thủ đô.', 'Thin mist on the lake, Turtle Tower in haze and tai-chi at dawn — the capital’s most peaceful daily moment.'), IMG.cityDusk, 29, 'Hoàn Kiếm', ['Hồ Gươm', 'Bình minh', 'Đời sống'], '20/11/2026'),
  ];
}

export function seedFanPosts(): FanPost[] {
  const caps: [string, string][] = [
    ['Hoàng hôn Hồ Tây sắp tới đẹp “nín thở” — hẹn nhau đạp xe quanh hồ nào!', 'A breathtaking West Lake sunset coming up — cycle the lake together!'],
    ['Workshop gốm Bát Tràng tại Tây Hồ: tay dính đất nhưng lòng thì mê.', 'Bat Trang pottery in Tay Ho: clayey hands, happy hearts.'],
    ['Complex 01 lên đèn — thánh địa check-in công nghiệp giữa lòng Đống Đa.', 'Complex 01 lights up — Dong Da’s industrial check-in landmark.'],
    ['Bên trong Bảo tàng Mỹ thuật: cầu thang gỗ cong đẹp như phim Pháp.', 'Inside Fine Arts Museum: a staircase worthy of a French film.'],
    ['Đêm nhạc fusion Hồ Gươm sắp tới — đàn tranh gặp beat điện tử!', 'Hoan Kiem fusion night coming up: dan tranh meets electronic beats!'],
    ['Phố cổ Hàng Buồm sáng sớm yên tĩnh đến lạ — đi lúc 7h nhé.', 'Hang Buom at 7 AM is peacefully empty — go early.'],
    ['Kim tự tháp ngược Bảo tàng Hà Nội dưới nắng chiều mùa thu.', 'The Hanoi Museum pyramid in autumn afternoon sun.'],
    ['Tour đêm Văn Miếu: Khuê Văn Các phản chiếu mặt hồ đẹp mê hồn.', 'Van Mieu night tour: Khue Van Cac mirrored in the pond.'],
  ];
  return caps.map((c, i) => ({
    id: 'fan' + (i + 1), image: pool[i * 4 % pool.length], caption: L(c[0], c[1]),
    time: ['2 giờ trước', '5 giờ trước', 'Hôm qua', 'Hôm qua', '2 ngày trước', '3 ngày trước', '3 ngày trước', '4 ngày trước'][i],
    likes: ['1.2K', '856', '2.1K', '743', '1.8K', '512', '964', '1.5K'][i],
    link: 'https://www.facebook.com/profile.php?id=61582685186613',
  }));
}

export function defaultSettings() {
  return {
    heroHeadline: L('Chấm Toạ Độ — Bản đồ bảo tàng & trải nghiệm văn hoá Hà Nội', 'Cham Toa Do — Hanoi Museum & Cultural Experience Map'),
    heroSubtitle: L('Tổng hợp thông tin bảo tàng, lịch triển lãm mới nhất và những không gian nghệ thuật — giải trí đáng ghé thăm tại Thủ đô.', 'Museums, the latest exhibition calendar and art & leisure spaces worth visiting in the capital — all in one elegant guide.'),
    ctaExplore: L('Khám phá sự kiện', 'Explore events'),
    ctaDirectory: L('Danh bạ Bảo tàng', 'Museum Directory'),
    weekTitle: L('Đáng đi tuần này', 'Worth visiting this week'),
    weekSub: L('Tuyển chọn bởi biên tập Chấm Toạ Độ', 'Curated by the Cham Toa Do editors'),
    weekIds: [] as string[],
    photoEssaysTitle: L('Bộ ảnh & Góc nhìn', 'Photo Essays & Views'),
    photoEssaysSub: L('Những visual story về kiến trúc bảo tàng, không gian triển lãm và góc Hà Nội đẹp nhất — nhấp để xem trọn bộ ảnh.', 'Visual stories of museum architecture, exhibition spaces and Hanoi’s most beautiful corners — click to open the full gallery.'),
    fanTitle: L('Cập nhật nhanh từ Chấm Toạ Độ', 'Quick updates from Cham Toa Do'),
    fanSub: L('Khoảnh khắc văn hoá Hà Nội trên fanpage — qua ống kính cộng đồng yêu Thủ đô.', 'Hanoi cultural moments on our fanpage — through the lens of a community that loves the capital.'),
    footerAbout: L('Cẩm nang số du lịch văn hoá Hà Nội — đồng hành cùng bạn khám phá bảo tàng, triển lãm, workshop và các sự kiện văn hoá đặc sắc. Chạm một toạ độ, mở một câu chuyện.', 'A digital cultural tourism handbook for Hanoi — guiding you through museums, exhibitions, workshops, and vibrant cultural events. Pin a coordinate, unlock a story.'),
  };
}

export function seedStore(): StoreData {
  return {
    articles: seedArticles(), photoEssays: seedEssays(), fanPosts: seedFanPosts(), settings: defaultSettings(),
    announcement: { enabled: true, textVi: 'Triển lãm nghệ thuật tại VCCA mở cửa miễn phí — Tour đêm Văn Miếu cuối tuần còn vé, đặt sớm kẻo hết!', textEn: 'Free entry at VCCA exhibitions — Van Mieu night tours coming up are selling fast, book early!', url: '#dia-diem' },
    version: 3,
  };
}
