import ExperienceLandingTemplate from '@/components/ExperienceLandingTemplate';
import { vanHyTraExperienceConfig } from '@/data/vanHyTraExperienceData';

export const metadata = {
  title: 'Vạn Hỷ Trà — Trà Xanh Thái Nguyên | Trà Dược Việt Nam',
  description:
    'Vạn Hỷ Trà: trà đinh nõn thượng hạng Thái Nguyên, hương cốm non, hậu ngọt sâu. Truy xuất nguồn gốc 8 bước chuẩn ISO 22000:2018, kiểm tra hàng trước khi thanh toán.',
};

export default function VanHyTraPage() {
  return <ExperienceLandingTemplate config={vanHyTraExperienceConfig} />;
}
