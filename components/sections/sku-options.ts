import { skuImages } from '@/lib/saleKit';
import { adsSafeText, cleanText } from './kit';
import type { PageProduct, SkuOption } from './types';

/** Quy cách -> dữ liệu thuần cho component client. Ảnh chỉ lấy đúng SKU của quy cách đó. */
export function buildSkuOptions(product: PageProduct): SkuOption[] {
  // Chốt cứng: brewCup chưa có slot riêng nên luôn ẩn, kể cả khi có variant dùng SKU này.
  return product.variants
    .filter((v) => v.sku !== 'brewCup')
    .map((v) => ({
      id: v.id,
      label: adsSafeText(v.label),
      sublabel: cleanText(v.sublabel),
      price: v.price,
      originalPrice: v.originalPrice,
      recommended: v.recommended,
      images: skuImages(product.productSlug, v.sku),
    }));
}
