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

## Bước 0 — Đồng bộ `origin/main` trước mọi thao tác
Làm TRƯỚC khi tạo, sửa hoặc xoá landing page (web có thể đã xoá/cập nhật trang bằng commit riêng; không đồng bộ sẽ đè lại trang đã xoá).
1. `git status` ở local.
2. **Working tree sạch** → `git pull origin main` (nhận `app/<slug>/` và `data/landingRegistry.json` mới), rồi `git status` kiểm tra lại.
3. **Có sửa dở chưa commit** → DỪNG: báo người dùng, hoặc `git stash` rồi pull, sau đó `git stash pop` và xử lý xung đột. Không tự ý bỏ thay đổi.
4. **Tuyệt đối không `git push --force`** (kể cả `--force-with-lease`). Push bị từ chối → pull/rebase rồi push lại.
5. File không liên quan (`Media/`, `.claude/backup-*`, `.claude/manager-prev-version.patch`, `.claude/settings.local.json`) luôn để ngoài commit.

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

## 2b. Chuẩn thẩm mỹ lookbook (chốt 21/12/2026) — áp ở template
Mục tiêu: giống lookbook trà cao cấp (Kettl, Song Tea, Ippodo, TWG), không giống web bán lẻ. Chỉ sửa ở `ExperienceLandingTemplate.tsx` / `GiftLandingTemplate.tsx` (+ component dùng chung), không override ở `page.tsx`.
- **Mẫu 1 — bảng màu:** nền ấm `#f6f1e6`; nhấn/CTA rêu trầm `#2f5d34` (hover/chữ nhấn `#244a28`); mảng tối `#243a2a`; nền tint `#ece3cd`; nhấn vàng chè `#b08d3c` cho divider, nhãn phụ, caption. Cấm quay lại xanh cỏ `#3f8c33`/lime `#7cbd3d`. Zalo không dùng xanh dương mặc định (dùng mực `#15251a`).
- **Mẫu 2 — bảng màu:** xanh thẫm + vàng đồng + **một sắc đỏ đô duy nhất** (`#9e1f1b`) cho CTA/dấu; cấm đỏ coral `#e2564f`. Dòng phụ trên nền xanh thẫm dùng vàng nhạt `#e8d59b`.
- **Ảnh hero Mẫu 1:** không bọc thẻ trắng bo lớn; mobile ảnh full-bleed (`-mx-4`), ít overlay: không chip nổi, nút phóng to chỉ ở desktop; nhãn/meta là chú thích mảnh (11px, hoa, tracking rộng, vàng chè) dưới ảnh.
- **Nhịp:** `padding-block` section ≥72–80px mobile (96–112px desktop); quanh giá có vạch vàng mảnh và khoảng thở; thẻ truy xuất giãn (`gap-4`, `p-5`), metaTag là chữ mono vàng, không dùng chip nền.
- **Tiêu đề:** tối đa 2 dòng, luôn `[text-wrap:balance]`; mã lô không được ngắt giữa chừng (`whitespace-nowrap`); tiêu đề dài chuyển một phần sang eyebrow.
- **Ảnh ngắt chương:** `components/ChapterImage.tsx` (full-bleed, 4:5 mobile / 16:9 desktop, không chữ, chỉ caption mảnh); nguồn `config.chapters` từ `prepareLandingConfig` (ảnh sale-kit). Chèn giữa các cụm nội dung; không có ảnh thì không render.
- **Mẫu 2 — khung & hoạ tiết:** ảnh xưởng/nhân viên viền vàng 1px, không viền trắng trong, không đổ bóng nặng; họa tiết lưới chỉ ở đầu hero (mờ dần), cấm ở vùng đọc chữ dài; dấu ISO không xoay và không đè lên QR.
- Mọi chỉnh thẩm mỹ phải giữ chuẩn mục 2 (≥44px, input ≥16px, không cuộn ngang) và chụp lại ở 375×812 trước khi báo xong.

## 2c. Khoá ảnh theo SKU / quy cách (chốt 21/12/2026)

- Ảnh Hero và ảnh đầu khối Quy cách/Form PHẢI đi theo `selectedVariant` (hàm `photoFor(variant)` trong 2 template): lấy hero photo trùng `variant.photoId`, nếu không có thì ảnh SKU đầu tiên có sẵn.
- `lib/saleKit.ts` → `PHOTO_SLOTS` map chặt theo SKU: `pouch100g`→`pouch100g`; `pouch500g`→`pouch500g`; `tin100g`→`tin100g|tinRed|tinBlue`; `gift200`→`gift200`; `giftSet`→`giftBox|tinRed|tinBlue`; `brewCup`→`liquor`. `SKU_PHOTO_IDS` = tập id được coi là ảnh SKU.
- CẤM fallback chéo sang ảnh tư liệu (`leaf`, `liquor` cho SKU, `spent`, `cert`, vùng trồng, xưởng, pha trà) cho Hero/Quy cách. Ảnh tư liệu chỉ dùng ở khối chapter/câu chuyện.
- Thiếu ảnh SKU: ẩn khung (không vẽ khung rỗng), hoặc dùng URL traduoc.vn cố định của đúng SKU đó trong `heroPhotos` — không mượn ảnh SKU khác.
- Mỗi variant trong data khai `photoId` riêng (VD `hop-200g` → `gift200`). Thêm SKU mới: thêm slot trong `PHOTO_SLOTS` + `SKU_PHOTO_IDS` + `photoId` ở data.
- Kiểm tra: bấm lần lượt từng quy cách, ảnh hero đổi đúng file `/images/salekit/<slug>/<slot>.webp`.

