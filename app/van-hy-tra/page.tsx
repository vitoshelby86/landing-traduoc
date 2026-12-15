import LandingTemplate from '@/components/LandingTemplate';
import { LandingPageProps } from '@/types/landing';

export const metadata = {
  title: 'Vạn Hỷ Trà — Trà Xanh Thái Nguyên | Trà Dược Việt Nam',
  description: 'Vạn Hỷ Trà nguyên bản vùng Tân Cương Thái Nguyên, truy xuất nguồn gốc 8 bước chuẩn ISO 22000:2018.',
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
    'Xưởng sản xuất đạt chứng nhận quốc tế ISO 22000:2018.',
    'Giao hàng toàn quốc, kiểm tra hàng & quét mã QR trước khi thanh toán.',
  ],
  flavorOrigin: {
    origin: 'Xóm Hồng Thái, xã Tân Cương, tỉnh Thái Nguyên — vùng thổ nhưỡng trứ danh cho vị trà đượm và hương cốm đặc trưng.',
    tasteNotes: 'Nước trà xanh vàng trong, hương cốm non thanh mát, vị chát nhẹ đầu lưỡi và hậu ngọt lưu lâu nơi cổ họng.',
    harvestInfo: 'Thu hái thủ công theo từng lô rõ sản lượng, chế biến khép kín từ phơi héo, diệt men, vò đến sao khô giữ trọn dược tính.',
  },
  traceabilityTicket: {
    lotCode: 'TP-181126-01',
    originShort: 'Hộ Phạm Văn Phong • Xóm Hồng Thái, Tân Cương',
    harvestDate: '25/10/2026 (130 kg búp tươi)',
    standard: 'ISO 22000:2018 • Đạt 6/6 chỉ tiêu',
    packSpec: '100g / 500g • Túi Kraft/PE 2 lớp & Hộp thiếc',
    verifyUrl: 'https://tdvn.agrito.vn/v/WPAQ4J3TDK-VK06DE9M',
  },
  traceabilitySteps: [
    {
      step: 1,
      title: 'Vùng trồng',
      description: 'Định danh rõ từng thửa trồng tại xóm Hồng Thái, xã Tân Cương, Thái Nguyên (Hộ Phạm Văn Phong – Thửa 2, 1.500 m²).',
    },
    {
      step: 2,
      title: 'Chăm bón & Thu hái',
      description: 'Ghi nhận nhật ký chăm sóc và sản lượng hái theo từng ngày thực tế (130 kg búp tươi ngày 25/10/2026).',
    },
    {
      step: 3,
      title: 'Sản xuất',
      description: 'Quy trình khép kín theo mã lô SX-261026-01: Phơi héo, diệt men, vò, sao ráo, sao khô, làm sạch và bảo quản.',
    },
    {
      step: 4,
      title: 'Kiểm nghiệm',
      description: 'Kiểm nghiệm chất lượng theo dòng sản phẩm và tuân thủ hệ thống quản lý An toàn thực phẩm chuẩn ISO 22000:2018.',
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
      description: 'Đóng gói chống sốc cẩn thận, giao hàng toàn quốc qua đơn vị vận chuyển chuyên nghiệp (J&T Express).',
    },
    {
      step: 8,
      title: 'Phản hồi khách hàng',
      description: 'Khách hàng xác thực đơn bằng 4 số cuối SĐT hoặc mã đơn để đánh giá trực tiếp chất lượng từng lô trà.',
    },
  ],
  companyProfile: {
    headline: 'Năng lực sản xuất & Vùng nguyên liệu thực tế',
    summary: 'Công ty TNHH Trà Dược Việt Nam sở hữu xưởng sản xuất đạt chuẩn ISO 22000:2018 và hợp tác chiến lược với hơn 20 đơn vị vùng trồng VietGAP tại Thái Nguyên, định hướng ổn định giá — ổn định chất lượng.',
    gallery: [
      {
        tag: 'Vùng nguyên liệu',
        title: 'Hơn 20 vùng trồng VietGAP',
        caption: 'Tự chủ nguồn búp trà tươi tại Tân Cương, Thái Nguyên theo quy trình canh tác sạch.',
      },
      {
        tag: 'Xưởng sản xuất',
        title: 'Dây chuyền chuẩn ISO 22000',
        caption: 'Quy trình sao sấy khép kín, kiểm soát độ ẩm và giữ trọn hương cốm tự nhiên.',
      },
      {
        tag: 'Đóng gói & Kiểm nghiệm',
        title: 'Tự kiểm 6/6 chỉ tiêu lô',
        caption: 'Đóng gói túi Kraft/PE 2 lớp, hộp thiếc sang trọng và gắn tem QR truy xuất riêng.',
      },
      {
        tag: 'Vận chuyển & VAT',
        title: 'Giao hỏa tốc & Xuất VAT',
        caption: 'Hỗ trợ xuất hóa đơn VAT miễn phí cho cá nhân/doanh nghiệp, giao hàng toàn quốc.',
      },
    ],
    certifications: [
      {
        code: 'VietGAP',
        title: 'Tiêu Chuẩn Nông Nghiệp Tốt VietGAP',
        description: 'Liên kết hơn 20 đối tác vùng trồng đạt chuẩn VietGAP, đảm bảo nguồn nguyên liệu tự nhiên, tinh khiết và bền vững.',
      },
      {
        code: 'ISO',
        title: 'Chứng Nhận Quốc Tế ISO 22000:2018',
        description: 'Hệ thống quản lý An toàn thực phẩm nghiêm ngặt từ khâu thu hái, chế biến đến đóng gói thành phẩm.',
      },
    ],
    milestones: [
      {
        year: '1990',
        title: 'Khởi nguồn vùng chè',
        description: 'Thành lập mô hình nuôi trồng và chăm sóc chè tự doanh tại Thái Nguyên.',
      },
      {
        year: '2021',
        title: 'Xây xưởng chuẩn ISO',
        description: 'Xây dựng xưởng sản xuất đạt chuẩn ISO 22000:2018 theo định hướng ổn định giá & chất lượng.',
      },
      {
        year: '2023',
        title: '150.000+ sản phẩm/năm',
        description: 'Phát triển đa kênh toàn quốc, đội ngũ 30–40 nhân sự phục vụ khách lẻ và doanh nghiệp.',
      },
      {
        year: '2025',
        title: 'Trà Dược Việt Nam',
        description: 'Mở rộng hệ sinh thái Trà Xanh, Trà Dược, Trà Cụ và truy xuất minh bạch 8 bước.',
        highlight: true,
      },
    ],
  },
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
      name: 'Anh Hưng Trần',
      location: 'Kinh doanh',
      rating: 5,
      comment: 'Doanh nghiệp bên anh mỗi tháng dùng mấy cân trà Thái Nguyên tiếp khách, cần lấy VAT mà mãi mới gặp được bên em. Doanh nghiệp làm việc rất chỉn chu và uy tín.',
    },
    {
      name: 'BS Cường',
      location: 'Bác sĩ',
      rating: 5,
      comment: 'Uống trà xanh rất tốt cho sức khỏe nhưng phải uống đúng và sạch. Trà của bên bạn thơm ngon, đậm đà, được nước và rất yên tâm về nguồn gốc.',
    },
    {
      name: 'Chú Hoàng Nam',
      location: 'Chủ nhà hàng',
      rating: 5,
      comment: 'Chú uống trà của bên cháu 3 năm nay, ấn tượng nhất là chất lượng đồng đều, giá không thay đổi. Đóng gói dày nhiều lớp giữ hương rất tốt.',
    },
  ],
  policySummary: {
    shipping: 'Giao hàng toàn quốc từ 2–4 ngày làm việc, hỗ trợ vận chuyển hỏa tốc và xuất VAT miễn phí.',
    payment: 'Nhận hàng, kiểm tra đúng sản phẩm & tem QR rồi mới thanh toán (COD).',
    returns: 'Đổi trả miễn phí trong 48h bất kể lý do nếu không hài lòng về chất lượng.',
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
      question: 'Doanh nghiệp mua biếu có được xuất hóa đơn VAT không?',
      answer: 'Có. Trà Dược Việt Nam hỗ trợ xuất hóa đơn VAT miễn phí, nhanh gọn cho cả khách hàng cá nhân và doanh nghiệp.',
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
      'Hệ thống quản lý An toàn thực phẩm chuẩn ISO 22000:2018',
      'Hơn 20 vùng trồng hợp tác đạt chuẩn VietGAP tại Thái Nguyên',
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
