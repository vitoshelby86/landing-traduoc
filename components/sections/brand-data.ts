// Dữ liệu thương hiệu CỨNG của Trà Dược Việt Nam — nguồn duy nhất cho mọi section.
// Sửa ở đây một lần; không gõ lại hotline, Zalo, logo hay chứng nhận trong từng section.
import { RETURN_POLICY_TEXT, RETURN_POLICY_TITLE, VAT_TITLE, adsSafeText } from '@/lib/adsCompliance';
import type { LogoVariant } from './types';

export const BRAND = {
  name: 'Trà Dược Việt Nam',
  companyName: 'CÔNG TY TNHH TRÀ DƯỢC VIỆT NAM',
  website: 'traduoc.vn',
  websiteUrl: 'https://traduoc.vn',
  hotline: '1900 0093',
  hotlineTel: 'tel:19000093',
  zaloUrl: 'https://zalo.me/s/1575573710529516487',
} as const;

export const BRAND_FACTS = {
  vietgap: '20+ vùng trồng VietGAP',
  iso: 'ISO 22000:2018',
  sinceYear: 1990,
  untilYear: 2025,
  span: '1990–2025',
} as const;

/** 4 logo chính thức, lưu local trong public/images/brand (không hotlink). */
export const BRAND_LOGOS = {
  color: '/images/brand/logo-traduoc-color.png',
  white: '/images/brand/logo-traduoc-white.png',
  markColor: '/images/brand/logo-traduoc-mark-color.png',
  markWhite: '/images/brand/logo-traduoc-mark-white.png',
} as const;

/** Logo đầy đủ theo nền: 'color' cho nền sáng, 'white' cho nền tối. */
export function logoFor(variant: LogoVariant = 'color'): string {
  return variant === 'white' ? BRAND_LOGOS.white : BRAND_LOGOS.color;
}

/** Chuẩn nội dung quảng cáo: câu chữ VAT và đổi trả đều đi qua lib/adsCompliance. */
export const VAT_NOTE = adsSafeText('hỗ trợ xuất hóa đơn VAT theo yêu cầu');

export const RETURN_POLICY = {
  days: 7,
  title: RETURN_POLICY_TITLE,
  // Đổi trả 7 ngày CÓ ĐIỀU KIỆN (lỗi sản phẩm, bao bì hư hỏng, giao sai quy cách).
  text: adsSafeText(RETURN_POLICY_TEXT),
} as const;

export const COMPLIANCE = {
  vatTitle: VAT_TITLE,
  vatNote: VAT_NOTE,
  returnPolicy: RETURN_POLICY,
} as const;

export { adsSafeText, isMedicalClaim, verifiedReviews } from '@/lib/adsCompliance';

/** Mốc lịch sử dùng cho BR-04. Cố ý bỏ số liệu doanh thu/sản lượng và tên thương hiệu cũ. */
export const BRAND_TIMELINE = [
  { year: '1990', title: 'Khởi nguồn tự doanh', desc: 'Gắn bó với nghề làm trà tại vùng chè Thái Nguyên.' },
  { year: '2018', title: 'Mở rộng thương mại điện tử', desc: 'Đưa trà sạch Thái Nguyên đến người tiêu dùng cả nước qua các kênh trực tuyến.' },
  { year: '2021', title: 'Xưởng đạt ISO 22000:2018', desc: 'Vận hành xưởng sản xuất đạt chứng nhận an toàn thực phẩm ISO 22000:2018.' },
  { year: '2022', title: '20+ vùng trồng VietGAP', desc: 'Liên kết chuẩn hóa canh tác sạch cùng hơn 20 vùng trồng tại Thái Nguyên.' },
  { year: '2025', title: 'Truy xuất 8 bước', desc: 'Chuẩn hóa truy xuất 8 bước cho từng lô thành phẩm.', highlight: true },
] as const;

/** Câu VAT cho phần giới thiệu năng lực, đã đi qua adsSafeText (viết hoa chữ đầu). */
export const VAT_CAPTION = (() => {
  const t = adsSafeText('Hỗ trợ xuất hóa đơn VAT miễn phí theo yêu cầu cho cá nhân/doanh nghiệp, giao hàng toàn quốc.');
  return t.charAt(0).toUpperCase() + t.slice(1);
})();
