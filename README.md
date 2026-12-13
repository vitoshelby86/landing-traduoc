# Trà Dược Việt Nam — Landing Page Factory

Hệ thống tạo nhanh nhiều Landing Page sản phẩm cho Trà Dược Việt Nam (`landing.traduoc.vn/[slug]`) chạy trên Next.js App Router, Tailwind CSS, Vercel và Claude Code Skill.

## 1. Cài đặt lần đầu
1. Giải nén thư mục `landing-traduoc` và mở Terminal tại thư mục đó.
2. Cài đặt thư viện:
   ```bash
   npm install
   ```
3. Copy `.env.example` thành `.env.local` và điền:
   - `NEXT_PUBLIC_FB_PIXEL_ID` / `META_PIXEL_ID` / `META_CAPI_TOKEN`
   - `NEXT_PUBLIC_TIKTOK_PIXEL_ID`
   - `SHEET_WEBHOOK_URL` (tạo từ file `scripts/google-apps-script.js`)
4. Đặt ảnh sản phẩm mẫu của Vạn Hỷ Trà vào `public/images/van-hy-tra/` (`hop-100g.png`, `tui-500g.png`).
5. Chạy thử local:
   ```bash
   npm run dev
   ```
   Mở `http://localhost:3000/van-hy-tra`.

## 2. Kết nối GitHub & Vercel
1. Khởi tạo Git và đẩy lên GitHub:
   ```bash
   git init
   git add .
   git commit -m "init: landing-traduoc factory"
   git branch -M main
   git remote add origin <YOUR_GITHUB_REPO_URL>
   git push -u origin main
   ```
2. Import repo vào Vercel, khai báo toàn bộ biến môi trường từ `.env.local`, và trỏ subdomain `landing.traduoc.vn` (CNAME -> `cname.vercel-dns.com`).

## 3. Dùng Claude Code tạo Landing Page mới
Mở `claude` ngay trong thư mục `landing-traduoc` và gõ:
```text
/tao-landing tạo cho tôi landing page Vạn Lộc Trà
```
Claude Code sẽ tự động lấy thông tin từ `traduoc.vn/shop/`, sinh `app/van-loc-tra/page.tsx`, chạy `npm run build`, đẩy lên GitHub và trả về link `https://landing.traduoc.vn/van-loc-tra`.
