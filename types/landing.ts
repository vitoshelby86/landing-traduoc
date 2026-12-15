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
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LandingPageConfig {
  slug: string;
  productName: string;
  rating: string;
  eyebrow: string;
  tagline: string;
  highlights: string[];
  lotCode: string;
  harvestSummary: string;
  originShort: string;
  verifyUrl: string;
  heroPhotos: PhotoSlide[];
  companyGallery: CompanyGalleryItem[];
  timeline: TimelineMilestone[];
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
