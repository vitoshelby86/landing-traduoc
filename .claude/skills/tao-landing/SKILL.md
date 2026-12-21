---
name: tao-landing
description: Tạo, sửa và chuẩn hoá landing page sản phẩm Trà Dược Việt Nam theo hướng TEMPLATE-FIRST (Mẫu 1 Experience / Mẫu 2 Gift). Tự quét ảnh sale-kit E:\Downloads\01_SALE-KIT_2026, map vào slot, áp chuẩn mobile CRO + ads compliance, build, đẩy Git và trả link https://landing-traduoc.vercel.app/<slug>.
---

# Trà Dược VN — Landing Page Factory (v9 — TEMPLATE-FIRST)

Domain live: `https://landing-traduoc.vercel.app/<slug>` (KHÔNG dùng landing.traduoc.vn).

## 0. Luật cứng — TEMPLATE-FIRST
1. **Mọi thay đổi giao diện/chuẩn UX sửa ở cấp template**, không sửa lẻ `app/<slug>/page.tsx` để override. Trang sản phẩm chỉ gồm `metadata` + `<Template config={...} />`.
2. Template thực tế đang render trang (đối chiếu trước khi sửa):
   | Mẫu | Component | Ghi chú |
   |---|---|---|
   | Mẫu 1 (editorial, bán lẻ) | `components/ExperienceLandingTemplate.tsx` | `app/van-hy-tra` |
   | Mẫu 2 (quà biếu, festive) | `components/GiftLandingTemplate.tsx` | `app/van-hy-tra-mau-2` |
   | Legacy | `components/LandingTemplate.tsx` → `templates/EditorialTemplate.tsx` | hiện KHÔNG trang nào dùng; `ApothecaryTemplate.tsx` không tồn tại |
3. Mọi template phải đi qua `prepareLandingConfig(config)` (`lib/prepareLandingConfig.ts`): gắn ảnh sale-kit, ép thông tin doanh nghiệp dùng chung, lọc nội dung vi phạm ads. Không tự gắn ảnh/thông tin riêng trong template.
4. Thông tin chung chỉ sửa tại `data/companyAssets.ts` (`SHARED_COMPANY_PROFILE`, `SHARED_BUSINESS_INFO`, `SHARED_TIMELINE`): traduoc.vn, hotline `1900 0093`, 20+ vùng VietGAP, ISO 22000:2018, lịch sử 1990–2025.
5. **Cấm lộ công cụ nội bộ ra bản khách xem**: nút/label upload ảnh, "Đổi ảnh", payload/tracking log, toast debug, placeholder "Chờ gắn link…".
6. Thiếu ảnh khớp slot → **ẩn khung** (`RealPhotoSlot`/`SectionVisualCard` trả `null`), không để ô trống.

## 1. Ảnh từ sale-kit
- Nguồn: `E:\Downloads\01_SALE-KIT_2026` (hoặc `SALEKIT_DIR`, hoặc `--src`).
- Chạy: `npm run sync:salekit` (thêm `-- --dry` để xem trước). Script quét đệ quy .webp/.jpg/.jpeg/.png, bỏ thư mục "CŨ", file " copy", ảnh quá nhỏ, infographic chữ (Mô tả/@2x), ảnh trùng; nén webp (cạnh ≤1200) vào `public/images/salekit/<nhóm>/` và ghi `data/saleKitManifest.json`.
- Slot sản phẩm: `clean, cert, spent, liquor, leaf, giftBox, gift200, tin100g, pouch500g, pouch100g, tinRed, tinBlue`; slot công ty: `factory, farm` (+ `packing, office` nếu kit có); quà tặng: `concept, tinRed`.
- Map theo ngữ cảnh ở `lib/saleKit.ts` (`PHOTO_SLOTS`, `COMPANY_SLOTS`): Hero/hộp/túi → ảnh sản phẩm; 8 bước truy xuất → farm/factory/cert; 3 bước pha → leaf/liquor; vùng trồng/xưởng → company.
- Ảnh đã copy vào `public/` và commit cùng repo (Vercel không có ổ E:). KHÔNG chạy sync trong `prebuild`.
- Dòng trà mới: đặt thư mục trà trong sale-kit đúng tên dòng (vd "VẠN LỘC TRÀ") rồi chạy sync; thêm từ khoá nhóm trong script nếu chưa có.

