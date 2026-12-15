import GiftLandingTemplate from '@/components/GiftLandingTemplate';
import { vanHyTraExperienceConfig } from '@/data/vanHyTraExperienceData';

export const metadata = {
  title: 'Vạn Hỷ Trà (Quà Biếu Thượng Hạng) — Trà Dược Việt Nam',
  description:
    'Vạn Hỷ Trà — món quà hỷ sự và tri ân thượng hạng từ Tân Cương, Thái Nguyên. Truy xuất nguồn gốc 8 bước chuẩn ISO 22000:2018, hỗ trợ xuất VAT, kiểm tra hàng trước khi thanh toán.',
};

// Nội dung dùng chung với Mẫu 1 (data/vanHyTraExperienceData.ts)
export default function VanHyTraMau2Page() {
  return (
    <GiftLandingTemplate config={{ ...vanHyTraExperienceConfig, slug: 'van-hy-tra-mau-2' }} />
  );
}
