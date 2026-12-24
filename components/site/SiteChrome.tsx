import { BRAND, RETURN_POLICY, VAT_CAPTION, logoFor } from '@/components/sections/brand-data';

// Khung header, menu neo và footer dùng chung cho trang [slug].
// Loại trang suy ra từ mã section: có SL-01/SL-13 là bán lẻ, có GF-* là quà biếu, còn lại là giới thiệu công ty.

/** Id neo cho từng mã section; wrapper của mỗi section trong [slug] dùng đúng id này. */
const ANCHORS: Record<string, { id: string; label: string }> = {
  'SL-01': { id: 'san-pham', label: 'Sản phẩm' },
  'SL-04': { id: 'cach-pha', label: 'Cách pha' },
  'SL-07': { id: 'quy-cach', label: 'Quy cách' },
  'SL-13': { id: 'dat-hang', label: 'Đặt hàng' },
  'TR-01': { id: 'truy-xuat', label: 'Truy xuất' },
  'GF-01': { id: 'qua-bieu', label: 'Quà biếu' },
  'GF-03': { id: 'bao-gia', label: 'Báo giá' },
  'LD-01': { id: 'tu-van', label: 'Tư vấn' },
  'BR-04': { id: 'lich-su', label: 'Lịch sử' },
  'BR-06': { id: 'vung-nguyen-lieu', label: 'Vùng nguyên liệu' },
};

const CTA_LABEL: Record<string, string> = { 'SL-13': 'Đặt hàng', 'GF-03': 'Nhận báo giá', 'LD-01': 'Nhận tư vấn' };

const prefixOf = (code: string) => code.split('-').slice(0, 2).join('-');

export function anchorFor(code: string): string | undefined {
  return ANCHORS[prefixOf(code)]?.id;
}

export type SiteKind = 'retail' | 'gift' | 'company';

export function siteChrome(codes: string[]) {
  const prefixes = codes.map(prefixOf);
  const kind: SiteKind = prefixes.some((p) => p === 'SL-01' || p === 'SL-13')
    ? 'retail'
    : prefixes.some((p) => p.startsWith('GF-'))
      ? 'gift'
      : 'company';
  const ctaOrder = kind === 'retail' ? ['SL-13'] : kind === 'gift' ? ['GF-03', 'LD-01'] : ['LD-01'];
  const ctaCode = ctaOrder.find((c) => prefixes.includes(c));
  const ctaAnchor = ctaCode ? ANCHORS[ctaCode] : undefined;
  const cta = ctaCode && ctaAnchor ? { href: `#${ctaAnchor.id}`, label: CTA_LABEL[ctaCode] ?? 'Liên hệ' } : undefined;

  const nav: { href: string; label: string }[] = [];
  for (const p of prefixes) {
    const a = ANCHORS[p];
    if (!a || p === ctaCode || nav.some((n) => n.href === `#${a.id}`)) continue;
    nav.push({ href: `#${a.id}`, label: a.label });
  }
  return { kind, cta, nav: nav.slice(0, 4) };
}

type Chrome = ReturnType<typeof siteChrome>;

export function SiteHeader({ chrome, product }: { chrome: Chrome; product?: { name: string; image?: string } }) {
  return (
    <header className="bg-[#16241B] text-white">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <a href="#" className="inline-flex min-h-[44px] shrink-0 items-center" aria-label={BRAND.name}>
          <img src={logoFor('white')} alt={BRAND.name} className="h-9 w-auto" />
        </a>
        {chrome.kind === 'retail' && product?.image && (
          <div className="flex min-w-0 items-center gap-2">
            <img src={product.image} alt={product.name} width={40} height={40} className="h-10 w-10 shrink-0 rounded-md bg-white object-contain" />
            <span className="hidden max-w-[220px] truncate text-sm font-semibold lg:block">{product.name}</span>
          </div>
        )}
        <nav aria-label="Mục lục trang" className="hidden min-w-0 flex-1 items-center gap-6 md:flex">
          {chrome.nav.map((n) => (
            <a key={n.href} href={n.href} className="inline-flex min-h-[44px] items-center text-sm font-semibold text-white/90 hover:text-white">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
          <a href={BRAND.hotlineTel} aria-label={`Gọi Hotline ${BRAND.hotline}`} className="inline-flex min-h-[44px] items-center px-2 text-sm font-semibold text-white/90">
            <span className="sm:hidden">☎</span>
            <span className="hidden sm:inline">Hotline {BRAND.hotline}</span>
          </a>
          {chrome.cta && (
            <a href={chrome.cta.href} className="inline-flex min-h-[44px] items-center rounded-full bg-[#3F7D48] px-4 text-sm font-bold text-white">
              {chrome.cta.label}
            </a>
          )}
        </div>
      </div>
      {chrome.nav.length > 0 && (
        <nav aria-label="Mục lục trang (di động)" className="flex gap-5 overflow-x-auto px-4 pb-2 md:hidden">
          {chrome.nav.map((n) => (
            <a key={n.href} href={n.href} className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap text-sm font-semibold text-white/90">
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-[#16241B] text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <img src={logoFor('white')} alt={BRAND.name} className="h-9 w-auto" />
          <p className="mt-3 text-sm font-semibold text-white/90">{BRAND.companyName}</p>
        </div>
        <div className="grid content-start gap-1 text-sm">
          <p className="mb-1 font-bold">Liên hệ</p>
          <a href={BRAND.hotlineTel} className="inline-flex min-h-[44px] items-center text-white/90">
            Hotline {BRAND.hotline}
          </a>
          <a href={BRAND.zaloUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-white/90">
            Zalo Trà Dược Việt Nam
          </a>
          <a href={BRAND.websiteUrl} className="inline-flex min-h-[44px] items-center text-white/90">
            {BRAND.website}
          </a>
        </div>
        <div className="grid content-start gap-2 text-sm">
          <p className="font-bold">{RETURN_POLICY.title}</p>
          <p className="leading-relaxed text-white/80">{RETURN_POLICY.text}</p>
          <p className="leading-relaxed text-white/80">{VAT_CAPTION}</p>
          <a href="/chinh-sach-bao-mat" className="inline-flex min-h-[44px] items-center underline text-white/90">
            Chính sách bảo mật
          </a>
        </div>
      </div>
    </footer>
  );
}
