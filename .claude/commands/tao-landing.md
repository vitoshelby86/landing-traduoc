---
name: tao-landing
description: Tự động tạo Landing Page sản phẩm Trà Dược Việt Nam theo chuẩn 19 module, hỗ trợ chọn Mẫu 1 (Editorial Light-First), tự lấy giá & link ảnh trực tiếp từ traduoc.vn (không tải file), kế thừa dữ liệu doanh nghiệp dùng chung, gắn sẵn Pixel/Google Sheet, kiểm tra build, đẩy Git và trả về domain live trên Vercel (landing.traduoc.vn/[slug]). Dùng khi người dùng yêu cầu tạo landing page cho bất kỳ dòng trà nào (VD: Vạn Hỷ Trà, Vạn Lộc Trà, Vạn Phúc Trà, Vạn Thịnh Song Trà, Trà Đinh...).
---

# Trà Dược VN - Landing Page Factory (v8 — Multi-Template + Manager)

## Danh sách Template hiện có
- **`editorial` (Mẫu số 1 — Mặc định):** Botanical Editorial & Heritage (`#fbfaf3` / `#eef5e2` / `#3f8c33` / `#1e4d22`), phù hợp dòng trà xanh bán lẻ chủ lực.

## Quy trình bắt buộc (Chạy tuần tự, không bỏ bước)

### Bước 1: Chuẩn hóa Slug & Chọn Template
- Chuyển tên sản phẩm tiếng Việt sang slug chữ thường, không dấu, ngăn cách bằng dấu gạch ngang (`van-hy-tra`, `van-loc-tra`, `van-thinh-song-tra`...).
- Chỉ còn Mẫu 1 (`editorial`); không dùng mẫu quà biếu `festive` (đã xoá).

### Bước 2: Lấy giá & Link ảnh trực tiếp từ traduoc.vn (Không tải file ảnh)
- Chạy lệnh Node.js 1 dòng sau để lấy tên, bảng giá và danh sách URL ảnh từ WooCommerce Store API:
  ```bash
  node -e "fetch('https://traduoc.vn/wp-json/wc/store/v1/products?search=' + encodeURIComponent('<tu-khoa>')).then(r=>r.json()).then(d=>console.log(JSON.stringify(d.map(p=>({name:p.name, prices:p.prices, images:p.images.map(i=>i.src)})), null, 2)))"
  ```
- **Luật cứng:** Dùng trực tiếp URL ảnh `https://traduoc.vn/wp-content/uploads/...` gắn vào `heroMedia.src` và `variants[].image`. Không bịa giá, không bịa ưu đãi giả, không dùng từ ngữ chữa bệnh.

### Bước 3: Sinh file `app/<slug>/page.tsx`
- Chỉ tạo duy nhất file `app/<slug>/page.tsx` gọi `<LandingTemplate />` từ `@/components/LandingTemplate`.
- Import `SHARED_COMPANY_PROFILE` từ `@/data/companyAssets` để truyền vào `companyProfile`.
- Không sửa các file trong `components/templates/` trừ khi được yêu cầu đổi giao diện toàn hệ thống.

### Bước 4: Build & Deploy GitHub -> Vercel
1. Chạy `npm run build` đến khi pass sạch lỗi.
2. Chạy:
   ```bash
   git add app/<slug>/page.tsx
   git commit -m "feat(landing): add <slug> (<template>)"
   git push origin main
   ```

### Bước 5: Trả kết quả
- **Sản phẩm:** <Tên sản phẩm> (Template: `editorial`)
- **Link Landing Page:** `https://landing.traduoc.vn/<slug>`
- **Link Trang Cảm Ơn:** `https://landing.traduoc.vn/<slug>/cam-on`
- **Tracking:** Meta Pixel + Meta CAPI (`Lead`) + TikTok Pixel + Google Sheet (`/api/order`).
