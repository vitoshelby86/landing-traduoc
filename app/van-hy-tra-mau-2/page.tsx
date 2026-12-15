import LandingTemplate from '@/components/LandingTemplate';
import { vanHyTraBaseData } from '@/data/vanHyTraData';

export const metadata = {
  title: 'Vạn Hỷ Trà (Quà Biếu Thượng Hạng) — Trà Dược Việt Nam',
  description: 'Vạn Hỷ Trà — Món quà hỷ sự & tri ân thượng hạng từ Tân Cương Thái Nguyên, truy xuất nguồn gốc 8 bước chuẩn ISO 22000:2018.',
};

export default function VanHyTraMau2Page() {
  return <LandingTemplate template="festive" slug="van-hy-tra-mau-2" {...vanHyTraBaseData} />;
}
