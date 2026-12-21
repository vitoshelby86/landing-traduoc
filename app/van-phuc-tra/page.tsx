import ExperienceLandingTemplate from '@/components/ExperienceLandingTemplate';
import { vanPhucTraConfig } from '@/data/vanPhucTraData';

export const metadata = {
  title: 'Vạn Phúc Trà — Trà Móc Câu Thái Nguyên | Trà Dược Việt Nam',
  description:
    'Vạn Phúc Trà: trà móc câu Thái Nguyên, nước xanh vàng, chát dịu hậu ngọt. Truy xuất nguồn gốc 8 bước chuẩn ISO 22000:2018, kiểm tra hàng trước khi thanh toán.',
};

export default function VanPhucTraPage() {
  return <ExperienceLandingTemplate config={vanPhucTraConfig} />;
}
