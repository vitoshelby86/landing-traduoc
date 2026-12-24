// Dữ liệu dùng chung cho nhóm BR (thương hiệu). Số liệu lấy từ brand-data, không thêm số mới.
import { BRAND_FACTS } from './brand-data';
import { adsSafeText } from './brand-data';

export const BR_TAGLINE = adsSafeText(
  `Trà xanh Thái Nguyên từ vùng trồng đạt chuẩn VietGAP, chế biến tại xưởng ${BRAND_FACTS.iso}, truy xuất rõ nguồn gốc từng lô.`,
);

export const BR_STATS = [
  { value: BRAND_FACTS.span, label: 'Gắn bó với nghề trà' },
  { value: BRAND_FACTS.iso, label: 'Xưởng sản xuất' },
  { value: '20+', label: 'Vùng trồng VietGAP' },
] as const;

/** Ba chặng của BR-06-B; câu chữ theo quy trình đã ghi trong dữ liệu truy xuất (bước 2, 3, 5). */
export const BR_STAGES = [
  { key: 'farm', title: 'Thu hái', desc: 'Ghi nhận nhật ký chăm sóc và sản lượng hái theo ngày.' },
  { key: 'factory', title: 'Chế biến', desc: 'Quy trình khép kín theo mã lô: phơi héo, diệt men, vò, sao khô, bảo quản.' },
  { key: 'pack', title: 'Đóng gói', desc: 'Đóng gói đúng quy cách theo từng lô thành phẩm.' },
] as const;
