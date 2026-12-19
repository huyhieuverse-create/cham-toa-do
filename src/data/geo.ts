/** Hanoi coordinates per article slug + district centroids (fallback). */
export const ARTICLE_COORDS: Record<string, [number, number]> = {
  'bao-tang-ha-noi': [21.0031, 105.7691],
  'bao-tang-ho-chi-minh': [21.0356, 105.834],
  'bao-tang-my-thuat-viet-nam': [21.0287, 105.833],
  'vcca-tri-en-lam-nghe-thuat': [21.0028, 105.8087],
  'tour-dem-van-mieu': [21.0285, 105.8353],
  'bao-tang-lich-su-quoc-gia': [21.0245, 105.8558],
  'bao-tang-dan-toc-hoc': [21.0423, 105.8022],
  'nha-tu-hoa-lo': [21.0251, 105.845],
  'trung-tam-22-hang-buom': [21.0345, 105.852],
  'manzi-art-space': [21.0328, 105.8206],
  'complex-01': [21.0025, 105.8265],
  'workshop-gom-tay-ho': [21.059, 105.83],
  'bao-tang-phu-nu': [21.0222, 105.848],
  'workshop-tranh-hang-trong': [21.0309, 105.8486],
  'trien-lam-heritage-space': [21.0206, 105.7706],
  'bao-tang-lich-su-quan-su': [21.033, 105.839],
  'hoi-nghi-am-nhac-pho-co': [21.0285, 105.8525],
  'khong-gian-checkpoint': [21.0335, 105.855],
  'wishmas-market-2026': [21.0803, 105.7966],
  'japanese-film-fest-2026': [21.0167, 105.8154],
  'sac-hoa-da-quy-tay-nguyen': [21.0531, 105.4754],
  'countdown-ha-noi-2027': [21.0318, 105.8522],
  'cho-phien-vung-cao-2027': [21.0531, 105.4754],
  'golden-disc-awards-41': [21.0972, 105.8576],
  'color-fiesta-18': [21.0972, 105.8576],
  'nhung-thanh-pho-mo-mang-2026': [21.0972, 105.8576],
  'cho-hoa-xuan-phu-thuong-2027': [21.0885, 105.8108],
  'trai-nghiem-dem-den-ngoc-son': [21.0307, 105.8524],
};

export const DISTRICT_CENTROIDS: Record<string, [number, number]> = {
  'Ba Đình': [21.035, 105.835],
  'Hoàn Kiếm': [21.0285, 105.8525],
  'Đống Đa': [21.015, 105.83],
  'Cầu Giấy': [21.04, 105.8],
  'Tây Hồ': [21.058, 105.82],
  'Nam Từ Liêm': [21.015, 105.775],
  'Hai Bà Trưng': [21.012, 105.848],
  'Thanh Xuân': [21.0, 105.805],
  'Đông Anh': [21.1378, 105.8473],
  'Sơn Tây': [21.1382, 105.505],
};

export function coordsFor(a: { slug: string; district: string; lat?: number | null; lng?: number | null }): [number, number] {
  if (typeof a.lat === 'number' && typeof a.lng === 'number') return [a.lat, a.lng];
  return ARTICLE_COORDS[a.slug] || DISTRICT_CENTROIDS[a.district] || [21.0285, 105.8542];
}
