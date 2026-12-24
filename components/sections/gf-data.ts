// Dữ liệu dùng chung cho nhóm GF (quà biếu). Ảnh khoá đúng SKU hộp quà; thiếu ảnh thì ẩn khung.
import { skuImage, type SkuId } from '@/lib/saleKit';
import { cleanText } from './kit';
import type { LandingRegistryEntry } from './types';

/** Chỉ giftBox hoặc gift200 (đúng SKU quà), không lấy ảnh SKU khác. */
export function giftPhoto(slug?: string): string | undefined {
  if (!slug) return undefined;
  return skuImage(slug, 'giftBox') ?? skuImage(slug, 'gift200');
}

export function giftCopy(page: LandingRegistryEntry) {
  return {
    headline: cleanText(page.gift?.headline) ?? 'Quà biếu trà Thái Nguyên cho đối tác và khách hàng',
    intro: cleanText(page.gift?.intro),
  };
}

/** Neo thật trên trang: chỉ trả khi GF-03 có mặt (form báo giá và khối quy cách). */
export function giftAnchors(sections?: string[]) {
  const has = sections?.some((c) => c.startsWith('GF-03')) ?? false;
  return { quote: has ? '#quote-form' : undefined, specs: has ? '#gift-specs' : undefined };
}

export interface GiftSet {
  key: string;
  title: string;
  detail?: string;
  image?: string;
  /** Giá lẻ tham khảo theo quy cách cùng SKU trong dữ liệu sản phẩm; không có thì ẩn. */
  price?: number;
}

export function giftSets(page: LandingRegistryEntry): GiftSet[] {
  const slug = page.product?.productSlug;
  if (!slug) return [];
  return (page.gift?.items ?? []).map((it, i) => {
    const sku: SkuId = it.sku;
    const v = page.product?.variants.find((x) => x.sku === sku);
    return {
      key: `${sku}-${i}`,
      title: cleanText(it.title) ?? it.title,
      detail: cleanText(it.detail),
      image: skuImage(slug, sku),
      price: v?.price,
    };
  });
}

export const QUANTITY_BUCKETS = ['Dưới 50 hộp', '50–200 hộp', 'Trên 200 hộp'];
