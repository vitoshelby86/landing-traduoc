export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  image?: string;
}

export interface RealOffer {
  title: string;
  detail: string;
}

export interface FlavorOrigin {
  origin: string;
  tasteNotes: string;
  harvestInfo: string;
}

export interface BrewingStep {
  label: string;
  value: string;
}

export interface ReviewItem {
  name: string;
  location?: string;
  rating: number;
  comment: string;
  image?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PolicySummary {
  shipping: string;
  payment: string;
  returns: string;
}

export interface BusinessInfo {
  companyName: string;
  taxId: string;
  address: string;
  hotline: string;
  website: string;
  zaloUrl: string;
  messengerUrl?: string;
  certifications?: string[];
}

export interface TraceabilityStep {
  step: number;
  title: string;
  description: string;
}

export interface MascotStory {
  image: string;
  headline: string;
  paragraphs: string[];
  quote: string;
}

export interface LandingPageProps {
  slug: string;
  productName: string;
  tagline: string;
  heroMedia: {
    type: 'image' | 'video';
    src: string;
    poster?: string;
  };
  highlights: string[];
  flavorOrigin: FlavorOrigin;
  mascot?: MascotStory;
  traceabilitySteps?: TraceabilityStep[];
  brewingGuide: BrewingStep[];
  variants: ProductVariant[];
  realOffers?: RealOffer[];
  reviews: ReviewItem[];
  policySummary: PolicySummary;
  faqs: FaqItem[];
  businessInfo: BusinessInfo;
  tracking: {
    fbPixelId?: string;
    tiktokPixelId?: string;
  };
}
