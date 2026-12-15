---
name: tao-landing
description: Tự động tạo Landing Page sản phẩm Trà Dược Việt Nam theo chuẩn 19 module, hỗ trợ chọn Mẫu 1 (Editorial Light-First) hoặc Mẫu 2 (Festive & Gifting Light-First — Trà Biếu & Quà Tặng Thượng Hạng), tự lấy giá & link ảnh trực tiếp từ traduoc.vn (không tải file), kế thừa dữ liệu doanh nghiệp dùng chung, gắn sẵn Pixel/Google Sheet, kiểm tra build, đẩy Git và trả về domain live trên Vercel (landing-traduoc.vercel.app/[slug]), tự cập nhật trang quản lý ở trang chủ. Dùng khi người dùng yêu cầu tạo landing page cho bất kỳ dòng trà nào (VD: Vạn Hỷ Trà, Vạn Lộc Trà, Vạn Phúc Trà, Vạn Thịnh Song Trà, Trà Đinh...).
---

# Trà Dược VN - Landing Page Factory (v7 — Remote Image URLs & Shared Assets)

## Danh sách Template hiện có
- **`editorial` (Mẫu số 1 — Mặc định):** Botanical Editorial & Heritage (`#fbfaf3` / `#eef5e2` / `#3f8c33` / `#1e4d22`), phù hợp dòng trà xanh chủ lực bán lẻ.
- **`festive` (Mẫu số 2):** Contemporary Festive & Gifting Light-First (`#FFFDF9` / `#FAF4E8` / `#F2F7F3`, nhấn đỏ son `#B82925`, xanh ngọc lục bảo `#156846` và viền vàng đồng `#C89A3E`), phù hợp dòng trà biếu, quà tặng lễ Tết và đơn doanh nghiệp cần xuất VAT (*Vạn Hỷ Trà*, *Vạn Thịnh Song Trà*, *Combo Trà & Bánh*).

## Trang quản lý (trang chủ `/`)
- `components/LandingManager.tsx` + `lib/getLandingPages.ts` đọc `data/landingRegistry.json` (sinh lúc `predev`/`prebuild`). Hiển thị giá, ảnh, template, cảnh báo thiếu nội dung (đánh giá, phiếu lô, ảnh hero), copy link gốc/FB/TikTok kèm UTM, lọc/sắp xếp, xuất CSV; trạng thái/ghim/ghi chú lưu localStorage.
- Trang mới chỉ cần nằm ở `app/<slug>/page.tsx`; không phải sửa trang quản lý. Luôn để `template` và `productName`/`title` viết dạng chuỗi đơn giản để script đọc được.

## Quy trình bắt buộc (Chạy tuần tự, không bỏ bước)

### Bước 1: Chuẩn hóa Slug & Chọn Template
- Chuyển tên sản phẩm tiếng Việt sang slug chữ thường, không dấu, ngăn cách bằng dấu gạch ngang (`van-hy-tra`, `van-loc-tra`, `van-thinh-song-tra`...).
- Nếu người dùng ghi "mẫu 2", "festive", "quà biếu", "quà tết" -> đặt `template: 'festive'`. Ngược lại dùng `template: 'editorial'`.
- Nếu người dùng chỉ định slug riêng (VD: `van-hy-tra-tet`), ưu tiên dùng slug đó.

### Bước 2: Lấy giá & Link ảnh trực tiếp từ traduoc.vn (Không tải file ảnh)
- Chạy lệnh Node.js 1 dòng sau để lấy tên, bảng giá và danh sách URL ảnh từ WooCommerce Store API:
  ```bash
  node -e "fetch('https://traduoc.vn/wp-json/wc/store/v1/products?search=' + encodeURIComponent('<tu-khoa>')).then(r=>r.json()).then(d=>console.log(JSON.stringify(d.map(p=>({name:p.name, prices:p.prices, images:p.images.map(i=>i.src)})), null, 2)))"
  ```
- **Luật cứng:**
  - Dùng trực tiếp URL ảnh `https://traduoc.vn/wp-content/uploads/...` gắn vào `heroMedia.src` và `variants[].image` (`next.config.ts` đã mở sẵn `remotePatterns`). **Không** tải ảnh về `public/images/`.
  - Không bịa giá, không bịa khuyến mãi/đồng hồ đếm ngược giả, không dùng từ ngữ khẳng định chữa bệnh (vi phạm chính sách Meta Ads).

### Bước 3: Sinh file `app/<slug>/page.tsx`
- Chỉ tạo duy nhất file `app/<slug>/page.tsx` gọi `<LandingTemplate />` từ `@/components/LandingTemplate`.
- **Import `SHARED_COMPANY_PROFILE` từ `@/data/companyAssets`** để truyền vào prop `companyProfile` (không viết lại dữ liệu doanh nghiệp, giúp đồng bộ 4 ảnh xưởng/vùng trồng trên mọi trang).
- Không sửa các file trong `components/templates/` trừ khi được yêu cầu đổi giao diện toàn hệ thống.
- Truyền đủ `LandingPageProps` gồm:
  - `template` (`'editorial'` hoặc `'festive'`), `slug`, `productName`, `tagline`, `heroMedia`, `highlights`, `flavorOrigin`, `brewingGuide`, `variants`, `reviews`, `policySummary`, `faqs`.
  - `traceabilitySteps` (8 bước chuẩn) & `traceabilityTicket`.
  - `companyProfile: SHARED_COMPANY_PROFILE`.
  - `businessInfo` cố định của CÔNG TY TNHH TRÀ DƯỢC VIỆT NAM (Hotline `1900 0093`, `traduoc.vn`).
  - `tracking`: mặc định lấy `process.env.NEXT_PUBLIC_FB_PIXEL_ID` và `process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID` (ghi đè nếu người dùng truyền ID riêng).

### Bước 4: Build & Deploy GitHub -> Vercel
1. Chạy `npm run build` đến khi pass sạch lỗi TypeScript & Next.js. (`prebuild` tự chạy `scripts/generate-registry.mjs` để cập nhật `data/landingRegistry.json` — danh sách cho trang quản lý ở trang chủ `/`.)
   - Nếu không chạy được build (VD: môi trường Linux/cloud với node_modules Windows) thì chạy `node scripts/generate-registry.mjs` và `node node_modules/typescript/bin/tsc --noEmit -p .`, rồi báo người dùng tự build + push trên máy.
2. Chạy tuần tự (chỉ add đúng 2 file, không add file khác đang sửa dở):
   ```bash
   git add app/<slug>/page.tsx data/landingRegistry.json
   git commit -m "feat(landing): add <slug> (<template>)"
   git push origin main
   ```
   Nếu push bị chặn (403) thì báo người dùng đẩy từ terminal máy họ, không dùng `--force`.

### Bước 5: Trả kết quả
Trả về ngắn gọn đúng mẫu:
- **Sản phẩm:** <Tên sản phẩm> (Template: `<editorial | festive>`)
- **Link Landing Page:** `https://landing-traduoc.vercel.app/<slug>`
- **Link Trang Cảm Ơn:** `https://landing-traduoc.vercel.app/<slug>/cam-on`
- **Trang quản lý:** `https://landing-traduoc.vercel.app/` (tự có trang mới sau deploy)
- **Tracking:** Meta Pixel + Meta CAPI (`Lead`) + TikTok Pixel + Google Sheet (`/api/order`).
- **Lưu ý:** Vercel đang tự động build, trang sẽ live sau khoảng 45–60 giây.
