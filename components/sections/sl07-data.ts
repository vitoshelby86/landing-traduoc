import { skuImage } from '@/lib/saleKit';
import { adsSafeText, cleanText, formAnchor } from './kit';
import type { LandingRegistryEntry, PurposeId } from './types';

export interface Sl07Item {
  id: string;
  label: string;
  sublabel?: string;
  price?: number;
  originalPrice?: number;
  image?: string;
  badge?: string;
  recommended: boolean;
  combo: boolean;
  purpose?: PurposeId;
}

export interface Sl07Data {
  productName: string;
  items: Sl07Item[];
  offers: Array<{ title: string; detail?: string }>;
  anchor?: string;
}

/** Dữ liệu thuần cho SL-07. Giá/ưu đãi chỉ có khi dữ liệu trang có; ảnh chỉ đúng SKU của quy cách. */
export function sl07Data(page: LandingRegistryEntry): Sl07Data | null {
  const p = page.product;
  if (!p || p.variants.length === 0) return null;
  const items: Sl07Item[] = p.variants.map((v) => ({
    id: v.id,
    label: adsSafeText(v.label),
    sublabel: cleanText(v.sublabel),
    price: v.price,
    originalPrice: v.originalPrice,
    image: skuImage(p.productSlug, v.sku),
    badge: cleanText(v.badge),
    recommended: Boolean(v.recommended),
    combo: Boolean(v.combo),
    purpose: v.purpose,
  }));
  const offers = (page.offers ?? [])
    .map((o) => ({ title: cleanText(o.title), detail: cleanText(o.detail) }))
    .filter((o): o is { title: string; detail: string | undefined } => Boolean(o.title));
  return { productName: adsSafeText(p.name), items, offers, anchor: formAnchor(page.sections) };
}
