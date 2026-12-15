---
name: tao-landing
description: Tự động tạo Landing Page sản phẩm Trà Dược Việt Nam theo chuẩn 19 module, phong cách Editorial Xanh Lá - Kem Sáng (#fbfaf3, #eef5e2, #3f8c33, #1e4d22), có Vé Truy Xuất 8 bước và khối Hình ảnh & Năng lực doanh nghiệp (VietGAP, ISO 22000:2018, Timeline 1990-2025), gắn sẵn Pixel/Google Sheet, kiểm tra build, đẩy Git và trả về domain live trên Vercel (landing.traduoc.vn/[slug]). Dùng khi người dùng yêu cầu tạo landing page cho bất kỳ dòng trà nào (VD: Vạn Hỷ Trà, Vạn Lộc Trà, Vạn Phúc Trà, Trà Đinh...).
---

# Trà Dược VN - Landing Page Factory (v3 Full)

## Mục tiêu
Từ tên sản phẩm người dùng nhập vào, tự động sinh trang đích hoàn chỉnh trong Next.js App Router, kiểm tra build sạch lỗi, đẩy lên GitHub để Vercel deploy và trả về đường dẫn chính thức.

## Quy trình bắt buộc (Chạy tuần tự, không bỏ bước)

### Bước 1: Chuẩn hóa Slug
Chuyển tên sản phẩm tiếng Việt sang slug chữ thường, không dấu, ngăn cách bằng dấu gạch ngang:
- "Vạn Hỷ Trà" -> `van-hy-tra`
- "Vạn Lộc Trà" -> `van-loc-tra`
- "Vạn Phúc Trà" -> `van-phuc-tra`

### Bước 2: Lấy dữ liệu & Ảnh thật từ traduoc.vn
- Gọi WooCommerce Store API tại `https://traduoc.vn/wp-json/wc/store/v1/products?search=<tu-khoa>` (hoặc đọc trực tiếp từ `https://traduoc.vn/shop/`) để lấy tên sản phẩm, bảng giá từng phân loại, mô tả hương vị và URL ảnh thật.
- Tải ảnh sản phẩm về `public/images/<slug>/` hoặc dùng trực tiếp URL ảnh từ `traduoc.vn`.
- **Luật cứng:** Không bịa giá, không bịa khuyến mãi/đồng hồ đếm ngược giả, không dùng từ ngữ khẳng định chữa bệnh (vi phạm Meta Ads).

### Bước 3: Sinh file `app/<slug>/page.tsx`
- Chỉ tạo duy nhất `app/<slug>/page.tsx` gọi `<LandingTemplate />` từ `@/components/LandingTemplate`.
- Không sửa `components/LandingTemplate.tsx` trừ khi được yêu cầu đổi giao diện toàn hệ thống.
- Truyền đủ `LandingPageProps` gồm:
  - 19 module chuyển đổi & tracking.
  - `traceabilitySteps` (8 bước) & `traceabilityTicket` (vé lý lịch lô trà).
  - `companyProfile` (dùng chung bộ ảnh doanh nghiệp tại `public/images/company/`, chứng nhận VietGAP + ISO 22000:2018 và Timeline 1990-2025).
  - `tracking`: lấy mặc định từ `process.env.NEXT_PUBLIC_FB_PIXEL_ID` và `process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID` (hoặc ghi đè nếu người dùng chỉ định).

### Bước 4: Build & Deploy GitHub -> Vercel
1. Chạy `npm run build` đến khi pass sạch lỗi.
2. Chạy:
   ```bash
   git add app/<slug>/page.tsx public/images/<slug>/
   git commit -m "feat(landing): add <slug>"
   git push origin main
   ```

### Bước 5: Trả kết quả
- **Sản phẩm:** <Tên sản phẩm>
- **Link Landing Page:** `https://landing.traduoc.vn/<slug>`
- **Link Trang Cảm Ơn:** `https://landing.traduoc.vn/<slug>/cam-on`
- **Tracking:** Meta Pixel + Meta CAPI (`Lead`) + TikTok Pixel + Google Sheet (`/api/order`).
