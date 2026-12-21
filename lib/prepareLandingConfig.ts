import { LandingPageConfig, TimelineMilestone } from '@/types/landing';
import { SHARED_BUSINESS_INFO, SHARED_TIMELINE } from '@/data/companyAssets';
import { adsSafeText, verifiedReviews } from './adsCompliance';
import { COMPANY_SLOTS, PHOTO_SLOTS, companyImage, productImage } from './saleKit';

export interface ChapterImages {
  farmA?: string;
  farmB?: string;
  lifestyleA?: string;
  lifestyleB?: string;
}

export type PreparedLandingConfig = Omit<LandingPageConfig, 'timeline'> & {
  timeline: TimelineMilestone[];
  /** Ảnh ngắt chương (không chữ) lấy từ sale-kit; thiếu thì template tự ẩn. */
  chapters: ChapterImages;
};

/**
 * Bước chuẩn hoá DUY NHẤT trước khi 2 template render (template-first):
 *  1. Gắn ảnh từ kho sale-kit (public/images/salekit); thiếu ảnh khớp → giữ link cũ; không có gì → bỏ khung.
 *  2. Ghi đè thông tin doanh nghiệp/lịch sử bằng bản dùng chung (SHARED_*).
 *  3. Tuân thủ ads: bỏ đánh giá không nguồn/nhãn y khoa, ẩn điểm sao & số liệu bán hàng không nguồn,
 *     chuẩn hoá câu chữ VAT/đổi trả.
 */
export function prepareLandingConfig(raw: LandingPageConfig): PreparedLandingConfig {
  const slug = raw.slug;
  const safe = adsSafeText;

  const heroPhotos = raw.heroPhotos
    .map((p) => ({ ...p, imageUrl: productImage(slug, PHOTO_SLOTS[p.id] ?? [p.id]) ?? p.imageUrl }))
    .filter((p) => Boolean(p.imageUrl));

  const companyGallery = raw.companyGallery
    .map((c) => ({ ...c, imageUrl: companyImage(COMPANY_SLOTS[c.id] ?? c.id) ?? c.imageUrl }))
    .filter((c) => Boolean(c.imageUrl));

  // 8 bước: bước 1–4 lấy ảnh thật từ kho (vùng trồng, thu hái, xưởng, phiếu kiểm nghiệm); 5–8 giữ ảnh sẵn có.
  const stepKit: Record<number, string | undefined> = {
    1: companyImage('farm', 0),
    2: companyImage('farm', 1),
    3: companyImage('factory', 0),
    4: productImage(slug, ['cert']),
  };
  const traceabilitySteps = raw.traceabilitySteps.map((s) => ({
    ...s,
    imageUrl: stepKit[s.step] ?? s.imageUrl,
  }));

  // 3 bước pha: cánh trà (lượng trà), nước trà (thời gian hãm); nhiệt độ giữ ảnh sẵn có.
  const brewKit = [productImage(slug, ['leaf']), undefined, productImage(slug, ['liquor'])];
  const brewingGuide = raw.brewingGuide.map((b, i) => ({
    ...b,
    note: safe(b.note),
    imageUrl: brewKit[i] ?? b.imageUrl,
  }));

  const reviews = verifiedReviews(raw.reviews).map((r) => ({ ...r, comment: safe(r.comment) }));

  return {
    ...raw,
    tagline: safe(raw.tagline),
    highlights: raw.highlights.map(safe),
    rating: raw.rating && raw.ratingSource?.trim() ? raw.rating : undefined,
    salesStats: (raw.salesStats ?? []).filter((s) => s.source?.trim()),
    heroPhotos,
    companyGallery,
    traceabilitySteps,
    brewingGuide,
    variants: raw.variants.map((v) => ({ ...v, sublabel: safe(v.sublabel) })),
    reviews,
    faqs: raw.faqs.map((f) => ({ question: safe(f.question), answer: safe(f.answer) })),
    timeline: raw.timeline?.length ? raw.timeline : SHARED_TIMELINE,
    chapters: {
      farmA: companyImage('farm', 3),
      farmB: companyImage('farm', 4),
      lifestyleA: productImage(slug, ['giftBox'], 2),
      lifestyleB: productImage(slug, ['tinRed', 'tinBlue'], 0),
    } as ChapterImages,
    businessInfo: { ...raw.businessInfo, ...SHARED_BUSINESS_INFO },
  };
}
