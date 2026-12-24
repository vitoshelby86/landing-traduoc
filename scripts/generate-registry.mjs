// Quét app/*/page.tsx và sinh data/landingRegistry.json (chạy tự động ở predev/prebuild).
// Chạy lúc build nên không phụ thuộc việc Vercel có mang thư mục app/ vào runtime hay không.
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const root = process.cwd();
const appDir = path.join(root, 'app');
const EXCLUDED = new Set(['api', '[slug]', 'chinh-sach-bao-mat']);

const git = (cmd) => {
  try {
    return execSync(cmd, { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return '';
  }
};

const readImportedData = (content) => {
  const out = [];
  for (const m of content.matchAll(/from\s+['"]@\/data\/(\w+)['"]/g)) {
    if (m[1] === 'companyAssets') continue;
    const f = path.join(root, 'data', `${m[1]}.ts`);
    if (fs.existsSync(f)) out.push(fs.readFileSync(f, 'utf-8'));
  }
  return out.join('\n');
};

const resolveTemplateString = (raw, source) => {
  let s = raw.slice(1, -1);
  s = s.replace(/\$\{(\w+)\}/g, (_, name) => {
    const c = source.match(new RegExp(`const\\s+${name}\\s*=\\s*['"\`]([^'"\`]*)['"\`]`));
    return c ? c[1] : '';
  });
  return s;
};

const pages = [];
for (const entry of fs.readdirSync(appDir, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  if (EXCLUDED.has(entry.name) || entry.name.startsWith('_') || entry.name.startsWith('(')) continue;
  const rel = `app/${entry.name}/page.tsx`;
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) continue;

  const content = fs.readFileSync(file, 'utf-8');
  const all = `${content}\n${readImportedData(content)}`;

  const titleMatch =
    content.match(/title:\s*(?:'([^']+)'|"([^"]+)"|`([^`]+)`)/) ||
    all.match(/productName:\s*(?:'([^']+)'|"([^"]+)"|`([^`]+)`)/);
  const rawTitle = titleMatch ? titleMatch[1] || titleMatch[2] || titleMatch[3] : entry.name;
  const title = rawTitle.replace(/\s*[|—–-]\s*Trà Dược Việt Nam$/i, '').trim();

  const template = 'editorial';

  const prices = [...all.matchAll(/\bprice:\s*(\d+)/g)].map((m) => Number(m[1])).filter(Boolean);
  const variantCount = [...all.matchAll(/\bid:\s*['"`][\w-]+['"`]\s*,\s*\n\s*label:/g)].length || prices.length;

  const hero = all.match(/heroMedia:\s*\{[^}]*?src:\s*('[^']*'|"[^"]*"|`[^`]*`)/s);
  const heroImage = hero ? resolveTemplateString(hero[1], all) : '';

  const reviewsEmpty = /reviews:\s*\[\s*\]/.test(all);
  const hasReviews = /reviews:/.test(all) && !reviewsEmpty;
  const hasTicket = /traceabilityTicket/.test(all);

  const stat = fs.statSync(file);
  const createdAt = git(`git log --diff-filter=A --follow --format=%aI -- "${rel}"`).split('\n').pop() || stat.birthtime.toISOString();
  const updatedAt = git(`git log -1 --format=%aI -- "${rel}"`) || stat.mtime.toISOString();

  pages.push({
    slug: entry.name,
    title,
    template,
    filePath: rel,
    heroImage,
    minPrice: prices.length ? Math.min(...prices) : null,
    variantCount,
    warnings: [
      ...(hasReviews ? [] : ['Chưa có đánh giá khách hàng']),
      ...(heroImage ? [] : ['Chưa có ảnh hero']),
      ...(hasTicket ? [] : ['Chưa có phiếu lô truy xuất']),
    ],
    createdAt,
    updatedAt,
  });
}

pages.sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));

// Trang dựng từ section (có mảng `sections`) nằm trong chính file registry, không có app/<slug>/page.tsx.
// Giữ nguyên chúng để prebuild không ghi đè về []. Trang quét từ app/ luôn thắng khi trùng slug.
const registryFile = path.join(root, 'data', 'landingRegistry.json');
const kept = [];
try {
  const prev = JSON.parse(fs.readFileSync(registryFile, 'utf-8'));
  const scanned = new Set(pages.map((p) => p.slug));
  for (const e of prev.pages ?? []) {
    if (Array.isArray(e?.sections) && e.slug && !scanned.has(e.slug)) kept.push(e);
  }
} catch {
  /* chưa có registry: không có gì để giữ */
}
pages.push(...kept);
fs.mkdirSync(path.join(root, 'data'), { recursive: true });
fs.writeFileSync(
  path.join(root, 'data', 'landingRegistry.json'),
  JSON.stringify({ generatedAt: new Date().toISOString(), pages }, null, 2) + '\n',
);
console.log(`[registry] ${pages.length} landing page (${kept.length} dựng từ section): ${pages.map((p) => p.slug).join(', ')}`);
