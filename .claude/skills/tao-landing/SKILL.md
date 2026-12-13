---
name: tao-landing
description: Tự động tạo Landing Page sản phẩm Trà Dược Việt Nam theo chuẩn 19 module, phong cách TEVEN, gắn sẵn Pixel/Google Sheet, kiểm tra build, đẩy Git và trả về domain live trên Vercel (landing.traduoc.vn/[slug]). Dùng khi người dùng yêu cầu tạo landing page cho bất kỳ dòng trà nào (VD: Vạn Hỷ Trà, Vạn Lộc Trà, Vạn Phúc Trà, Trà Đinh...).
---

# Trà Dược VN - Landing Page Factory

## Mục tiêu
Từ tên sản phẩm người dùng nhập vào, tự động sinh trang đích hoàn chỉnh trong Next.js App Router, kiểm tra build sạch lỗi, đẩy lên GitHub để Vercel deploy và trả về đường dẫn chính thức.

## Quy trình bắt buộc (Chạy tuần tự, không bỏ bước)

### Bước 1: Chuẩn hóa Slug
Chuyển tên sản phẩm tiếng Việt sang slug chữ thường, không dấu, ngăn cách bằng dấu gạch ngang:
- "Vạn Hỷ Trà" -> `van-hy-tra`
- "Vạn Lộc Trà" -> `van-loc-tra`
- "Vạn Phúc Trà" -> `van-phuc-tra`
- Nếu người dùng chỉ định slug riêng (VD: `van-hy-tra-500g`), ưu tiên dùng slug người dùng yêu cầu.

### Bước 2: Lấy dữ liệu & Ảnh thật từ traduoc.vn
- Gọi API WooCommerce tại `https://traduoc.vn/wp-json/wc/store/v1/products?search=<tu-khoa>` (hoặc đọc trực tiếp trang chi tiết trên `https://traduoc.vn/shop/`) để lấy:
  - Tên sản phẩm chính xác.
  - Bảng giá & quy cách thật (100g, 200g, 500g, hộp thiếc, túi kraft...).
  - Mô tả hương vị, nguồn gốc, đường dẫn ảnh sản phẩm.
- Tải ảnh sản phẩm về `public/images/<slug>/` (hoặc dùng URL trực tiếp từ `traduoc.vn` vì `next.config.ts` đã mở `remotePatterns`).
- **Luật cứng:** Tuyệt đối không tự bịa giá, không bịa ưu đãi giảm giá hoặc đồng hồ đếm ngược giả, không dùng từ ngữ khẳng định chữa bệnh (vi phạm chính sách Meta Ads).

### Bước 3: Sinh file trang con `app/<slug>/page.tsx`
- Chỉ tạo duy nhất file `app/<slug>/page.tsx` gọi component lõi `<LandingTemplate />` từ `@/components/LandingTemplate`.
- Không sửa `components/LandingTemplate.tsx` trừ khi người dùng yêu cầu nâng cấp giao diện chung.
- Truyền đầy đủ `LandingPageProps` theo chuẩn 19 module:
  - **Tracking:** Mặc định lấy `process.env.NEXT_PUBLIC_FB_PIXEL_ID` và `process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID`. Nếu người dùng truyền Pixel ID riêng trong câu lệnh, ưu tiên ghi đè theo ID đó.
  - **Form đặt hàng:** Rút gọn 2 trường (Họ tên + SĐT), gửi về `/api/order` (tự động kèm UTM/fbclid đẩy Google Sheet và bắn Meta CAPI `Lead`), chuyển hướng về `/<slug>/cam-on`.
  - **Thông tin doanh nghiệp cố định:**
    - Công ty: CÔNG TY TNHH TRÀ DƯỢC VIỆT NAM
    - Địa chỉ: Số 15, Ngõ 19, Đường Hoàng Ngân, Phường Phan Đình Phùng, Tỉnh Thái Nguyên
    - Hotline: 1900 0093 | Website: traduoc.vn | Email: traduocvietnam@gmail.com
  - **Truy xuất nguồn gốc 8 bước chuẩn:**
    1. Vùng trồng (Xóm Hồng Thái, xã Tân Cương, Thái Nguyên)
    2. Chăm bón & Thu hái
    3. Sản xuất (Phơi héo, diệt men, vò, sao ráo, sao khô, làm sạch, sơ chế, bảo quản)
    4. Kiểm nghiệm (Hệ thống quản lý ATTP chuẩn ISO)
    5. Đóng gói (Tự kiểm đạt 6/6 chỉ tiêu)
    6. Bán hàng (Định danh đơn vị & nhân viên phụ trách)
    7. Vận chuyển (Đóng gói chống sốc, giao hàng toàn quốc)
    8. Phản hồi khách hàng (Xác thực đơn qua SĐT/mã đơn)

### Bước 4: Kiểm tra Build & Đẩy Git lên Vercel
1. Chạy lệnh `npm run build` để đảm bảo không có lỗi TypeScript hoặc lỗi build Next.js. Nếu lỗi, tự sửa ngay file `app/<slug>/page.tsx` rồi build lại cho đến khi pass.
2. Chạy tuần tự lệnh Git:
   ```bash
   git add app/<slug>/page.tsx public/images/<slug>/
   git commit -m "feat(landing): add <slug>"
   git push origin main
   ```

### Bước 5: Báo cáo kết quả & Trả Domain
Sau khi `git push` thành công, trả về ngắn gọn đúng mẫu sau:
- **Sản phẩm:** <Tên sản phẩm>
- **Link Landing Page:** `https://landing.traduoc.vn/<slug>`
- **Link Trang Cảm Ơn:** `https://landing.traduoc.vn/<slug>/cam-on`
- **Tracking:** Đã gắn Meta Pixel (`<ID>`) + TikTok Pixel (`<ID>`) + Webhook Google Sheet (`/api/order`).
- **Lưu ý:** Vercel đang tự động build, trang sẽ live sau khoảng 45-60 giây.
