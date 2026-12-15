import fs from 'fs';
import path from 'path';

export interface LandingPageSummary {
  slug: string;
  title: string;
  template: 'editorial' | 'festive';
  updatedAt: string;
  filePath: string;
}

const EXCLUDED_DIRS = new Set(['api', '[slug]', 'chinh-sach-bao-mat']);

export function getLandingPages(): LandingPageSummary[] {
  const appDir = path.join(process.cwd(), 'app');
  if (!fs.existsSync(appDir)) return [];

  const entries = fs.readdirSync(appDir, { withFileTypes: true });
  const pages: LandingPageSummary[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    if (EXCLUDED_DIRS.has(entry.name) || entry.name.startsWith('_') || entry.name.startsWith('(')) {
      continue;
    }

    const pageFile = path.join(appDir, entry.name, 'page.tsx');
    if (!fs.existsSync(pageFile)) continue;

    const content = fs.readFileSync(pageFile, 'utf-8');
    const stat = fs.statSync(pageFile);

    // Extract title from metadata.title or productName
    const titleMatch =
      content.match(/title:\s*['"`]([^'"`]+)['"`]/) ||
      content.match(/productName:\s*['"`]([^'"`]+)['"`]/);
    const rawTitle = titleMatch ? titleMatch[1] : entry.name;
    const cleanTitle = rawTitle.replace(/\s*\|\s*Trà Dược Việt Nam$/i, '').trim();

    // Detect template
    const isFestive =
      /template\s*=\s*['"`]festive['"`]/.test(content) ||
      /template:\s*['"`]festive['"`]/.test(content);

    pages.push({
      slug: entry.name,
      title: cleanTitle,
      template: isFestive ? 'festive' : 'editorial',
      updatedAt: stat.mtime.toISOString(),
      filePath: `app/${entry.name}/page.tsx`,
    });
  }

  return pages.sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
}
