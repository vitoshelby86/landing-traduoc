import { skuImage } from '@/lib/saleKit';
import { adsSafeText } from './kit';
import type { OrderVariant } from './OrderForm';
import type { LandingRegistryEntry } from './types';

/** Quy cách cho form SL-13: ảnh chỉ đúng SKU; thiếu ảnh thì không có `image` (ẩn khung). */
export function sl13Data(page: LandingRegistryEntry): { slug: string; productName: string; variants: OrderVariant[] } | null {
  const p = page.product;
  if (!p || p.variants.length === 0) return null;
  return {
    slug: page.slug,
    productName: adsSafeText(p.name),
    variants: p.variants.map((v) => ({
      id: v.id,
      sku: v.sku,
      label: adsSafeText(v.label),
      price: v.price,
      image: skuImage(p.productSlug, v.sku),
    })),
  };
}
