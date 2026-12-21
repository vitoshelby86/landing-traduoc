import { BrandLogoAssets, CompanyProfile } from '@/types/landingLegacy';

// Logo chính thức lấy từ traduoc.vn, lưu local (không hotlink). Tạo lại bằng scripts/make-brand-logos.mjs.
export const SHARED_BRAND_LOGO: BrandLogoAssets = {
  color: '/images/brand/logo-traduoc-color.png',
  white: '/images/brand/logo-traduoc-white.png',
  markColor: '/images/brand/logo-traduoc-mark-color.png',
  markWhite: '/images/brand/logo-traduoc-mark-white.png',
};

export const SHARED_COMPANY_PROFILE: CompanyProfile = {
  logo: SHARED_BRAND_LOGO,
  headline: 'Năng lực sản xuất & Vùng nguyên liệu thực tế',
  summary:
    'Công ty TNHH Trà Dược Việt Nam sở hữu xưởng sản xuất đạt chuẩn ISO 22000:2018 và hợp tác chiến lược với hơn 20 đơn vị vùng trồng VietGAP tại Thái Nguyên, định hướng ổn định giá — ổn định chất lượng.',
  gallery: [
    {
      tag: 'Vùng nguyên liệu',
      title: 'Hơn 20 vùng trồng VietGAP',
      caption: 'Tự chủ nguồn búp trà tươi tại Tân Cương, Thái Nguyên theo quy trình canh tác sạch.',
      // Dán link ảnh thật 1 lần từ https://traduoc.vn/wp-content/uploads/...
      image: 'https://traduoc.vn/wp-content/uploads/2024/03/Vung-nguyen-lieu-890x990.jpg',
    },
    {
      tag: 'Xưởng sản xuất',
      title: 'Dây chuyền chuẩn ISO 22000',
      caption: 'Quy trình sao sấy khép kín, kiểm soát độ ẩm và giữ trọn hương cốm tự nhiên.',
      image: 'https://traduoc.vn/wp-content/uploads/2024/03/San-xuat-890x810.jpg',
    },
    {
      tag: 'Đóng gói & Kiểm nghiệm',
      title: 'Tự kiểm 6/6 chỉ tiêu lô',
      caption: 'Đóng gói túi Kraft/PE 2 lớp, hộp thiếc sang trọng và gắn tem QR truy xuất riêng.',
      image: 'https://traduoc.vn/wp-content/uploads/2024/03/Dong-goi-890x990.jpg',
    },
    {
      tag: 'Vận chuyển & VAT',
      title: 'Giao hỏa tốc & Xuất VAT',
      caption: 'Hỗ trợ xuất hóa đơn VAT miễn phí cho cá nhân/doanh nghiệp, giao hàng toàn quốc.',
      image: 'https://traduoc.vn/wp-content/uploads/2024/03/Van-chuyen-890x810.jpg',
    },
  ],
  certifications: [
    {
      code: 'VietGAP',
      title: 'Tiêu Chuẩn Nông Nghiệp Tốt VietGAP',
      description:
        'Liên kết hơn 20 đối tác vùng trồng đạt chuẩn VietGAP, đảm bảo nguồn nguyên liệu tự nhiên, tinh khiết và bền vững.',
    },
    {
      code: 'ISO',
      title: 'Chứng Nhận Quốc Tế ISO 22000:2018',
      description:
        'Hệ thống quản lý An toàn thực phẩm nghiêm ngặt từ khâu thu hái, chế biến đến đóng gói thành phẩm.',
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
};

// ---------------------------------------------------------------------------
// Thông tin dùng chung cho MỌI landing (2 template tự áp dụng qua prepareLandingConfig).
// Sửa ở đây một lần là toàn bộ trang cập nhật — không sửa lẻ từng page.tsx.
// ---------------------------------------------------------------------------
export const SHARED_BUSINESS_INFO = {
  companyName: 'CÔNG TY TNHH TRÀ DƯỢC VIỆT NAM',
  address: 'Số 15, Ngõ 19, Đường Hoàng Ngân, Phường Phan Đình Phùng, Tỉnh Thái Nguyên',
  hotline: '1900 0093',
  email: 'traduocvietnam@gmail.com',
  website: 'traduoc.vn',
  zaloUrl: 'https://zalo.me/19000093',
  isoText: 'Hệ thống quản lý An toàn thực phẩm chuẩn ISO 22000:2018 & VietGAP',
};

export const SHARED_TIMELINE = [
  { year: '1990', title: 'Khởi nguồn tự doanh', desc: 'Gắn bó với nghề làm trà tại vùng chè Thái Nguyên, tích lũy hơn 30 năm kinh nghiệm.' },
  { year: '2018', title: 'Mở rộng TMĐT', desc: 'Đưa trà sạch Thái Nguyên đến người tiêu dùng cả nước qua các kênh thương mại điện tử.' },
  { year: '2021', title: 'TRAF VINA & Xưởng ISO', desc: 'Thành lập TRAF VINA, vận hành xưởng sản xuất đạt chứng nhận an toàn thực phẩm ISO 22000:2018.' },
  { year: '2022', title: '20+ vùng VietGAP', desc: 'Mở rộng liên kết chuẩn hóa canh tác sạch cùng hơn 20 vùng trồng tại Thái Nguyên.' },
  { year: '2023', title: '150.000 SP / 1 triệu USD', desc: 'Đạt mốc hơn 150.000 sản phẩm mỗi năm và doanh thu 1 triệu USD.' },
  { year: '2024', title: 'Trà Dược Việt Nam', desc: 'Phát triển thương hiệu Trà Dược Việt Nam & TraF, doanh thu đạt 1,3 triệu USD.' },
  { year: '2025', title: 'Truy xuất 8 bước', desc: 'Chuẩn hóa truy xuất 8 bước cho từng lô thành phẩm, nâng tầm minh bạch chuỗi trà Việt.', highlight: true },
];
