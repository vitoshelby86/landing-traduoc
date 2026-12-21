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

// id khung ảnh trong config → slot trong kho.
// KHOÁ THEO SKU: mỗi mã/quy cách chỉ lấy đúng slot của nó (cùng họ hộp thiếc được phép thay nhau),
// KHÔNG fallback chéo sang ảnh tư liệu (leaf/liquor/spent/cert/farm/factory) hay sang quy cách khác.
export const PHOTO_SLOTS: Record<string, string[]> = {
  pouch100g: ['pouch100g'],
  pouch500g: ['pouch500g'],
  tin100g: ['tin100g', 'tinRed', 'tinBlue'],
  gift200: ['gift200'],
  giftSet: ['giftBox', 'tinRed', 'tinBlue'], // hộp biếu / hộp quà (hero Mẫu 2)
  brewCup: ['liquor'], // ảnh tư liệu riêng, không dùng làm ảnh SKU
};

/** Các id ảnh là ẢNH SẢN PHẨM theo SKU (được phép làm ảnh đại diện cho quy cách). */
export const SKU_PHOTO_IDS = new Set(['pouch100g', 'pouch500g', 'tin100g', 'gift200', 'giftSet']);

export const COMPANY_SLOTS: Record<string, string> = {
  farm: 'farm',
  factory: 'factory',
  packing: 'packing',
  office: 'office',
};
