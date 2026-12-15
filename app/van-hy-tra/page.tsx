import LandingTemplate from '@/components/LandingTemplate';
import { vanHyTraBaseData } from '@/data/vanHyTraData';

export const metadata = {
  title: 'Vạn Hỷ Trà — Trà Xanh Thái Nguyên | Trà Dược Việt Nam',
  description: 'Vạn Hỷ Trà nguyên bản vùng Tân Cương Thái Nguyên, truy xuất nguồn gốc 8 bước chuẩn ISO 22000:2018.',
};

export default function VanHyTraPage() {
  return <LandingTemplate template="editorial" slug="van-hy-tra" {...vanHyTraBaseData} />;
}
