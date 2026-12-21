export interface PhotoSlide {
  id: string;
  label: string;
  caption: string;
  imageUrl?: string;
  visualType?: 'tin100g' | 'pouch500g' | 'brewCup' | 'giftSet';
}

export interface ProductVariant {
  id: string;
  label: string;
  sublabel: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  photoId: string;
}

export interface CompanyGalleryItem {
  id: string;
  tag: string;
  title: string;
  caption: string;
  imageUrl?: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  desc: string;
  highlight?: boolean;
}

export interface TraceabilityStep {
  step: number;
  title: string;
  detail: string;
  metaTag: string;
  imageUrl?: string;
}

export interface FlavorOriginItem {
  label: string;
  title: string;
  description: string;
  photoId: string;
}

export interface BrewingGuideItem {
  iconName: 'scale' | 'thermometer' | 'clock';
  label: string;
  value: string;
  note: string;
  imageUrl?: string;
}

export interface ReviewItem {
  name: string;
  role: string;
  rating: number;
  tag: string;
  comment: string;
  photoUrl?: string;
  /** Nguồn kiểm chứng được (VD: 'Zalo 12/2026', link bài đánh giá). Không có nguồn → template ẩn đánh giá. */
  source?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LandingPageConfig {
  slug: string;
  productName: string;
  rating?: string;
  /** Nguồn của điểm đánh giá (VD: 'Shopee 4.9/5 — 1.200 đánh giá'). Không có → ẩn điểm sao. */
  ratingSource?: string;
  /** Ghi đè logo ở header: 'color' (nền sáng) hoặc 'white' (nền tối). Mặc định theo từng template. */
  logoVariant?: 'color' | 'white';
  /** Số liệu bán hàng hiển thị ở dải USP; chỉ hiện khi có `source`. */
  salesStats?: Array<{ value: string; desc: string; source: string }>;
  eyebrow: string;
  tagline: string;
  highlights: string[];
  lotCode: string;
  harvestSummary: string;
  originShort: string;
  verifyUrl: string;
  heroPhotos: PhotoSlide[];
  companyGallery: CompanyGalleryItem[];
  timeline?: TimelineMilestone[];
  traceabilitySteps: TraceabilityStep[];
  flavorOrigin: FlavorOriginItem[];
  brewingGuide: BrewingGuideItem[];
  variants: ProductVariant[];
  reviews: ReviewItem[];
  faqs: FaqItem[];
  businessInfo: {
    companyName: string;
    address: string;
    hotline: string;
    email: string;
    website: string;
    zaloUrl: string;
    isoText: string;
  };
  tracking: {
    fbPixelId?: string;
    tiktokPixelId?: string;
  };
}
