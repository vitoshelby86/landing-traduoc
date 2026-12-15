# Trà Dược Việt Nam — Landing Page Factory (v3 Full)

Hệ thống dựng nhanh nhiều Landing Page cho Trà Dược Việt Nam (`landing.traduoc.vn/[slug]`):
- Giao diện Editorial Light-First (Playfair Display + Be Vietnam Pro, bảng màu `#fbfaf3` / `#eef5e2` / `#3f8c33` / `#1e4d22`).
- Vé Truy Xuất Nguồn Gốc 8 bước có tia quét QR.
- Khối Hình ảnh & Năng lực doanh nghiệp (Gallery 4:3, VietGAP, ISO 22000:2018, Timeline 1990–2025).
- Đủ 19 module chuyển đổi & tracking (Meta Pixel + CAPI `Lead`, TikTok Pixel, UTM + `fbclid` -> Google Sheets).

## Khởi chạy nhanh
```bash
npm install
cp .env.example .env.local
npm run dev
```
Đặt ảnh sản phẩm vào `public/images/van-hy-tra/` (`hop-100g.png`, `tui-500g.png`) và ảnh doanh nghiệp vào `public/images/company/`, sau đó mở `http://localhost:3000/van-hy-tra`.
