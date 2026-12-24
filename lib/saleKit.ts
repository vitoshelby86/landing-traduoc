import manifestJson from '@/data/saleKitManifest.json';

// Kho ảnh sale-kit đã nén vào /public/images/salekit bởi `npm run sync:salekit`.
interface Manifest {
  products: Record<string, Record<string, string[]>>;
  company: Record<string, string[]>;
  gift: Record<string, string[]>;
}
const manifest = manifestJson as unknown as Manifest;

/** `van-hy-tra-mau-2` → `van-hy-tra` (mọi mẫu của 1 sản phẩm dùng chung kho ảnh). */
export const baseSlug = (slug: string) => slug.replace(/-mau-\d+$/, '');

export function productPool(slug: string): Record<string, string[]> {
  return manifest.products[baseSlug(slug)] ?? {};
}

/** Lấy ảnh đầu tiên khớp danh sách slot theo thứ tự ưu tiên. `index` chọn ảnh thứ n trong slot. */
export function productImage(slug: string, slots: string[], index = 0): string | undefined {
  const pool = productPool(slug);
  for (const s of slots) {
    const arr = pool[s];
    if (arr?.length) return arr[Math.min(index, arr.length - 1)];
  }
  return undefined;
}

export function companyImage(slot: string, index = 0): string | undefined {
  const arr = manifest.company[slot];
  return arr?.length ? arr[Math.min(index, arr.length - 1)] : undefined;
}

export function giftImage(slot: string, index = 0): string | undefined {
  const arr = manifest.gift[slot];
  return arr?.length ? arr[Math.min(index, arr.length - 1)] : undefined;
}

// ---------------------------------------------------------------------------
// KHOÁ SKU (nghiêm ngặt). Mỗi SKU chỉ lấy đúng slot cùng tên trong kho ảnh.
// Thiếu ảnh đúng SKU thì trả undefined → section ẨN khung.
// CẤM fallback chéo: sang quy cách khác, hộp thiếc khác màu (tinRed/tinBlue), hay ảnh tư liệu
// (leaf/liquor/spent/cert/farm/factory/concept). `brewCup` chưa có slot riêng → luôn ẩn, KHÔNG dùng `liquor`.
// ---------------------------------------------------------------------------
export const SKU_IDS = ['pouch100g', 'tin100g', 'gift200', 'pouch500g', 'giftBox', 'brewCup'] as const;
export type SkuId = (typeof SKU_IDS)[number];

export const isSkuId = (id: string): id is SkuId => (SKU_IDS as readonly string[]).includes(id);

/** Ảnh đúng SKU của sản phẩm; `index` chỉ chọn trong các ảnh của CHÍNH SKU đó. */
export function skuImage(slug: string, sku: SkuId, index = 0): string | undefined {
  const arr = productPool(slug)[sku];
  return arr?.length ? arr[Math.min(index, arr.length - 1)] : undefined;
}

/** Tất cả ảnh của đúng SKU (dải ảnh phụ); rỗng nếu thiếu. */
export function skuImages(slug: string, sku: SkuId): string[] {
  // brewCup chưa có slot riêng: không bao giờ lấy ảnh cho nó (không fallback sang SKU khác).
  if (sku === 'brewCup') return [];
  return [...(productPool(slug)[sku] ?? [])];
}

// id khung ảnh trong config → slot trong kho. Với SKU: slot trùng tên, không có đường lùi nào khác.
export const PHOTO_SLOTS: Record<string, string[]> = Object.fromEntries(SKU_IDS.map((id) => [id, [id]]));

/** Các id ảnh là ẢNH SẢN PHẨM theo SKU (được phép làm ảnh đại diện cho quy cách). */
export const SKU_PHOTO_IDS = new Set<string>(SKU_IDS);

export const COMPANY_SLOTS: Record<string, string> = {
  farm: 'farm',
  factory: 'factory',
  packing: 'packing',
  office: 'office',
};
