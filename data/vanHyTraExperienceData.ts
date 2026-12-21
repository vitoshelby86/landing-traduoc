import { LandingPageConfig } from '@/types/landing';

// Điền link ảnh thật từ https://traduoc.vn/wp-content/uploads/... vào từng trường imageUrl
export const vanHyTraExperienceConfig: LandingPageConfig = {
  slug: 'van-hy-tra',
  productName: 'Vạn Hỷ Trà — Trà Xanh Thái Nguyên',
  rating: '5.00★',
  eyebrow: 'TÂN CƯƠNG, THÁI NGUYÊN • TRUY XUẤT 8 BƯỚC',
  tagline:
    'Búp trà xanh hái từ xóm Hồng Thái, Tân Cương — mở nắp dậy hương cốm non thanh dịu, nước xanh vàng trong, tiền chát nhẹ và hậu ngọt đọng sâu. Minh bạch từng lô qua mã QR 8 bước chuẩn ISO 22000:2018.',
  highlights: [
    'Cốt trà xanh Tân Cương thuần khiết: hương cốm tự nhiên, không tẩm hương liệu hay phụ gia.',
    'Rõ nguồn gốc từng lô: quét mã QR đối chiếu vùng trồng, ngày thu hái và quy trình chế biến.',
    'Sản xuất khép kín chuẩn ISO 22000:2018, liên kết hơn 20 vùng nguyên liệu VietGAP.',
    'Nhận hàng được kiểm tra bao bì & quét QR trước khi thanh toán COD; hỗ trợ xuất hóa đơn VAT theo yêu cầu.',
  ],
  lotCode: 'TP-181126-01',
  harvestSummary: '25/10/2026 (130 kg)',
  originShort: 'Xóm Hồng Thái, Tân Cương',
  verifyUrl: 'https://tdvn.agrito.vn/v/WPAQ4J3TDK-VK06DE9M',
  heroPhotos: [
    {
      id: 'tin100g',
      label: 'Hộp thiếc đỏ 100g',
      caption: 'Hộp thiếc đỏ kín khí giữ hương cốm non, gọn gàng đặt bàn tiếp khách hoặc làm quà biếu.',
      imageUrl: 'https://traduoc.vn/wp-content/uploads/2025/06/01_a05464ac.jpg',
    },
    {
      id: 'pouch500g',
      label: 'Túi 500g nẹp chống ẩm',
      caption: 'Túi Kraft/PE 2 lớp có khóa nẹp chống ẩm — tối ưu cho gia đình và văn phòng dùng thường xuyên.',
      imageUrl: 'https://traduoc.vn/wp-content/uploads/2026/12/01_4ac3e3c5.jpg',
    },
    {
      id: 'brewCup',
      label: 'Nước trà xanh vàng',
      caption: 'Hãm ở 80–85°C cho sắc xanh vàng trong trẻo, vị chát dịu mở đầu và hậu ngọt lưu cổ họng.',
      imageUrl: 'https://traduoc.vn/wp-content/uploads/2026/06/cam-quan-khi-pha-nuoc.jpg',
    },
    {
      id: 'gift200',
      label: 'Hộp đóng ấm 200g',
      caption: 'Hộp đóng ấm 200g, dễ phối bộ biếu đối tác, người thân hoặc dùng tại nhà và phòng làm việc.',
      imageUrl: 'https://traduoc.vn/wp-content/uploads/2025/06/01_56e2d845.jpg',
    },
    {
      id: 'giftSet',
      label: 'Hộp biếu Vạn Hỷ',
      caption: 'Hộp biếu Vạn Hỷ cho dịp tiếp khách, biếu người thân.',
      imageUrl: '', // chỉ dùng ảnh hộp biếu thật từ sale-kit; thiếu thì ẩn
    },
    {
      id: 'pouch100g',
      label: 'Túi Kraft 100g',
      caption: 'Túi 100g gọn nhẹ, phù hợp dùng thử và dùng hằng ngày.',
      imageUrl: 'https://traduoc.vn/wp-content/uploads/2025/06/01_9acca4b0.jpg',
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
      caption: 'Tự kiểm đạt 6/6 chỉ tiêu trước khi xuất xưởng, đóng gói 2 lớp bảo vệ hương trà khỏi ẩm mốc.',
      imageUrl: 'https://traduoc.vn/wp-content/uploads/2024/03/Dong-goi-890x990.jpg',
    },
    {
      id: 'office',
      tag: '04 / VẬN HÀNH',
      title: 'Đội ngũ & Giao hàng toàn quốc',
      caption: 'Hơn 40 nhân sự vận hành, đóng hộp chống sốc giao tận nơi và xuất hóa đơn VAT theo yêu cầu.',
      imageUrl: 'https://traduoc.vn/wp-content/uploads/2024/03/Van-chuyen-890x810.jpg',
    },
  ],
  timeline: [
    { year: '1990', title: 'Khởi nguồn tự doanh', desc: 'Gắn bó với nghề làm trà tại vùng chè Thái Nguyên, tích lũy hơn 30 năm kinh nghiệm.' },
    { year: '2018', title: 'Mở rộng TMĐT', desc: 'Đưa trà sạch Thái Nguyên đến người tiêu dùng cả nước qua các kênh thương mại điện tử.' },
    { year: '2021', title: 'TRAF VINA & Xưởng ISO', desc: 'Thành lập TRAF VINA, vận hành xưởng sản xuất đạt chứng nhận an toàn thực phẩm ISO 22000:2018.' },
    { year: '2022', title: '20+ vùng VietGAP', desc: 'Mở rộng liên kết chuẩn hóa canh tác sạch cùng hơn 20 vùng trồng tại Thái Nguyên.' },
    { year: '2023', title: '150.000 SP / 1 triệu USD', desc: 'Đạt mốc hơn 150.000 sản phẩm mỗi năm và doanh thu 1 triệu USD.' },
    { year: '2024', title: 'Trà Dược Việt Nam', desc: 'Phát triển thương hiệu Trà Dược Việt Nam & TraF, doanh thu đạt 1,3 triệu USD.' },
    { year: '2025', title: 'Truy xuất 8 bước', desc: 'Chuẩn hóa truy xuất 8 bước cho từng lô thành phẩm, nâng tầm minh bạch chuỗi trà Việt.', highlight: true },
  ],
  traceabilitySteps: [
    { step: 1, title: 'Vùng trồng', metaTag: 'VietGAP', detail: 'Hộ Phạm Văn Phong – Thửa 2, xóm Hồng Thái, xã Tân Cương, Thái Nguyên (1.500 m²).', imageUrl: '/images/van-hy-tra/step-1-vung-trong.webp' },
    { step: 2, title: 'Chăm bón & Thu hái', metaTag: '130 kg', detail: 'Ghi nhận nhật ký chăm sóc rõ ràng, hái thủ công 130 kg búp tươi ngày 25/10/2026.', imageUrl: '/images/van-hy-tra/step-2-thu-hai.webp' },
    { step: 3, title: 'Sản xuất', metaTag: 'SX-261026-01', detail: 'Lô SX-261026-01: Phơi héo, diệt men, vò, sao ráo, sao khô, làm sạch và sơ chế.', imageUrl: '/images/van-hy-tra/step-3-san-xuat.webp' },
    { step: 4, title: 'Kiểm nghiệm', metaTag: 'ISO 22000', detail: 'Đạt chuẩn Hệ thống quản lý An toàn thực phẩm ISO 22000:2018 (hiệu lực đến 01/07/2027).', imageUrl: '/images/van-hy-tra/step-4-kiem-nghiem.webp' },
    { step: 5, title: 'Đóng gói', metaTag: '6/6 chỉ tiêu', detail: 'Lô TP-181126-01 đóng túi Kraft/PE 2 lớp, tổ đóng gói tự kiểm đạt 6/6 chỉ tiêu.', imageUrl: '/images/van-hy-tra/step-5-dong-goi-qr.webp' },
    { step: 6, title: 'Bán hàng', metaTag: 'TDVN', detail: 'Ghi nhận trực tiếp đơn vị bán Trà Dược Việt Nam và mã nhân viên phụ trách.', imageUrl: '/images/van-hy-tra/step-6-ban-hang.webp' },
    { step: 7, title: 'Vận chuyển', metaTag: 'J&T Express', detail: 'Đóng hộp chống sốc, giao hàng toàn quốc qua đơn vị vận chuyển J&T Express.', imageUrl: '/images/van-hy-tra/step-7-van-chuyen.webp' },
    { step: 8, title: 'Phản hồi khách hàng', metaTag: 'Xác thực QR', detail: 'Khách xác thực bằng 4 số cuối SĐT hoặc mã đơn để đánh giá trực tiếp từng lô trà.', imageUrl: '/images/van-hy-tra/step-8-quet-qr-phan-hoi.webp' },
  ],
  flavorOrigin: [
    {
      label: '01 / XUẤT XỨ',
      title: 'Đất chè xóm Hồng Thái, Tân Cương',
      description: 'Thổ nhưỡng đặc trưng vùng Tân Cương giúp búp trà tích lũy dưỡng chất, tạo nên cốt trà đậm vị mà vẫn êm dịu khi thưởng thức.',
      photoId: 'tin100g',
    },
    {
      label: '02 / HƯƠNG & VỊ',
      title: 'Hương cốm non, hậu ngọt sâu',
      description: 'Mở gói thơm dịu mùi cốm mới; pha ra nước xanh vàng trong, vị chát nhẹ đầu lưỡi và hậu ngọt lưu lại lâu sau khi uống.',
      photoId: 'brewCup',
    },
    {
      label: '03 / THU HÁI & SAO SẤY',
      title: 'Tuyển búp non, sao sấy chuẩn lửa',
      description: 'Hái búp tươi theo từng đợt, kiểm soát chặt chẽ khâu diệt men và sao khô để giữ trọn hương tự nhiên, hãm bền nhiều tuần trà.',
      photoId: 'pouch500g',
    },
  ],
  brewingGuide: [
    { iconName: 'scale', label: 'Lượng trà', value: '5 – 8g', note: 'Dùng cho ấm 150ml; tăng hoặc giảm nhẹ theo độ đậm bạn thích', imageUrl: '/images/van-hy-tra/pha-1-luong-tra.webp' },
    { iconName: 'thermometer', label: 'Nhiệt độ nước', value: '80 – 85°C', note: 'Đun sôi rồi chờ khoảng 2 phút để nước dịu, tránh làm gắt vị trà', imageUrl: '/images/van-hy-tra/pha-2-nhiet-do.webp' },
    { iconName: 'clock', label: 'Thời gian hãm', value: '30 – 45 giây', note: 'Rót hết nước ra chén tống để giữ màu xanh vàng trong và hãm được 4–5 lần', imageUrl: '/images/van-hy-tra/pha-3-thoi-gian-ham.webp' },
  ],
  variants: [
    { id: 'tui-100g', label: 'Túi 100g', sublabel: 'Gọn nhẹ, dùng thử hoặc dùng hằng ngày', price: 117000, photoId: 'pouch100g' },
    { id: 'hop-100g', label: 'Hộp 100g', sublabel: 'Hộp thiếc đặt bàn trà hoặc làm quà tặng nhỏ', price: 160000, photoId: 'tin100g' },
    { id: 'hop-200g', label: 'Hộp đóng ấm 200g', sublabel: 'Phù hợp dùng đều cho gia đình, văn phòng hoặc biếu tặng', price: 234000, badge: 'Phổ biến', photoId: 'gift200' },
    { id: 'tui-500g', label: 'Túi 500g', sublabel: 'Tiết kiệm cho nhu cầu dùng đều', price: 585000, badge: 'Tiết kiệm', photoId: 'pouch500g' },
  ],
  reviews: [
    {
      name: 'Hưng Trần',
      role: 'Kinh doanh',
      rating: 5,
      tag: 'Khách hàng xác thực',
      comment: 'Bên mình tiếp khách thường xuyên và thỉnh thoảng đặt trà làm quà biếu. Điểm khiến mình ưng là làm việc rõ ràng, có xuất hóa đơn VAT đầy đủ và chất lượng giữ ổn định.',
      photoUrl: 'https://traduoc.vn/wp-content/uploads/2024/03/465413684_9175758732435583_2527795128027812850_n.jpg',
    },
    {
      name: 'BS Cường',
      role: 'Bác sĩ',
      rating: 5,
      tag: 'Khách hàng xác thực',
      comment: 'Thưởng trà mỗi ngày quan trọng nhất là nguồn gốc sạch và uống điều độ. Quét mã QR thấy rõ vùng trồng VietGAP, ngày thu hái và chuẩn ISO 22000 nên dùng rất yên tâm.',
      photoUrl: 'https://traduoc.vn/wp-content/uploads/2025/07/3-1.jpg',
    },
    {
      name: 'Chú Hoàng Nam',
      role: 'Chủ nhà hàng',
      rating: 5,
      tag: 'Khách hàng xác thực',
      comment: 'Lấy trà đều đặn qua nhiều đợt mà hương cốm và độ đậm vẫn giữ được sự đồng đều. Túi 500g có nẹp chống ẩm mở ra đóng lại rất tiện bảo quản.',
      photoUrl: 'https://traduoc.vn/wp-content/uploads/2024/03/327904191_555461089935575_6326473367324362679_n.jpg',
    },
  ],
  faqs: [
    {
      question: 'Có hỗ trợ xuất hóa đơn VAT khi mua lẻ hoặc đặt quà biếu không?',
      answer: 'Có. Trà Dược Việt Nam hỗ trợ xuất hóa đơn VAT theo yêu cầu; anh/chị chỉ cần để lại thông tin khi nhân viên gọi xác nhận đơn hàng.',
    },
    {
      question: 'Quét mã QR truy xuất nguồn gốc trên bao bì sẽ xem được gì?',
      answer: 'Quét tem QR bằng camera điện thoại hoặc Zalo sẽ mở lý lịch lô trà (ví dụ TP-181126-01) với thông tin thửa trồng, ngày thu hái, lô sản xuất và chứng nhận ISO 22000:2018.',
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
  businessInfo: {
    companyName: 'CÔNG TY TNHH TRÀ DƯỢC VIỆT NAM',
    address: 'Số 15, Ngõ 19, Đường Hoàng Ngân, Phường Phan Đình Phùng, Tỉnh Thái Nguyên',
    hotline: '1900 0093',
    email: 'traduocvietnam@gmail.com',
    website: 'traduoc.vn',
    zaloUrl: 'https://zalo.me/19000093',
    isoText: 'Hệ thống quản lý An toàn thực phẩm chuẩn ISO 22000:2018 & VietGAP',
  },
  tracking: {
    fbPixelId: process.env.NEXT_PUBLIC_FB_PIXEL_ID,
    tiktokPixelId: process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID,
  },
};
