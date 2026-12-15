import fs from 'fs';
import path from 'path';

export interface LandingPageItem {
  slug: string;
  title: string;
  filePath: string;
}

const EXCLUDED_DIRS = new Set(['api', '[slug]', 'chinh-sach-bao-mat']);

export function getLandingPages(): LandingPageItem[] {
  const appDir = path.join(process.cwd(), 'app');
  if (!fs.existsSync(appDir)) {
    return [{ slug: 'van-hy-tra', title: 'Vạn Hỷ Trà — Trà Xanh Thái Nguyên', filePath: 'app/van-hy-tra/page.tsx' }];
  }

  const entries = fs.readdirSync(appDir, { withFileTypes: true });
  const list: LandingPageItem[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    if (EXCLUDED_DIRS.has(entry.name) || entry.name.startsWith('_') || entry.name.startsWith('(')) {
      continue;
    }

    const pageFile = path.join(appDir, entry.name, 'page.tsx');
    if (!fs.existsSync(pageFile)) continue;

    const content = fs.readFileSync(pageFile, 'utf-8');
    const titleMatch = content.match(/title:\s*['"`]([^'"`]+)['"`]/);
    const rawTitle = titleMatch ? titleMatch[1] : entry.name;
    const cleanTitle = rawTitle.replace(/\s*\|\s*Trà Dược Việt Nam$/i, '').trim();

    list.push({
      slug: entry.name,
      title: cleanTitle,
      filePath: `app/${entry.name}/page.tsx`,
    });
  }

  return list;
}
