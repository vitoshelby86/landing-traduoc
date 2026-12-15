import LandingTemplate from '@/components/LandingTemplate';
import { SHARED_COMPANY_PROFILE } from '@/data/companyAssets';
import { LandingPageProps } from '@/types/landing';

export const metadata = {
  title: 'Vạn Thịnh Song Trà — Bộ Trà Đinh Biếu Tặng Cao Cấp | Trà Dược Việt Nam',
  description:
    'Vạn Thịnh Song Trà: bộ quà biếu 2 hộp thiếc đỏ trà đinh thượng hạng Long Vân Tân Cương, Thái Nguyên (2 x 100g), hộp quà xanh navy lót nhung vàng. Truy xuất nguồn gốc 8 bước, xuất VAT miễn phí.',
};

const IMG = 'https://traduoc.vn/wp-content/uploads/2025/06/';

const pageData: LandingPageProps = {
  template: 'festive',
  slug: 'van-thinh-song-tra',
  productName: 'Vạn Thịnh Song Trà — Bộ Trà Đinh Thượng Hạng Biếu Tặng Cao Cấp',
  tagline:
    'Hai hộp thiếc đỏ trà đinh thượng hạng Tân Cương trong hộp quà xanh navy lót nhung vàng — món quà trang trọng cho dịp lễ Tết, tri ân và tiếp khách.',
  heroMedia: {
    type: 'image',
    src: `${IMG}01_96cf6790.jpg`,
  },
  highlights: [
    'Bộ quà gồm 2 hộp thiếc đỏ, mỗi hộp 100g Trà Đinh Thượng Hạng Vạn Thịnh Trà.',
    'Giống chè Long Vân đạt VietGAP, vùng Tân Cương, Thái Nguyên; búp trà non chiếm khoảng 99%, hái từ cây chè lâu năm.',
    'Hương cốm non, vị chát nhẹ, hậu ngọt sâu; nước trà vàng xanh trong, hãm được nhiều nước.',
    'Hộp quà bìa cứng bọc giấy mỹ thuật xanh navy, lót nhung vàng, mở như cuốn sách, có dây buộc sang trọng.',
    'Truy xuất nguồn gốc 8 bước, hỗ trợ xuất hóa đơn VAT miễn phí cho cá nhân và doanh nghiệp.',
  ],
  flavorOrigin: {
    origin:
      'Giống chè Long Vân đạt VietGAP tại vùng Tân Cương, Thái Nguyên — nguyên liệu là búp trà non (khoảng 99% búp) hái từ những cây chè lâu năm.',
    tasteNotes:
      'Hương cốm non, vị chát nhẹ đầu lưỡi và hậu ngọt sâu. Nước trà vàng xanh trong, giữ được hương vị qua nhiều nước hãm.',
    harvestInfo:
      'Chế biến khép kín theo quy trình phơi héo, diệt men, vò, sao ráo, sao khô, làm sạch và bảo quản; đóng hộp thiếc đỏ có tem QR truy xuất.',
  },
  traceabilitySteps: [
    { step: 1, title: 'Vùng trồng', description: 'Định danh rõ vùng trồng tại Tân Cương, Thái Nguyên.' },
    { step: 2, title: 'Chăm bón & Thu hái', description: 'Ghi nhận nhật ký chăm sóc và sản lượng hái theo từng ngày thực tế.' },
    { step: 3, title: 'Sản xuất', description: 'Quy trình khép kín theo mã lô: phơi héo, diệt men, vò, sao ráo, sao khô, làm sạch và bảo quản.' },
    { step: 4, title: 'Kiểm nghiệm', description: 'Kiểm nghiệm chất lượng theo dòng sản phẩm, tuân thủ hệ thống quản lý An toàn thực phẩm ISO 22000:2018.' },
    { step: 5, title: 'Đóng gói', description: 'Đóng gói chuẩn quy cách theo từng lô thành phẩm, tự kiểm 6/6 chỉ tiêu trước khi xuất xưởng.' },
    { step: 6, title: 'Bán hàng', description: 'Ghi nhận trực tiếp đơn vị bán và mã nhân viên phụ trách đơn hàng của Trà Dược Việt Nam.' },
    { step: 7, title: 'Vận chuyển', description: 'Đóng gói chống sốc cẩn thận, giao hàng toàn quốc qua đơn vị vận chuyển chuyên nghiệp.' },
    { step: 8, title: 'Phản hồi khách hàng', description: 'Khách hàng xác thực đơn bằng 4 số cuối SĐT hoặc mã đơn để đánh giá trực tiếp chất lượng từng lô trà.' },
  ],
  companyProfile: SHARED_COMPANY_PROFILE,
  brewingGuide: [
    { label: 'Lượng trà', value: '5–8g trà cho ấm 150–200ml' },
    { label: 'Nhiệt độ nước', value: '80–85°C (không dùng nước sôi 100°C)' },
    { label: 'Thời gian hãm', value: '30–45 giây cho nước đầu, hãm được nhiều nước' },
  ],
  variants: [
    {
      id: 'vtst-2x100g',
      label: 'Vạn Thịnh Song Trà — Bộ quà 2 hộp thiếc đỏ (2 x 100g)',
      price: 740000,
      badge: 'Quà biếu',
      image: `${IMG}01_96cf6790.jpg`,
    },
  ],
  reviews: [],
  policySummary: {
    shipping: 'Giao hàng toàn quốc từ 2–4 ngày làm việc, đóng gói chống sốc kỹ lưỡng, hỗ trợ xuất VAT miễn phí.',
    payment: 'Nhận hàng, kiểm tra đúng sản phẩm & tem QR rồi mới thanh toán (COD).',
    returns: 'Đổi trả miễn phí trong 7 ngày nếu bao bì rách, ẩm mốc hoặc giao sai quy cách.',
  },
  faqs: [
    {
      question: 'Bộ Vạn Thịnh Song Trà gồm những gì?',
      answer: 'Gồm 2 hộp thiếc đỏ, mỗi hộp 100g Trà Đinh Thượng Hạng Vạn Thịnh Trà, đựng trong hộp quà bìa cứng bọc giấy mỹ thuật xanh navy, lót nhung vàng.',
    },
    {
      question: 'Trà làm từ giống chè nào, vùng nào?',
      answer: 'Giống chè Long Vân đạt VietGAP, vùng Tân Cương, Thái Nguyên; nguyên liệu là búp trà non, hái từ cây chè lâu năm.',
    },
    {
      question: 'Doanh nghiệp mua biếu có xuất hóa đơn VAT được không?',
      answer: 'Có. Trà Dược Việt Nam hỗ trợ xuất hóa đơn VAT miễn phí cho cá nhân và doanh nghiệp.',
    },
    {
      question: 'Làm sao để kiểm tra truy xuất nguồn gốc 8 bước?',
      answer: 'Mỗi sản phẩm có tem QR riêng trên bao bì. Anh/chị mở camera điện thoại hoặc Zalo quét mã để xem thông tin lô trà.',
    },
    {
      question: 'Đặt hàng hoặc cần tư vấn thì liên hệ thế nào?',
      answer: 'Anh/chị đặt hàng qua Hotline 1900 0093 hoặc Zalo Trà Dược Việt Nam, hoặc để lại thông tin trên trang để được gọi lại.',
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

export default function VanThinhSongTraPage() {
  return <LandingTemplate {...pageData} />;
}
