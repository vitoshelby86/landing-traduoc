// Quy chuẩn nội dung quảng cáo (Meta/TikTok Ads) áp dụng tự động ở tầng template.

export const RETURN_POLICY_TITLE = 'Đổi trả trong 7 ngày';
export const RETURN_POLICY_TEXT =
  'Đổi trả trong 7 ngày kể từ khi nhận hàng nếu sản phẩm lỗi hoặc bao bì hư hỏng, giao sai quy cách.';
export const VAT_TITLE = 'Hỗ trợ xuất hóa đơn VAT';
export const VAT_TEXT = 'Hỗ trợ xuất hóa đơn VAT theo yêu cầu của khách hàng (cá nhân hoặc doanh nghiệp).';

// Từ/nhãn y khoa, cam kết sức khoẻ/điều trị → không được dùng cho lời chứng thực hay nội dung quảng cáo.
const MEDICAL_RE =
  /(bác\s*sĩ|(^|[\s(])bs\.?\s|dược\s*sĩ|y\s*tá|thầy\s*thuốc|chuyên\s*gia\s*y|chữa|điều\s*trị|trị\s*bệnh|hạ\s*(đường|mỡ|huyết)|giảm\s*cân|ung\s*thư|tiểu\s*đường|tim\s*mạch|huyết\s*áp|tăng\s*cường\s*miễn\s*dịch)/i;

export function isMedicalClaim(...parts: Array<string | undefined>): boolean {
  return MEDICAL_RE.test(parts.filter(Boolean).join(' '));
}

/** Chuẩn hoá cách viết VAT & đổi trả; bỏ cam kết tuyệt đối. */
export function adsSafeText(input: string): string {
  return input
    .replace(/(hỗ\s*trợ\s+)?(xuất\s+)?(hóa\s*đơn\s+)?VAT\s*(miễn\s*phí|0\s?đ|0\s?đồng)/gi, 'hỗ trợ xuất hóa đơn VAT')
    .replace(/miễn\s*thuế/gi, '')
    .replace(/(trong\s+)?48\s?(giờ|h)\s*(,|\s)*bất\s*kể\s*lý\s*do/gi, 'trong 7 ngày nếu lỗi sản phẩm hoặc bao bì')
    .replace(/bất\s*kể\s*lý\s*do/gi, 'theo điều kiện đổi trả')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

interface ReviewLike {
  name: string;
  role: string;
  tag: string;
  comment: string;
  source?: string;
}

/** Chỉ hiển thị đánh giá có nguồn rõ ràng và không mang nhãn y khoa/sức khoẻ. */
export function verifiedReviews<T extends ReviewLike>(reviews: T[] | undefined): T[] {
  return (reviews ?? []).filter(
    (r) => Boolean(r.source?.trim()) && !isMedicalClaim(r.role, r.comment, r.name, r.tag),
  );
}
