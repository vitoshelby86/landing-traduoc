// Kiến trúc section tự lắp ghép (21/12/2026).
// Mỗi section có mã riêng; chỉ section ở trạng thái 'approved' được dùng cho trang thật.

import type { SkuId } from '@/lib/saleKit';

/** Mã section: loại - số (- biến thể nếu có). Ví dụ: SL-07 hoặc SL-07-B. */
export type SectionCode = `${SectionKind}-${string}`;

/** SL bán hàng, BR thương hiệu, GF quà biếu, TR truy xuất, LD thu lead, TY cảm ơn, EV dịp lễ, AG đại lý, KN kiến thức, CM dùng chung. */
export type SectionKind = 'SL' | 'BR' | 'EV' | 'LD' | 'AG' | 'KN' | 'TY' | 'GF' | 'TR' | 'CM';

/** Vòng đời một section. Chỉ người dùng chuyển 'draft' -> 'approved' hoặc 'rejected'. */
export type SectionStatus = 'draft' | 'approved' | 'rejected';

/** Logo ở header: 'color' cho nền sáng, 'white' cho nền tối. */
export type LogoVariant = 'color' | 'white';

/** Vai trò nền (mục M-02/M-03 trong bộ quy tắc). */
export type BackgroundRole = 'N1' | 'N2' | 'N3' | 'N4' | 'khong-nen';

/** Thông tin khai báo cho một section. Dữ liệu thực lấy từ brand-data / registry, không gõ tay. */
export interface SectionMeta {
  code: SectionCode;
  name: string;
  status: SectionStatus;
  background: BackgroundRole;
  logoVariant?: LogoVariant;
  /** Lý do không duyệt. Nên điền khi status = 'rejected' để lần sau không đề xuất lại. */
  rejectedReason?: string;
  /** Ngày người dùng duyệt (YYYY-MM-DD). Nên điền khi status = 'approved'. */
  approvedOn?: string;
  /** Trường dữ liệu section cần, ví dụ ['productName', 'variants']. */
  needs: string[];
}

/** Khai báo tĩnh của một section (trạng thái duyệt được gán riêng trong registry.ts). */
export type SectionSpec = Omit<SectionMeta, 'status' | 'approvedOn' | 'rejectedReason'>;

/** Mục đích mua, dùng cho SL-07-B (bảng chọn nhanh). */
export type PurposeId = 'trial' | 'daily' | 'gift';

/** Quy cách bán. `sku` khoá ảnh: chỉ lấy đúng ảnh của SKU này, thiếu thì ẩn khung. */
export interface PageVariant {
  id: string;
  label: string;
  sublabel?: string;
  sku: SkuId;
  /** Chỉ điền khi giá đã được xác nhận; không có thì ẩn giá. */
  price?: number;
  originalPrice?: number;
  /** Nhãn do người dùng đặt; không tự thêm nhãn bán chạy/tiết kiệm khi chưa có nguồn. */
  badge?: string;
  /** Hiện ở SL-07 (ưu đãi, combo). */
  combo?: boolean;
  /** Gói khuyên dùng của thương hiệu (SL-07-A/C nhấn nổi). */
  recommended?: boolean;
  /** Mục đích mua (SL-07-B). */
  purpose?: PurposeId;
}

export interface PageBrew {
  /** Ví dụ '5–8g trà / ấm 150–200ml'. */
  amount?: string;
  /** Ví dụ '80–85°C'. */
  temperature?: string;
  /** Ví dụ '30–45 giây'. */
  time?: string;
  note?: string;
  /** Nếu bỏ trống, SL-04 tự dựng 3 bước từ amount, temperature, time. */
  steps?: Array<{ title: string; detail: string }>;
}

export interface PageProduct {
  name: string;
  /** Khoá kho ảnh sale-kit, ví dụ 'van-hy-tra'. */
  productSlug: string;
  /** Ảnh đại diện sản phẩm cho header trang bán lẻ (URL tuyệt đối, ví dụ traduoc.vn). */
  heroImage?: string;
  tagline?: string;
  highlights?: string[];
  /** Thành phần (SL-04). */
  ingredients?: string[];
  /** Trải nghiệm uống: hương, vị, màu nước. Không viết công dụng sức khoẻ. */
  experience?: string[];
  brew?: PageBrew;
  variants: PageVariant[];
}

/** Quy cách đã chuẩn hoá để chuyển sang component client (chỉ dữ liệu thuần). */
export interface SkuOption {
  id: string;
  label: string;
  sublabel?: string;
  price?: number;
  originalPrice?: number;
  recommended?: boolean;
  /** Mọi ảnh của đúng SKU này (có thể rỗng → ẩn khung). */
  images: string[];
}

export interface PageOffer {
  title: string;
  detail?: string;
}

export interface PageGift {
  headline?: string;
  intro?: string;
  items: Array<{ title: string; detail?: string; sku: SkuId }>;
}

export interface PageTrace {
  steps: Array<{ step: number; title: string; detail: string }>;
  /** Chỉ hiện nút xác thực khi có link thật. */
  verifyUrl?: string;
  /** Mã lô thật để hiển thị; không có thì ẩn dòng mã lô (không tự bịa). */
  lotCode?: string;
  /** Ảnh QR thật (đường dẫn trong public/); không có thì thẻ chỉ hiện hướng dẫn quét tem trên bao bì. */
  qrImage?: string;
}

/** Một trang trong data/landingRegistry.json mà route app/[slug] đọc (các trường khác được bỏ qua). */
export interface LandingRegistryEntry {
  slug: string;
  title: string;
  /** Danh sách mã section theo thứ tự hiển thị. */
  sections?: SectionCode[];
  /** Trang chỉ để xem thử draft: không hiện ở bản production. */
  draftOnly?: boolean;
  product?: PageProduct;
  offers?: PageOffer[];
  gift?: PageGift;
  trace?: PageTrace;
}

/** Props chung cho component của mọi section. */
export interface SectionProps {
  page: LandingRegistryEntry;
  /** 'color' cho nền sáng, 'white' cho nền tối. Mặc định theo nền của section. */
  logoVariant?: LogoVariant;
}
