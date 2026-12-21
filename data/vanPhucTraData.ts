import { LandingPageConfig } from '@/types/landing';
import { SHARED_BUSINESS_INFO } from '@/data/companyAssets';

// Vạn Phúc Trà — dòng trà móc câu. Giá lấy từ traduoc.vn (21/12/2026).
// Ảnh sản phẩm/vùng trồng/xưởng được prepareLandingConfig tự thay bằng ảnh sale-kit; link dưới đây chỉ là dự phòng.
export const vanPhucTraConfig: LandingPageConfig = {
  slug: 'van-phuc-tra',
  productName: 'Vạn Phúc Trà — Trà Móc Câu Thái Nguyên',
  eyebrow: 'TRÀ MÓC CÂU • THÁI NGUYÊN • TRUY XUẤT 8 BƯỚC',
  tagline:
    'Trà móc câu Thái Nguyên cánh xoăn nhỏ, nước xanh vàng, vị chát dịu và hậu ngọt — pha uống hằng ngày hay tiếp khách đều hợp. Mỗi gói có tem QR truy xuất 8 bước, chuẩn ISO 22000:2018.',
  highlights: [
    'Trà móc câu Thái Nguyên, cánh xoăn nhỏ, nước xanh vàng, vị chát dịu hậu ngọt.',
    'Rõ nguồn gốc: quét mã QR trên bao bì để xem lý lịch lô, vùng trồng và quy trình chế biến.',
    'Sản xuất khép kín chuẩn ISO 22000:2018, liên kết hơn 20 vùng nguyên liệu VietGAP.',
    'Nhận hàng được kiểm tra bao bì & quét QR trước khi thanh toán COD; hỗ trợ xuất hóa đơn VAT theo yêu cầu.',
  ],
  lotCode: 'in trên tem QR',
  harvestSummary: 'ghi trên tem QR từng lô',
  originShort: 'Thái Nguyên',
  verifyUrl: 'https://traduoc.vn/san-pham/van-phuc-tra-tui-100g/',
  heroPhotos: [
    {
      id: 'pouch100g',
      label: 'Túi 100g',
      caption: 'Túi 100g gọn nhẹ, phù hợp dùng thử và dùng hằng ngày.',
      imageUrl: 'https://traduoc.vn/wp-content/uploads/2025/06/01_ca1e30ec.jpg',
    },
    {
      id: 'pouch500g',
      label: 'Túi 500g',
      caption: 'Túi 500g tiết kiệm cho gia đình, văn phòng hoặc quán dùng đều.',
      imageUrl: 'https://traduoc.vn/wp-content/uploads/2026/12/01_ac319828.jpg',
    },
    {
      id: 'brewCup',
      label: 'Nước trà xanh vàng',
      caption: 'Nước trà xanh vàng trong, vị chát dịu mở đầu và hậu ngọt.',
      imageUrl: '/images/salekit/van-phuc-tra/liquor.webp',
    },
    {
      id: 'giftSet',
      label: 'Hộp biếu Vạn Phúc',
      caption: 'Hộp biếu Vạn Phúc cho dịp tiếp khách, biếu người thân.',
      imageUrl: '/images/salekit/van-phuc-tra/giftBox.webp',
    },
  ],
  companyGallery: [
    {
      id: 'farm',
      tag: '01 / VÙNG NGUYÊN LIỆU',
      title: 'Vùng nguyên liệu VietGAP',
      caption: 'Hợp tác hơn 20 vùng trồng tại Thái Nguyên, ghi chép nhật ký chăm bón và thu hái minh bạch.',
      imageUrl: 'https://traduoc.vn/wp-content/uploads/2024/03/Vung-nguyen-lieu-890x990.jpg',
    },
    {
      id: 'factory',
      tag: '02 / NHÀ XƯỞNG',
      title: 'Xưởng sản xuất ISO 22000:2018',
      caption: 'Sao sấy khép kín, kiểm soát nhiệt và độ ẩm chuẩn mực để giữ ổn định chất lượng qua từng mùa.',
      imageUrl: 'https://traduoc.vn/wp-content/uploads/2024/03/San-xuat-890x810.jpg',
    },
    {
      id: 'packing',
      tag: '03 / KIỂM ĐỊNH',
      title: 'Khu đóng gói & Kiểm nghiệm',
      caption: 'Đóng gói 2 lớp bảo vệ hương trà khỏi ẩm mốc, tự kiểm chỉ tiêu trước khi xuất xưởng.',
      imageUrl: 'https://traduoc.vn/wp-content/uploads/2024/03/Dong-goi-890x990.jpg',
    },
    {
      id: 'office',
      tag: '04 / VẬN HÀNH',
      title: 'Đội ngũ & Giao hàng toàn quốc',
      caption: 'Đóng hộp chống sốc giao tận nơi toàn quốc và xuất hóa đơn VAT theo yêu cầu.',
      imageUrl: 'https://traduoc.vn/wp-content/uploads/2024/03/Van-chuyen-890x810.jpg',
    },
  ],
  traceabilitySteps: [
    { step: 1, title: 'Vùng trồng', metaTag: 'VietGAP', detail: 'Nguyên liệu từ các vùng trồng liên kết đạt chuẩn VietGAP tại Thái Nguyên.', imageUrl: '/images/van-hy-tra/step-1-vung-trong.webp' },
    { step: 2, title: 'Chăm bón & Thu hái', metaTag: 'Nhật ký', detail: 'Ghi nhận nhật ký chăm sóc, thu hái búp tươi theo từng đợt.', imageUrl: '/images/van-hy-tra/step-2-thu-hai.webp' },
    { step: 3, title: 'Sản xuất', metaTag: 'Theo lô', detail: 'Phơi héo, diệt men, vò, sao khô, làm sạch và sơ chế theo từng lô sản xuất.', imageUrl: '/images/van-hy-tra/step-3-san-xuat.webp' },
    { step: 4, title: 'Kiểm nghiệm', metaTag: 'ISO 22000', detail: 'Hệ thống quản lý an toàn thực phẩm ISO 22000:2018 áp dụng cho khâu sản xuất.', imageUrl: '/images/van-hy-tra/step-4-kiem-nghiem.webp' },
    { step: 5, title: 'Đóng gói', metaTag: 'Tem QR', detail: 'Đóng gói theo lô, dán tem QR định danh để khách tra cứu lý lịch.', imageUrl: '/images/van-hy-tra/step-5-dong-goi-qr.webp' },
    { step: 6, title: 'Bán hàng', metaTag: 'TDVN', detail: 'Ghi nhận đơn vị bán Trà Dược Việt Nam và nhân viên phụ trách đơn.', imageUrl: '/images/van-hy-tra/step-6-ban-hang.webp' },
    { step: 7, title: 'Vận chuyển', metaTag: 'Toàn quốc', detail: 'Đóng hộp chống sốc, giao hàng toàn quốc.', imageUrl: '/images/van-hy-tra/step-7-van-chuyen.webp' },
    { step: 8, title: 'Phản hồi khách hàng', metaTag: 'Xác thực QR', detail: 'Khách xác thực bằng 4 số cuối SĐT hoặc mã đơn để đánh giá trực tiếp từng lô trà.', imageUrl: '/images/van-hy-tra/step-8-quet-qr-phan-hoi.webp' },
  ],
  flavorOrigin: [
    {
      label: '01 / DẠNG TRÀ',
      title: 'Trà móc câu cánh xoăn nhỏ',
      description: 'Búp trà được vò xoăn thành sợi nhỏ, đầu cong như móc câu — dạng trà quen thuộc của vùng chè Thái Nguyên.',
      photoId: 'pouch100g',
    },
    {
      label: '02 / HƯƠNG & VỊ',
      title: 'Chát dịu, hậu ngọt',
      description: 'Nước trà xanh vàng, vị chát dịu ở đầu lưỡi rồi chuyển hậu ngọt, hợp uống hằng ngày và tiếp khách.',
      photoId: 'brewCup',
    },
    {
      label: '03 / QUY CÁCH',
      title: 'Túi 100g và 500g, có hộp biếu',
      description: 'Túi 100g để dùng thử, túi 500g tiết kiệm cho nhu cầu dùng đều; có hộp biếu khi cần tặng.',
      photoId: 'giftSet',
    },
  ],
  brewingGuide: [
    { iconName: 'scale', label: 'Lượng trà', value: '5 – 8g', note: 'Dùng cho ấm 150ml; tăng hoặc giảm nhẹ theo độ đậm bạn thích', imageUrl: '/images/van-hy-tra/pha-1-luong-tra.webp' },
    { iconName: 'thermometer', label: 'Nhiệt độ nước', value: '85 – 90°C', note: 'Đun sôi rồi chờ khoảng 1–2 phút để nước dịu, tránh làm gắt vị trà', imageUrl: '/images/van-hy-tra/pha-2-nhiet-do.webp' },
    { iconName: 'clock', label: 'Thời gian hãm', value: '30 – 45 giây', note: 'Rót hết nước ra chén tống để giữ màu xanh vàng trong, hãm được nhiều lần', imageUrl: '/images/van-hy-tra/pha-3-thoi-gian-ham.webp' },
  ],
  variants: [
    { id: 'tui-100g', label: 'Túi 100g', sublabel: 'Gọn nhẹ, dùng thử hoặc dùng hằng ngày', price: 47000, photoId: 'pouch100g' },
    { id: 'tui-500g', label: 'Túi 500g', sublabel: 'Tiết kiệm cho nhu cầu dùng đều', price: 235000, badge: 'Tiết kiệm', photoId: 'pouch500g' },
  ],
  // Chưa có đánh giá/số liệu có nguồn kiểm chứng → để trống, template tự ẩn.
  reviews: [],
  faqs: [
    {
      question: 'Trà móc câu là gì, khác gì các loại trà xanh khác?',
      answer: 'Trà móc câu là dạng trà xanh Thái Nguyên có cánh xoăn nhỏ, đầu cong như móc câu. Nước trà xanh vàng, vị chát dịu và hậu ngọt.',
    },
    {
      question: 'Có hỗ trợ xuất hóa đơn VAT không?',
      answer: 'Có. Trà Dược Việt Nam hỗ trợ xuất hóa đơn VAT theo yêu cầu; anh/chị chỉ cần để lại thông tin khi nhân viên gọi xác nhận đơn hàng.',
    },
    {
      question: 'Khách nhận hàng có được kiểm tra trước khi trả tiền không?',
      answer: 'Có. Đơn giao COD toàn quốc cho phép anh/chị kiểm tra nguyên vẹn bao bì, đối chiếu thông tin và quét mã QR trước khi thanh toán.',
    },
    {
      question: 'Chính sách đổi trả được xử lý thế nào?',
      answer: 'Trong 7 ngày kể từ khi nhận hàng, nếu sản phẩm lỗi, bao bì hư hỏng hoặc giao sai quy cách, hãy gọi 1900 0093 để được hỗ trợ đổi trả.',
    },
  ],
  businessInfo: SHARED_BUSINESS_INFO,
  tracking: {
    fbPixelId: process.env.NEXT_PUBLIC_FB_PIXEL_ID,
    tiktokPixelId: process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID,
  },
};
