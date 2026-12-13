import LandingTemplate from '@/components/LandingTemplate';
import { LandingPageProps } from '@/types/landing';

export const metadata = {
  title: 'Vạn Hỷ Trà — Trà Xanh Thái Nguyên | Trà Dược Việt Nam',
  description: 'Vạn Hỷ Trà nguyên bản vùng Tân Cương Thái Nguyên, truy xuất nguồn gốc 8 bước chuẩn ISO.',
};

const pageData: LandingPageProps = {
  slug: 'van-hy-tra',
  productName: 'Vạn Hỷ Trà — Trà Xanh Thái Nguyên',
  tagline: 'Búp trà xanh tuyển chọn vùng Tân Cương, hương cốm tự nhiên, tiền chát dịu hậu ngọt sâu, truy xuất minh bạch 8 bước.',
  heroMedia: {
    type: 'image',
    src: '/images/van-hy-tra/hop-100g.png',
  },
  highlights: [
    '100% búp trà xanh Tân Cương nguyên bản, không tẩm ướp hương liệu.',
    'Truy xuất nguồn gốc 8 bước đến từng thửa trồng & lô đóng gói.',
    'Hệ thống quản lý An toàn thực phẩm đạt chứng nhận ISO.',
    'Giao hàng toàn quốc, kiểm tra hàng & quét mã QR trước khi thanh toán.',
  ],
  flavorOrigin: {
    origin: 'Xóm Hồng Thái, xã Tân Cương, tỉnh Thái Nguyên — vùng thổ nhưỡng trứ danh cho vị trà đượm và hương cốm đặc trưng.',
    tasteNotes: 'Nước trà xanh vàng trong, hương cốm non thanh mát, vị chát nhẹ đầu lưỡi và hậu ngọt lưu lâu nơi cổ họng.',
    harvestInfo: 'Thu hái thủ công theo từng lô rõ sản lượng, chế biến khép kín từ phơi héo, diệt men, vò đến sao khô giữ trọn dược tính.',
  },
  traceabilitySteps: [
    {
      step: 1,
      title: 'Vùng trồng',
      description: 'Định danh rõ từng thửa trồng tại xóm Hồng Thái, xã Tân Cương, Thái Nguyên (VD: Hộ Phạm Văn Phong - Thửa 2, 1.500 m²).',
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
    { label: 'Thời gian hãm', value: '30–45 giây cho nước đầu, hãm được 4–5 nước' },
  ],
  variants: [
    {
      id: 'vht-100g',
      label: 'Vạn Hỷ Trà 100g (Hộp thiếc / Túi Kraft)',
      price: 117000,
      image: '/images/van-hy-tra/hop-100g.png',
    },
    {
      id: 'vht-200g',
      label: 'Combo 2 x 100g (200g)',
      price: 234000,
      badge: 'Phổ biến',
      image: '/images/van-hy-tra/hop-100g.png',
    },
    {
      id: 'vht-500g',
      label: 'Vạn Hỷ Trà 500g (Túi nẹp chống ẩm)',
      price: 585000,
      badge: 'Tiết kiệm',
      image: '/images/van-hy-tra/tui-500g.png',
    },
  ],
  reviews: [
    {
      name: 'Anh Minh Tuấn',
      location: 'Hà Nội',
      rating: 5,
      comment: 'Nước trà xanh trong, mở túi thơm mùi cốm nhẹ chứ không bị gắt mùi hương liệu. Quét thử mã QR thấy rõ cả lô sản xuất nên rất yên tâm.',
    },
    {
      name: 'Chú Hùng',
      location: 'Hải Phòng',
      rating: 5,
      comment: 'Tôi uống trà Thái Nguyên mấy chục năm, loại này vị tiền chát dịu, hậu ngọt sâu. Túi 500g có nẹp kẹp miệng tiện bảo quản.',
    },
    {
      name: 'Chị Lan Anh',
      location: 'TP.HCM',
      rating: 5,
      comment: 'Đặt hộp thiếc đỏ 100g biếu bố, giao hàng nhanh và đóng gói chắc chắn. Bố mình pha khen ngon ngay ấm đầu.',
    },
  ],
  policySummary: {
    shipping: 'Giao hàng toàn quốc từ 2–4 ngày làm việc, đóng gói chống sốc kỹ lưỡng.',
    payment: 'Nhận hàng, kiểm tra đúng sản phẩm & tem QR rồi mới thanh toán (COD).',
    returns: 'Đổi trả miễn phí trong 7 ngày nếu bao bì rách, ẩm mốc hoặc giao sai quy cách.',
  },
  faqs: [
    {
      question: 'Vạn Hỷ Trà có tẩm ướp hương liệu không?',
      answer: 'Không. Sản phẩm cam kết 100% búp trà xanh Thái Nguyên nguyên bản, giữ hương cốm tự nhiên từ quá trình sao sấy.',
    },
    {
      question: 'Làm sao để kiểm tra truy xuất nguồn gốc 8 bước?',
      answer: 'Mỗi sản phẩm đều có tem QR riêng gắn trên bao bì. Anh/chị chỉ cần mở camera điện thoại hoặc Zalo quét mã để xem đầy đủ thông tin lô trà.',
    },
    {
      question: 'Bảo quản trà sau khi mở túi như thế nào?',
      answer: 'Kẹp chặt miệng túi bằng nẹp chống ẩm hoặc đậy kín nắp hộp thiếc, để nơi khô ráo, tránh ánh nắng trực tiếp và mùi mạnh.',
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

export default function VanHyTraPage() {
  return <LandingTemplate {...pageData} />;
}
