import LandingTemplate from '@/components/LandingTemplate';
import { LandingPageProps } from '@/types/landing';

export const metadata = {
  title: 'Vạn Lộc Trà — Trà Nõn Tôm Thái Nguyên Hảo Hạng | Trà Dược Việt Nam',
  description:
    'Vạn Lộc Trà nõn tôm hảo hạng (1 tôm – 1 lá) giống chè Thanh Trà Thái Nguyên, hương thanh dịu, hậu ngọt. Truy xuất nguồn gốc 8 bước.',
};

const pageData: LandingPageProps = {
  slug: 'van-loc-tra',
  productName: 'Vạn Lộc Trà — Trà Nõn Tôm Thái Nguyên Hảo Hạng',
  tagline:
    'Mỗi ngụm trà như mở ra nguồn tài lộc và sung túc. Nõn tôm 1 tôm – 1 lá giống chè Thanh Trà, hương thanh dịu, hậu ngọt thanh.',
  heroMedia: {
    type: 'image',
    src: 'https://traduoc.vn/wp-content/uploads/2025/06/01_1dbd6cf1.jpg',
  },
  highlights: [
    'Thu hái thủ công búp chè nõn tôm non (1 tôm – 1 lá) giống chè Thanh Trà, Thái Nguyên.',
    'Hương thơm thanh dịu, tiền vị chát vừa phải, hậu vị ngọt thanh, sắc nước vàng ánh xanh.',
    'Cánh trà nõn tôm hơi cong, săn chắc và đều nhau.',
    'Truy xuất nguồn gốc 8 bước, hệ thống quản lý An toàn thực phẩm chuẩn ISO.',
  ],
  flavorOrigin: {
    origin:
      'Giống chè Thanh Trà tại Thái Nguyên, thu hái thủ công từ búp chè nõn tôm non (1 tôm – 1 lá). Vùng trồng tại xóm Hồng Thái, xã Tân Cương, Thái Nguyên.',
    tasteNotes:
      'Hương thơm thanh dịu, tiền vị chát vừa phải, hậu vị ngọt thanh. Nước trà có sắc vàng ánh xanh.',
    harvestInfo:
      'Chế biến theo quy trình phơi héo, diệt men, vò, sao ráo, sao khô, làm sạch, sơ chế và bảo quản; cánh trà nõn tôm hơi cong, săn chắc và đều nhau.',
  },
  traceabilitySteps: [
    {
      step: 1,
      title: 'Vùng trồng',
      description: 'Định danh rõ vùng trồng tại xóm Hồng Thái, xã Tân Cương, Thái Nguyên.',
    },
    {
      step: 2,
      title: 'Chăm bón & Thu hái',
      description: 'Ghi nhận nhật ký chăm sóc và sản lượng hái theo từng ngày thực tế.',
    },
    {
      step: 3,
      title: 'Sản xuất',
      description: 'Quy trình khép kín theo mã lô: Phơi héo, diệt men, vò, sao ráo, sao khô, làm sạch, sơ chế và bảo quản.',
    },
    {
      step: 4,
      title: 'Kiểm nghiệm',
      description: 'Kiểm nghiệm chất lượng theo dòng sản phẩm và tuân thủ hệ thống quản lý An toàn thực phẩm chuẩn ISO.',
    },
    {
      step: 5,
      title: 'Đóng gói',
      description: 'Đóng gói chuẩn quy cách theo từng lô thành phẩm, tổ đóng gói tự kiểm đạt 6/6 chỉ tiêu trước khi xuất xưởng.',
    },
    {
      step: 6,
      title: 'Bán hàng',
      description: 'Ghi nhận trực tiếp đơn vị bán và mã nhân viên phụ trách đơn hàng của Trà Dược Việt Nam.',
    },
    {
      step: 7,
      title: 'Vận chuyển',
      description: 'Đóng gói chống sốc cẩn thận, giao hàng toàn quốc qua đơn vị vận chuyển chuyên nghiệp.',
    },
    {
      step: 8,
      title: 'Phản hồi khách hàng',
      description: 'Khách hàng xác thực đơn bằng 4 số cuối SĐT hoặc mã đơn để đánh giá trực tiếp chất lượng từng lô trà.',
    },
  ],
  brewingGuide: [
    { label: 'Lượng trà', value: '5–8g trà cho ấm 150–200ml' },
    { label: 'Nhiệt độ nước', value: '80–85°C (không dùng nước sôi 100°C)' },
    { label: 'Thời gian hãm', value: '30–45 giây cho nước đầu, hãm được nhiều nước' },
  ],
  variants: [
    {
      id: 'vlt-100g-kraft',
      label: 'Vạn Lộc Trà 100g (Túi kraft)',
      price: 67000,
      image: 'https://traduoc.vn/wp-content/uploads/2025/06/02_90c68dba.jpg',
    },
    {
      id: 'vlt-100g-thiec',
      label: 'Vạn Lộc Trà 100g (Hộp thiếc)',
      price: 105000,
      badge: 'Phổ biến',
      image: 'https://traduoc.vn/wp-content/uploads/2025/06/01_1fb63fcd.jpg',
    },
    {
      id: 'vlt-500g-kraft',
      label: 'Vạn Lộc Trà 500g (Túi kraft)',
      price: 335000,
      badge: 'Tiết kiệm',
      image: 'https://traduoc.vn/wp-content/uploads/2025/06/01_1dbd6cf1.jpg',
    },
  ],
  reviews: [],
  policySummary: {
    shipping: 'Giao hàng toàn quốc từ 2–4 ngày làm việc, đóng gói chống sốc kỹ lưỡng.',
    payment: 'Nhận hàng, kiểm tra đúng sản phẩm & tem QR rồi mới thanh toán (COD).',
    returns: 'Đổi trả miễn phí trong 7 ngày nếu bao bì rách, ẩm mốc hoặc giao sai quy cách.',
  },
  faqs: [
    {
      question: 'Vạn Lộc Trà là trà gì?',
      answer: 'Là trà xanh Thái Nguyên hảo hạng, làm từ búp chè nõn tôm non (1 tôm – 1 lá) của giống chè Thanh Trà, thu hái thủ công.',
    },
    {
      question: 'Vạn Lộc Trà có những quy cách nào?',
      answer: 'Có 3 quy cách: Túi kraft 100g, Hộp thiếc 100g và Túi kraft 500g.',
    },
    {
      question: 'Làm sao để kiểm tra truy xuất nguồn gốc 8 bước?',
      answer: 'Mỗi sản phẩm đều có tem QR riêng gắn trên bao bì. Anh/chị chỉ cần mở camera điện thoại hoặc Zalo quét mã để xem thông tin lô trà.',
    },
    {
      question: 'Bảo quản trà sau khi mở túi như thế nào?',
      answer: 'Kẹp chặt miệng túi hoặc đậy kín nắp hộp thiếc, để nơi khô ráo, tránh ánh nắng trực tiếp và mùi mạnh.',
    },
  ],
  businessInfo: {
    companyName: 'CÔNG TY TNHH TRÀ DƯỢC VIỆT NAM',
    taxId: 'Đang cập nhật theo GPKD',
    address: 'Số 15, Ngõ 19, Đường Hoàng Ngân, Phường Phan Đình Phùng, Tỉnh Thái Nguyên',
    hotline: '1900 0093',
    website: 'traduoc.vn',
    zaloUrl: 'https://zalo.me/19000093',
    certifications: [
      'Hệ thống quản lý An toàn thực phẩm chuẩn ISO',
      'Truy xuất nguồn gốc 8 bước minh bạch từng lô sản phẩm',
    ],
  },
  tracking: {
    fbPixelId: process.env.NEXT_PUBLIC_FB_PIXEL_ID,
    tiktokPixelId: process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID,
  },
};

export default function VanLocTraPage() {
  return <LandingTemplate {...pageData} />;
}
