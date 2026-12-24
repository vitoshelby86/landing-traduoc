import Image from 'next/image';
import type { ReactNode } from 'react';
import { BRAND } from './brand-data';
import { accentText, btn, eyebrow, headingFont, surface, toneOf, type StyleId, type Tone } from './style-tokens';
import type { BackgroundRole, SectionCode } from './types';

/**
 * Bộ dựng có style cho Style A / B / C. Vai trò nền (N1..N4) vẫn giữ trên data-bg để luật ghép nền không đổi;
 * màu thật do style + tông quyết định. Mọi section có overflow-x-hidden; nút/link >= 44px.
 */
export function StyledSection({
  code,
  role,
  style,
  id,
  bare = false,
  className = '',
  children,
}: {
  code: SectionCode;
  role: BackgroundRole;
  style: StyleId;
  id?: string;
  /** bare: không bọc container, section tự dựng bố cục (ảnh phủ nền, dải tràn...). */
  bare?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const tone = toneOf(role);
  return (
    <section id={id} data-section={code} data-bg={role} data-style={style} className={`relative w-full overflow-x-hidden ${surface(style, tone)} ${className}`}>
      {bare ? children : <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:px-8 lg:py-20">{children}</div>}
    </section>
  );
}

export function SEyebrow({ style, tone, children }: { style: StyleId; tone: Tone; children: ReactNode }) {
  return <p className={eyebrow(style, tone)}>{children}</p>;
}

export function STitle({
  style,
  as: Tag = 'h2',
  className = '',
  children,
}: {
  style: StyleId;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  children: ReactNode;
}) {
  return <Tag className={`${headingFont(style)} leading-tight ${className || 'text-3xl md:text-4xl'}`}>{children}</Tag>;
}

export function SLink({
  style,
  tone,
  kind = 'primary',
  href,
  external = false,
  children,
}: {
  style: StyleId;
  tone: Tone;
  kind?: 'primary' | 'ghost';
  href: string;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <a href={href} className={btn(style, tone, kind)} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  );
}

/** Hotline + Zalo lấy từ brand-data (một nguồn duy nhất). */
export function SContact({ style, tone, className = '' }: { style: StyleId; tone: Tone; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <SLink style={style} tone={tone} href={BRAND.hotlineTel}>
        Gọi Hotline {BRAND.hotline}
      </SLink>
      <SLink style={style} tone={tone} kind="ghost" href={BRAND.zaloUrl} external>
        Zalo Trà Dược Việt Nam
      </SLink>
    </div>
  );
}

/**
 * Lá trà trang trí: ảnh thật tea-leaf-float (bản tối ưu .web.webp, nền trong suốt).
 * Chỉ hiện từ md trở lên, pointer-events-none, nằm dưới chữ (z-0; nội dung luôn bọc relative z-10), mờ nhẹ, ẩn với trình đọc màn hình.
 * Tham số `color` giữ lại cho tương thích, không còn tác dụng.
 */
export const LEAF_FLOAT_SRC = '/images/ui/tea-leaf-float.web.webp';
export function LeafDecor({ className = '' }: { className?: string; color?: string }) {
  return <Image src={LEAF_FLOAT_SRC} alt="" aria-hidden width={320} height={320} className={`pointer-events-none absolute z-0 select-none object-contain max-md:hidden ${className}`} />;
}

/** Icon line-art đồng bộ (nét 1.75, 24px) cho Style C. */
const ICON_PATHS = {
  calendar: 'M4 7h16M7 3v4M17 3v4M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM8 12h2M12 12h2M8 16h2',
  factory: 'M3 20V10l6 3V10l6 3V6h3l3 2v12H3ZM8 20v-3M13 20v-3M18 20v-3',
  leaf: 'M20 4C11 4 5 8 5 15c0 1.6.4 3 1 4l2-2.5M20 4c0 9-5 15-12.5 15C6 19 5.6 17 5 15M9 15c2-3 5-5.5 9-7',
  shield: 'M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3ZM9 12l2 2 4-4',
  check: 'M5 12.5 10 17.5 19 7',
  camera: 'M4 8h3l1.5-2h7L17 8h3v11H4V8ZM12 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z',
} as const;
export type IconName = keyof typeof ICON_PATHS;

export function LineIcon({ name, className = 'h-6 w-6' }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

export { accentText };
