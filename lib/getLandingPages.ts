import fs from 'fs';
import path from 'path';
import registry from '@/data/landingRegistry.json';

export interface LandingPageItem {
  slug: string;
  title: string;
  filePath: string;
}

const EXCLUDED_DIRS = new Set(['api', '[slug]', 'chinh-sach-bao-mat']);

// Quét trực tiếp app/*/page.tsx — chỉ dùng ở máy local (dev) vì Vercel không mang app/ vào runtime.
function scanAppDir(): LandingPageItem[] {
  const appDir = path.join(process.cwd(), 'app');
  if (!fs.existsSync(appDir)) return [];

  const list: LandingPageItem[] = [];
  for (const entry of fs.readdirSync(appDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (EXCLUDED_DIRS.has(entry.name) || entry.name.startsWith('_') || entry.name.startsWith('(')) continue;

    const pageFile = path.join(appDir, entry.name, 'page.tsx');
    if (!fs.existsSync(pageFile)) continue;

    const content = fs.readFileSync(pageFile, 'utf-8');
    const titleMatch = content.match(/title:\s*['"`]([^'"`]+)['"`]/);
    const rawTitle = titleMatch ? titleMatch[1] : entry.name;
    list.push({
      slug: entry.name,
      title: rawTitle.replace(/\s*\|\s*Trà Dược Việt Nam$/i, '').trim(),
      filePath: `app/${entry.name}/page.tsx`,
    });
  }
  return list;
}

// Danh sách lấy từ data/landingRegistry.json (sinh lúc build bởi scripts/generate-registry.mjs),
// được bundle cùng code nên chạy được cả trên Vercel.
export function getLandingPages(): LandingPageItem[] {
  if (process.env.NODE_ENV !== 'production') {
    const scanned = scanAppDir();
    if (scanned.length > 0) return scanned;
  }
  return (registry.pages as LandingPageItem[]).map(({ slug, title, filePath }) => ({ slug, title, filePath }));
}
