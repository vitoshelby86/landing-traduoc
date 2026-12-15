# Trà Dược Việt Nam — Landing Page Factory (v6)

Hệ thống dựng nhanh nhiều Landing Page cho Trà Dược Việt Nam (`landing-traduoc.vercel.app/[slug]`), tích hợp sẵn **2 mẫu template**:
1. **Mẫu số 1 (`editorial`):** Botanical Editorial & Heritage (`/van-hy-tra`).
2. **Mẫu số 2 (`festive`):** Contemporary Festive & Gifting Light-First — Trà Biếu & Quà Tặng Thượng Hạng (`/van-hy-tra-mau-2`).

## Điểm mới ở bản v6 (Gọn nhẹ & Tiết kiệm token)
- **Dùng chung ảnh doanh nghiệp 1 lần duy nhất (`data/companyAssets.ts`):** Dán 4 link ảnh xưởng/vùng trồng từ `traduoc.vn` vào `SHARED_COMPANY_PROFILE` 1 lần, mọi landing page sinh ra sau này đều tự động kế thừa.
- **Lấy link ảnh sản phẩm trực tiếp từ `traduoc.vn`:** Skill `.claude/skills/tao-landing/SKILL.md` dùng 1 lệnh `node -e` gọi WooCommerce Store API lấy giá & URL ảnh, không tải file nặng vào repo Git.

## Khởi chạy nhanh
```bash
npm install
cp .env.example .env.local
npm run dev
```
Mở `http://localhost:3000` để xem Mẫu 1 (`/van-hy-tra`) và Mẫu 2 (`/van-hy-tra-mau-2`).

## Trang quản lý Landing Page
Trang chủ `/` liệt kê mọi `app/<slug>/page.tsx` (giá, template, cảnh báo thiếu nội dung, link UTM Facebook/TikTok, xuất CSV). Danh sách sinh bởi `scripts/generate-registry.mjs` (tự chạy ở `npm run dev` / `npm run build`, hoặc `npm run registry`) vào `data/landingRegistry.json` — nhớ commit file này cùng trang mới. Trang không được index (noindex).
