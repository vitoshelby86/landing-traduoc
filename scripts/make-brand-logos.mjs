// Tạo logo thương hiệu từ bản PNG chính thức của traduoc.vn (đã tải về --src), lưu local để không hotlink.
// Dùng: node scripts/make-brand-logos.mjs <logotraduoc-1.png> <logo-tdvn.png>
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const [full, mark] = process.argv.slice(2);
if (!full || !mark) {
  console.error('Cần 2 file: logo đầy đủ (có chữ) và logo biểu tượng.');
  process.exit(1);
}
const out = path.join(process.cwd(), 'public', 'images', 'brand');
fs.mkdirSync(out, { recursive: true });

const make = async (src, name, width) => {
  const base = sharp(src).ensureAlpha().trim().resize({ width, withoutEnlargement: true });
  await base.clone().png({ compressionLevel: 9 }).toFile(path.join(out, `${name}-color.png`));
  // Bản trắng: giữ nguyên kênh alpha, ép RGB = 255.
  await base.clone().linear([0, 0, 0, 1], [255, 255, 255, 0]).png({ compressionLevel: 9 }).toFile(path.join(out, `${name}-white.png`));
};
await make(full, 'logo-traduoc', 480);
await make(mark, 'logo-traduoc-mark', 192);
console.log('[brand] xong →', out);
