// Quét đệ quy kho ảnh sale-kit, chọn ảnh theo ngữ cảnh (slot), nén webp vào public/images/salekit
// và sinh data/saleKitManifest.json để 2 template tự map ảnh.
//
// Dùng:  node scripts/sync-salekit.mjs [--src "E:\Downloads\01_SALE-KIT_2026"] [--dry]
// (hoặc đặt biến môi trường SALEKIT_DIR). Chạy lại bất cứ lúc nào có ảnh mới; thư mục
// public/images/salekit được tạo lại hoàn toàn nên không để lại file mồ côi.
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { spawnSync } from 'child_process';

const args = process.argv.slice(2);
const argVal = (k) => {
  const i = args.indexOf(k);
  return i >= 0 ? args[i + 1] : undefined;
};
const DRY = args.includes('--dry');
const SRC = argVal('--src') || process.env.SALEKIT_DIR || 'E:\\Downloads\\01_SALE-KIT_2026';
const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'public', 'images', 'salekit');
const MANIFEST = path.join(ROOT, 'data', 'saleKitManifest.json');

const MAX_EDGE = 1200;
const QUALITY = 74;
const MAX_PER_SLOT = 3;
const EXT = new Set(['.webp', '.jpg', '.jpeg', '.png']);

const norm = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
const slugify = (s) => norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// ---------- 1. Quét đệ quy ----------
if (!fs.existsSync(SRC)) {
  console.error(`[salekit] Không thấy thư mục nguồn: ${SRC}`);
  process.exit(1);
}
const all = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full);
    else if (EXT.has(path.extname(e.name).toLowerCase())) all.push(full);
  }
})(SRC);

// ---------- 2. Lọc rác / trùng ----------
const seenHash = new Set();
const skipped = { folderCu: 0, copy: 0, thumb: 0, tiny: 0, text: 0, dup: 0 };
const files = [];
for (const f of all.sort()) {
  const rel = path.relative(SRC, f);
  const segs = rel.split(path.sep);
  const base = norm(path.basename(f));
  const size = fs.statSync(f).size;
  if (segs.some((s) => /(^|\s)(cu|old|backup|thumbs?)$/.test(norm(s).trim()))) { skipped.folderCu++; continue; }
  if (/ copy( \d+)?\.[a-z]+$/.test(base)) { skipped.copy++; continue; }
  if (/-\d{2,4}x\d{2,4}\./.test(base) || /thumb/.test(base)) { skipped.thumb++; continue; }
  if (size < 15 * 1024) { skipped.tiny++; continue; }
  if (/mo ta|@2x|banner|infographic/.test(base)) { skipped.text++; continue; }
  const fd = fs.openSync(f, 'r');
  const buf = Buffer.alloc(Math.min(65536, size));
  fs.readSync(fd, buf, 0, buf.length, 0);
  fs.closeSync(fd);
  const h = crypto.createHash('sha1').update(buf).update(String(size)).digest('hex');
  if (seenHash.has(h)) { skipped.dup++; continue; }
  seenHash.add(h);
  files.push({ full: f, rel, segs, base, size, ext: path.extname(f).toLowerCase() });
}

// ---------- 3. Phân loại theo ngữ cảnh ----------
const word = (n, w) => new RegExp(`(^|[^a-z])${w}([^a-z]|$)`).test(n);
function classifyProduct(f) {
  const n = f.base.replace(/\.[a-z]+$/, '');
  const folder = norm(f.segs.slice(0, -1).join('/'));
  const redFolder = folder.includes('do tron');
  const blueFolder = folder.includes('thiec xanh');
  if (/clean/.test(n)) return 'clean';
  if (/kiem nghiem|chung nhan|(^|[^a-z])iso([^a-z]|$)/.test(n)) return 'cert';
  if (word(n, 'ba')) return 'spent';
  if (word(n, 'nuoc')) return 'liquor';
  if (word(n, 'canh')) return 'leaf';
  if (/bieu|qua tang|(^|[^a-z])set([^a-z]|$)/.test(n)) return 'giftBox';
  if (/mica|200\s?gr?/.test(n)) return 'gift200';
  if (/thiec/.test(n) && /100/.test(n)) return 'tin100g';
  if (/500/.test(n)) return 'pouch500g';
  if (/100/.test(n) && !/thiec/.test(n)) return 'pouch100g';
  if (redFolder) return 'tinRed';
  if (blueFolder) return 'tinBlue';
  return null;
}

const products = {};
const company = {};
const gift = {};
const add = (pool, slot, f) => {
  (pool[slot] ||= []).push(f);
};

