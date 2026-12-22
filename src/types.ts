export type Lang = 'vi' | 'en';

/** Unified category taxonomy (keys). Labels live in i18n CATEGORY_LABELS. */
export type CategoryKey = 'bao-tang' | 'trien-lam-workshop' | 'su-kien-van-hoa' | 'khac';
export type TimeStatusKey = 'dang-dien-ra' | 'sap-dien-ra' | 'mo-quanh-nam';
export type CostTypeKey = 'mien-phi' | 'co-ban-ve';
export type ImageOrientation = 'auto' | 'landscape' | 'portrait' | 'square';

export interface GalleryImage {
  src: string;
  caption: string;
  type?: 'image' | 'video';
  mimeType?: string;
  sizeBytes?: number;
  poster?: string;
  orientation?: ImageOrientation;
}
export interface LocalizedText { vi: string; en: string; }

export interface ArticleSection {
  heading: LocalizedText;
  /** body paragraphs, one localized text per paragraph */
  body: LocalizedText[];
  /** optional photo caption shown under the section */
  caption?: string;
}

export interface Article {
  id: string;
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  category: CategoryKey;
  timeStatus: TimeStatusKey;
  /** ISO yyyy-mm-dd, null for year-round places without a concrete run */
  startDate: string | null;
  endDate: string | null;
  costType: CostTypeKey;
  priceNote: LocalizedText;
  district: string;
  address: string;
  /** Hanoi coordinates for the map view (null = fall back to district centroid) */
  lat?: number | null;
  lng?: number | null;
  openingHours: LocalizedText;
  /** free-form display dates, e.g. “20/12/2026 – 15/02/2027” */
  dates: string;
  schedule: LocalizedText;
  heroImage: string;
  heroOrientation?: ImageOrientation;
  gallery: GalleryImage[];
  articleSections: ArticleSection[];
  visitorTips: LocalizedText[];
  tags: string[];
  author: string;
  updatedAt: string;
  createdAt: number;
  views: number;
  featured?: boolean;
  mapsUrl: string;
  sourceUrl?: string;
}

export interface PhotoEssay {
  id: string;
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  cover: string;
  gallery: GalleryImage[];
  location: string;
  author: string;
  date: string;
  tags: string[];
}

export interface FanPost {
  id: string;
  image: string;
  caption: LocalizedText;
  time: string;
  likes: string;
  link: string;
  facebookPostId?: string;
  createdAt?: string;
  mediaType?: 'image' | 'video';
  videoUrl?: string;
}

export interface ReviewComment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface CommunityReview {
  id: string;
  reviewerName: string;
  placeName: string;
  articleSlug?: string;
  rating: number;
  title: string;
  content: string;
  createdAt: string;
  comments?: ReviewComment[];
}

export interface FbSyncSettings {
  autoSync: boolean;
  mode: 'publish' | 'draft';
  lastSyncedAt: string | null;
  lastStatus?: string;
  lastCount?: number;
}

export interface Announcement {
  enabled: boolean;
  textVi: string;
  textEn: string;
  url: string;
}

export interface SiteSettings {
  heroHeadline: LocalizedText;
  heroSubtitle: LocalizedText;
  ctaExplore: LocalizedText;
  ctaDirectory: LocalizedText;
  weekTitle: LocalizedText;
  weekSub: LocalizedText;
  /** article ids shown in “Đáng đi tuần này” (empty = auto-pick) */
  weekIds: string[];
  photoEssaysTitle: LocalizedText;
  photoEssaysSub: LocalizedText;
  fanTitle: LocalizedText;
  fanSub: LocalizedText;
  footerAbout: LocalizedText;
}

export interface StoreData {
  articles: Article[];
  photoEssays: PhotoEssay[];
  fanPosts: FanPost[];
  reviews?: CommunityReview[];
  announcement: Announcement;
  settings: SiteSettings;
  fbSync?: FbSyncSettings;
  version: number;
}

/** In-app navigation signal (header/footer → home listing or calendar). */
export type ActiveTab = 'home' | 'bao-tang' | 'trien-lam-workshop' | 'su-kien-van-hoa' | 'khac' | 'bo-anh';

export interface ExploreSignal {
  kind: 'home' | 'category' | 'events' | 'ongoing' | 'district' | 'photos';
  category?: CategoryKey;
  district?: string;
  ts: number;
}