## 2d. Logo thương hiệu (chốt 21/12/2026)

- File ở `public/images/brand/`: `logo-traduoc-color.png`, `logo-traduoc-white.png`, `logo-traduoc-mark-color.png`, `logo-traduoc-mark-white.png`. Nguồn traduoc.vn chỉ có PNG (không có SVG). Tạo lại bằng `node scripts/make-brand-logos.mjs <full.png> <mark.png>` (sharp). KHÔNG hotlink logo từ traduoc.vn.
- Khai báo ở `data/companyAssets.ts` (`SHARED_BRAND_LOGO`, nằm trong `SHARED_COMPANY_PROFILE.logo`). Render bằng `components/BrandLogo.tsx` (`variant: 'color'|'white'`, `mark?`).
- `LandingPageConfig.logoVariant?: 'color' | 'white'` chỉ đổi logo ở header. Mặc định Mẫu 1: header sáng → `color`, vùng tối (footer) → `white`. Mặc định Mẫu 2: header/hero xanh đậm → `white`, vùng sáng → `color`.
- Không dùng vòng tròn chữ "TD" thay logo.

## 2e. Desktop (1280×720 / 1440×900) — không "mobile phóng to"

- Hero: 2 cột (nội dung + giá + quy cách + CTA | ảnh sản phẩm + dải thumbnail). Mẫu 2: tiêu đề giữa, dưới là ảnh | bảng quy cách 2 cột.
- Form đặt đơn: thẻ rộng tối đa ~720px, căn giữa, có thumbnail quy cách đã chọn; không kéo giãn full-width.
- Luôn kiểm tra `scrollWidth === clientWidth` ở 375, 1280 và 1440.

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

## 5. Xoá trang landing & giữ tài nguyên dùng chung
- Chạy Bước 0 trước.
- Cách xoá: trang quản lý `/` (nút "Xoá") hoặc `DELETE /api/landing/<slug>` với header `x-confirm-slug: <slug>` (+ `x-admin-password` nếu đã đặt `ADMIN_PASSWORD`). Nút luôn hiện; bị khoá khi `getDeleteMode()` = `off`.
- Ràng buộc: slug khớp `^[a-z0-9]+(-[a-z0-9]+)*$` và có `app/<slug>/page.tsx`; chặn `api`, `chinh-sach-bao-mat`, `cam-on`, `[slug]`, `public`, `_next` và trang gốc; bắt buộc xác nhận bằng cách gõ lại đúng slug.
- **Xoá trên live** (GitHub API, cần `GITHUB_TOKEN` + `ADMIN_PASSWORD` trong Vercel): tạo 1 commit trên `main` chỉ gỡ `app/<slug>/` và entry trong `data/landingRegistry.json`. **Giữ nguyên** `data/*Data.ts` (có thể dùng chung, vd Mẫu 1 & 2 cùng dùng `vanHyTraExperienceData.ts`) và `public/images/salekit/**` + `data/saleKitManifest.json` (dùng chung theo dòng trà).
- **Sau khi xoá trên web, BẮT BUỘC `git pull origin main` ở local** trước khi làm tiếp hoặc push mới (nếu không, push sau sẽ khôi phục trang đã xoá).
- **Xoá local** (`npm run dev`): xoá `app/<slug>/` rồi chạy lại `scripts/generate-registry.mjs`; sau đó build, commit, push.
- Dọn file data mồ côi thủ công, chỉ khi `grep` chắc chắn không còn nơi nào import.
- Công cụ quản trị chỉ nằm ở trang `/`; không đưa nút/công cụ xoá hay upload vào `ExperienceLandingTemplate` / `GiftLandingTemplate`.

## 6. Build & Deploy
1. **Bắt buộc cả hai pass** trước khi commit/push: `npx tsc --noEmit` và `npm run build`.
2. Chỉ `git add` đúng file liên quan; không `.env*`, `Media/`, `.claude/backup-*`, `.claude/manager-prev-version.patch`, `.claude/settings.local.json`.
3. Chỉ push khi người dùng yêu cầu: `git push origin main` (không `--force`).

## 7. Báo cáo cuối
Liệt kê: file đã chạm; ảnh đã quét/map theo từng template; kết quả `tsc --noEmit` và `npm run build`; hash commit + trạng thái push; link `https://landing-traduoc.vercel.app/<slug>`.