for (const f of files) {
  const top = f.segs[0];
  const topN = norm(top);
  if (topN.includes('uy-tin') || topN.includes('uy tin')) {
    const sub = norm(f.segs[1] || '');
    if (sub.includes('xuong')) add(company, 'factory', f);
    else if (sub.includes('vung')) add(company, 'farm', f);
    else if (sub.includes('dong goi')) add(company, 'packing', f);
    else if (sub.includes('van chuyen') || sub.includes('doi ngu')) add(company, 'office', f);
    continue;
  }
  const p = f.segs.findIndex((s) => /tra-xanh|tra xanh/.test(norm(s)));
  if (p >= 0 && f.segs[p + 1] && f.segs.length > p + 2) {
    const slug = slugify(f.segs[p + 1].replace(/^\d+[._\s-]*/, '').replace(/[_\s-]*2026$/i, ''));
    const slot = classifyProduct(f);
    if (slot) add((products[slug] ||= {}), slot, f);
    continue;
  }
  if (norm(f.segs.join('/')).includes('qua tang tra/concept')) add(gift, 'concept', f);
  else if (norm(f.segs.join('/')).includes('hop thiec dung tra')) add(gift, 'tinRed', f);
}

// Ưu tiên: ảnh nằm nông hơn, jpg/webp trước png, tên ngắn trước
const rank = (f) => f.segs.length * 10 + (f.ext === '.png' ? 5 : 0);
const pickTop = (arr, n = MAX_PER_SLOT) => [...arr].sort((a, b) => rank(a) - rank(b) || a.base.localeCompare(b.base)).slice(0, n);
const newestFirstCompany = (arr, n) =>
  [...arr]
    // ảnh chụp mới (XuongSX_..., 2026xxxx_DOI TRA_...) trước, ảnh DSC gốc nặng sau
    .sort((a, b) => (/^(xuongsx|2026)/.test(b.base) ? 1 : 0) - (/^(xuongsx|2026)/.test(a.base) ? 1 : 0) || a.base.localeCompare(b.base, 'en', { numeric: true }))
    .slice(0, n);

// ---------- 4. Chuyển webp ----------
const PY = `
import sys
from PIL import Image
src,dst,edge,q=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4])
im=Image.open(src)
im.load()
if im.mode in ('P','LA'): im=im.convert('RGBA')
im.thumbnail((edge,edge))
im.save(dst,'WEBP',quality=q,method=6)
`;
let sharpMod;
try { sharpMod = (await import('sharp')).default; if (typeof sharpMod !== 'function') sharpMod = null; } catch { sharpMod = null; }
async function toWebp(src, dst) {
  if (sharpMod) {
    try {
      await sharpMod(src, { failOn: 'none' }).rotate().resize({ width: MAX_EDGE, height: MAX_EDGE, fit: 'inside', withoutEnlargement: true }).webp({ quality: QUALITY }).toFile(dst);
      return 'sharp';
    } catch { /* thử cách khác */ }
  }
  const r = spawnSync(process.platform === 'win32' ? 'python' : 'python3', ['-c', PY, src, dst, String(MAX_EDGE), String(QUALITY)], { encoding: 'utf8' });
  if (r.status === 0) return 'pillow';
  throw new Error(`Không chuyển được ${src}: cần "sharp" (npm i -D sharp) hoặc Python + Pillow. ${r.stderr || ''}`);
}

const manifest = { generatedAt: new Date().toISOString(), source: 'SALE-KIT_2026', products: {}, company: {}, gift: {} };
const plan = [];
const publish = (poolName, key, slot, f, idx) => {
  const dir = poolName === 'products' ? slugify(key) : poolName;
  const name = `${slot}${idx ? `-${idx + 1}` : ''}.webp`;
  const rel = `/images/salekit/${dir}/${name}`;
  plan.push({ src: f.full, dst: path.join(OUT_DIR, dir, name), rel, from: f.rel });
  return rel;
};
for (const [slug, pool] of Object.entries(products)) {
  manifest.products[slug] = {};
  for (const [slot, arr] of Object.entries(pool)) {
    manifest.products[slug][slot] = pickTop(arr).map((f, i) => publish('products', slug, slot, f, i));
  }
}
for (const [slot, arr] of Object.entries(company)) {
  manifest.company[slot] = newestFirstCompany(arr, 6).map((f, i) => publish('company', '', slot, f, i));
}
for (const [slot, arr] of Object.entries(gift)) {
  manifest.gift[slot] = pickTop(arr.filter((f) => f.ext !== '.png' || slot === 'tinRed'), 4).map((f, i) => publish('gift', '', slot, f, i));
}

console.log(`[salekit] nguồn: ${SRC}`);
console.log(`[salekit] quét ${all.length} ảnh → giữ ${files.length}; bỏ:`, JSON.stringify(skipped));
for (const p of plan) console.log(`  ${p.rel.padEnd(52)} ← ${p.from}`);
console.log(`[salekit] ${plan.length} ảnh sẽ dùng`);
if (DRY) process.exit(0);

fs.rmSync(OUT_DIR, { recursive: true, force: true });
let engine = '';
for (const p of plan) {
  fs.mkdirSync(path.dirname(p.dst), { recursive: true });
  engine = await toWebp(p.src, p.dst);
}
fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
const bytes = plan.reduce((s, p) => s + fs.statSync(p.dst).size, 0);
console.log(`[salekit] xong (${engine}): ${plan.length} file, ${(bytes / 1048576).toFixed(1)} MB → public/images/salekit + data/saleKitManifest.json`);
