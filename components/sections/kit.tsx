import Image from 'next/image';
import type { ReactNode } from 'react';
import { BRAND, BRAND_LOGOS, adsSafeText, isMedicalClaim } from './brand-data';
import type { BackgroundRole, LogoVariant, SectionCode } from './types';

/**
 * Bộ dựng chung cho mọi section. Luật ghép cơ bản nằm ở đây:
 *  - overflow-x-hidden ở mọi section (375×812 không cuộn ngang);
 *  - nút/liên kết bấm được cao >= 44px; input dùng text-base (16px) ở OrderForm;
 *  - khung chứa max-w-6xl căn giữa cho desktop 1280/1440.
 */
const BG: Record<BackgroundRole, { cls: string; dark: boolean }> = {
  N1: { cls: 'bg-td-bg text-td-text', dark: false },
  N2: { cls: 'bg-td-bg2 text-td-text', dark: false },
  N3: { cls: 'bg-td-deep text-white', dark: true },
  N4: { cls: 'bg-[#f5eed8] text-td-text', dark: false },
  'khong-nen': { cls: 'text-td-text', dark: false },
};

export const isDark = (bg: BackgroundRole) => BG[bg].dark;

export function SectionShell({
  code,
  background,
  id,
  children,
}: {
  code: SectionCode;
  background: BackgroundRole;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} data-section={code} data-bg={background} className={`w-full overflow-x-hidden ${BG[background].cls}`}>
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:px-8 lg:py-20">{children}</div>
    </section>
  );
}

export function SectionLogo({
  background,
  logoVariant,
  mark = false,
}: {
  background: BackgroundRole;
  logoVariant?: LogoVariant;
  mark?: boolean;
}) {
  const variant: LogoVariant = logoVariant ?? (isDark(background) ? 'white' : 'color');
  const src = mark
    ? variant === 'white'
      ? BRAND_LOGOS.markWhite
      : BRAND_LOGOS.markColor
    : variant === 'white'
      ? BRAND_LOGOS.white
      : BRAND_LOGOS.color;
  return mark ? (
    <Image src={src} alt={BRAND.name} width={192} height={194} className="h-11 w-auto" />
  ) : (
    <Image src={src} alt={BRAND.name} width={480} height={328} className="h-14 w-auto" />
  );
}

const BTN =
  'inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-base font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';

/** Class cho nút/liên kết (>= 44px) để component client dùng lại cùng kiểu. */
export function btnClass(kind: 'primary' | 'ghost', dark = false): string {
  const tone =
    kind === 'primary'
      ? dark
        ? 'bg-td-lime text-td-deep2 hover:bg-td-sprout focus-visible:outline-white'
        : 'bg-td-leaf text-white hover:bg-td-leaf-d focus-visible:outline-td-leaf-d'
      : dark
        ? 'border border-white/50 text-white hover:bg-white/10 focus-visible:outline-white'
        : 'border border-td-text/30 text-td-text hover:bg-td-text/5 focus-visible:outline-td-leaf-d';
  return `${BTN} ${tone}`;
}

export function PrimaryLink({
  href,
  dark = false,
  external = false,
  children,
}: {
  href: string;
  dark?: boolean;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <a href={href} className={btnClass('primary', dark)} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  );
}

export function GhostLink({
  href,
  dark = false,
  external = false,
  children,
}: {
  href: string;
  dark?: boolean;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <a href={href} className={btnClass('ghost', dark)} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  );
}

/** Hotline + Zalo, lấy từ brand-data (một nguồn duy nhất). */
export function ContactButtons({ dark = false, zaloFirst = false }: { dark?: boolean; zaloFirst?: boolean }) {
  const hotline = (
    <PrimaryLink key="hotline" href={BRAND.hotlineTel} dark={dark}>
      Gọi Hotline {BRAND.hotline}
    </PrimaryLink>
  );
  const zalo = (
    <GhostLink key="zalo" href={BRAND.zaloUrl} dark={dark} external>
      Zalo Trà Dược Việt Nam
    </GhostLink>
  );
  return <div className="flex flex-col gap-3 sm:flex-row">{zaloFirst ? [zalo, hotline] : [hotline, zalo]}</div>;
}

/** Khung ảnh. Không có `src` thì KHÔNG render gì (ẩn khung, không để ô trống). */
export function PhotoFrame({
  src,
  alt,
  ratio = 'aspect-[4/5]',
  sizes = '(min-width: 1024px) 560px, 100vw',
  priority = false,
  fit = 'cover',
  rounded = 'rounded-2xl',
  shadow = true,
}: {
  src?: string;
  alt: string;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  fit?: 'cover' | 'contain';
  /** Chỉ đổi giao diện: bo góc và đổ bóng của khung ảnh (mặc định như cũ). */
  rounded?: string;
  shadow?: boolean;
}) {
  if (!src) return null;
  return (
    <div className={`photo-frame relative w-full overflow-hidden ${rounded} ${fit === 'contain' ? '' : 'photo-tone'} ${shadow ? 'shadow-editorial' : ''} ${ratio}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={fit === 'contain' ? 'object-contain' : 'object-cover'} />
    </div>
  );
}

/** Chuẩn hoá câu chữ quảng cáo; bỏ hẳn câu mang cam kết y khoa/sức khoẻ. */
export function cleanText(input?: string): string | undefined {
  if (!input?.trim()) return undefined;
  if (isMedicalClaim(input)) return undefined;
  return adsSafeText(input);
}

export function cleanList(items?: string[]): string[] {
  return (items ?? []).map((t) => cleanText(t)).filter((t): t is string => Boolean(t));
}

/** Mã neo form có thật trên trang; không có thì không hiện nút trỏ vào neo chết. */
export function formAnchor(sections?: string[]): string | undefined {
  if (sections?.some((c) => c.startsWith('SL-13'))) return '#order-form';
  if (sections?.some((c) => c.startsWith('LD-01'))) return '#lead-form';
  return undefined;
}

export function H2({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <h2 className={`font-serif text-3xl font-semibold leading-tight md:text-4xl ${dark ? 'text-white' : 'text-td-text'}`}>
      {children}
    </h2>
  );
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`text-xs font-bold uppercase tracking-[0.18em] ${dark ? 'text-td-lime' : 'text-td-leaf-d'}`}>{children}</p>
  );
}

/** Điểm nhấn lá trà (SL-04-B). */
export function LeafIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M20 3c-7.5.3-13 3.3-14.6 9.2-.5 1.8-.4 3.6.1 5.1L3 19.7l1.4 1.4 2.4-2.4c1.5.5 3.3.6 5.1.1C17.8 17.2 20.7 11.7 21 4.2V3h-1zM8.2 16.4c.4-3.1 2.4-6 5.6-8.2-2.4 2.3-4 5-4.7 8.6l-.9-.4z" />
    </svg>
  );
}

export { adsSafeText } from './brand-data';