## 2. Chuẩn Mobile CRO (375×812) — áp ở template
- Root và thanh sticky dưới: `w-full max-w-full overflow-x-hidden`; không cuộn ngang.
- Header sticky 56–64px, 1 dòng.
- Ảnh sản phẩm xuất hiện ngay màn đầu; chỉ **một** bộ chọn quy cách ngay dưới giá (form chỉ hiển thị lại + nút "Đổi quy cách").
- Touch target ≥44px (quy cách, −/+, CTA, hotline/Zalo, FAQ, link footer); input tên/SĐT `text-base` (≥16px).
- Khối đánh giá đặt TRƯỚC form đặt hàng; chỉ hiển thị khi có đánh giá có nguồn.
- Mẫu 2: VAT thu gọn thành link "Cần xuất hóa đơn VAT?"; ảnh hero phải là hộp quà/hộp thiếc.

## 3. Chuẩn quảng cáo (`lib/adsCompliance.ts`)
- Không nhãn y tế ("Bác sĩ", "BS", chữa/điều trị/hạ đường huyết…): `verifiedReviews()` tự loại.
- Đánh giá cần `source`; điểm sao cần `ratingSource`; số liệu bán hàng cần `salesStats[].source`. Không có nguồn → ẩn, không bịa.
- VAT: chỉ viết "hỗ trợ xuất hóa đơn VAT theo yêu cầu" (cấm "VAT 0đ", "miễn thuế").
- Đổi trả: dùng `RETURN_POLICY_TITLE/TEXT` (7 ngày nếu lỗi sản phẩm/bao bì/giao sai quy cách); cấm "bất kể lý do", "48h".

## 4. Tạo trang mới
1. Slug: chữ thường, không dấu, gạch ngang (`van-loc-tra`).
2. Giá/tên: lấy từ traduoc.vn (không bịa giá):
   ```bash
   node -e "fetch('https://traduoc.vn/wp-json/wc/store/v1/products?search=' + encodeURIComponent('<tu-khoa>')).then(r=>r.json()).then(d=>console.log(JSON.stringify(d.map(p=>({name:p.name, prices:p.prices})), null, 2)))"
   ```
3. Tạo `data/<slug>Data.ts` (export `LandingPageConfig`, mẫu: `data/vanHyTraExperienceData.ts`) và `app/<slug>/page.tsx` chỉ gồm metadata + `<ExperienceLandingTemplate config=… />` (hoặc `GiftLandingTemplate`).
4. `npm run sync:salekit` nếu có ảnh mới; `npm run dev` (tự sinh `data/landingRegistry.json`).
5. Kiểm tra mobile 375×812 theo mục 2.

## 5. Xoá trang landing
- Qua trang quản lý `/` (nút "Xoá", chỉ hiện khi `getDeleteMode()` ≠ `off`) hoặc `DELETE /api/landing/<slug>` với header `x-confirm-slug: <slug>` (+ `x-admin-password` nếu đã đặt `ADMIN_PASSWORD`).
- Ràng buộc: slug khớp `^[a-z0-9]+(-[a-z0-9]+)*$`, phải có `app/<slug>/page.tsx`; chặn `api`, `chinh-sach-bao-mat`, `cam-on`, `[slug]`, `public`, `_next` và trang gốc. Bắt buộc bước xác nhận: người dùng gõ lại đúng slug.
- Local (`npm run dev`): xoá `app/<slug>/` rồi chạy lại `scripts/generate-registry.mjs`. Live: tạo commit xoá `app/<slug>/` + cập nhật `data/landingRegistry.json` qua GitHub API (cần `GITHUB_TOKEN` + `ADMIN_PASSWORD` trên Vercel; thiếu thì nút ẩn).
- Chỉ xoá trang. KHÔNG xoá `data/<tên>Data.ts` (có thể dùng chung, vd Mẫu 1 & 2 cùng dùng `vanHyTraExperienceData.ts`), `public/images/salekit/**` hay `data/saleKitManifest.json` (dùng chung theo dòng trà). Dọn file data mồ côi thủ công sau khi grep chắc chắn không còn nơi import.
- Công cụ quản trị chỉ ở trang `/`; không đưa nút/công cụ xoá vào `ExperienceLandingTemplate` / `GiftLandingTemplate`.
- Sau khi xoá: `npm run build`, rồi commit/push nếu xoá local.

## 6. Build & Deploy
1. **Bắt buộc `npm run build` pass** trước khi báo xong.
2. Chỉ `git add` file liên quan (không `.env*`, `.claude/settings.local.json`, `Media/`). Chỉ push khi người dùng yêu cầu.

## 7. Báo cáo cuối
Liệt kê: file đã chạm; ảnh đã quét/map theo từng template; kết quả `npm run build`; link `https://landing-traduoc.vercel.app/<slug>`.
