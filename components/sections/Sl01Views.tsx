'use client';

import Image from 'next/image';
import { useState } from 'react';
import { BRAND, VAT_NOTE } from './brand-data';
import { formatVND } from './format';
import { PhotoFrame, SectionLogo } from './kit';
import { LeafDecor, LineIcon, SContact, SEyebrow, STitle, StyledSection } from './StyleKit';
import { accentText, btn, muted, priceCls, selected, type StyleId, type Tone } from './style-tokens';
import type { BackgroundRole, LogoVariant, SectionCode, SkuOption } from './types';
import VariantLink from './VariantLink';
import { emitVariant } from './variant-sync';

export interface HeroViewProps {
  code: SectionCode;
  background: BackgroundRole;
  logoVariant?: LogoVariant;
  name: string;
  tagline?: string;
  highlights: string[];
  options: SkuOption[];
  /** Neo form có thật trên trang (#order-form / #lead-form); không có thì chỉ hiện hotline/Zalo. */
  anchor?: string;
}

function useSelection(options: SkuOption[]) {
  const [id, setId] = useState(options.find((o) => o.recommended)?.id ?? options[0]?.id ?? '');
  const sel = options.find((o) => o.id === id) ?? options[0];
  const select = (next: string) => {
    setId(next);
    emitVariant(next); // form SL-13 tự chọn đúng quy cách này
  };
  return { sel, select };
}

function HeroHeader({ background, logoVariant, style, tone }: Pick<HeroViewProps, 'background' | 'logoVariant'> & { style: StyleId; tone: Tone }) {
  return (
    <header className="flex items-center justify-between gap-4">
      <SectionLogo background={background} logoVariant={logoVariant} />
      <a href={BRAND.hotlineTel} className={`inline-flex min-h-[44px] items-center px-2 text-base font-bold ${accentText(style, tone)}`}>
        {BRAND.hotline}
      </a>
    </header>
  );
}

function BuyCta({
  anchor,
  optionId,
  label = 'Đặt hàng ngay',
  full = false,
  style,
  tone,
  className = '',
}: {
  anchor?: string;
  optionId?: string;
  label?: string;
  full?: boolean;
  style: StyleId;
  tone: Tone;
  className?: string;
}) {
  if (!anchor) return <SContact style={style} tone={tone} />;
  return (
    <VariantLink href={anchor} variantId={optionId} className={`${btn(style, tone, 'primary')} ${full ? 'w-full' : ''} ${className}`}>
      {label}
    </VariantLink>
  );
}

function Price({ o, style, tone, big = false }: { o?: SkuOption; style: StyleId; tone: Tone; big?: boolean }) {
  if (o?.price == null) return null;
  return (
    <p className={`${priceCls(style, tone)} ${big ? 'text-3xl' : 'text-xl'}`}>
      {formatVND(o.price)}
      {o.originalPrice != null && <span className={`ml-2 text-base font-normal line-through ${muted(style, tone)}`}>{formatVND(o.originalPrice)}</span>}
    </p>
  );
}

/** A (Style A): ảnh SKU lớn trong khung chỉ vàng (trên ở mobile, trái ở desktop) + tab quy cách gạch chân + giá + CTA. */
export function HeroA(p: HeroViewProps) {
  const { sel, select } = useSelection(p.options);
  const img = sel?.images[0];
  return (
    <StyledSection code={p.code} role={p.background} style="A">
      <HeroHeader background={p.background} logoVariant={p.logoVariant} style="A" tone="light" />
      <div className={`mt-4 grid items-center gap-4 md:mt-10 md:gap-6 ${img ? 'md:grid-cols-2 lg:gap-16' : ''}`}>
        {img && (
          <div className="border border-[#B8924A]/35 p-2 sm:p-3">
            <PhotoFrame src={img} alt={`${p.name} — ${sel?.label ?? ''}`} ratio="aspect-[16/9] md:aspect-square" rounded="rounded-none" shadow={false} priority fit="contain" />
          </div>
        )}
        <div>
          <SEyebrow style="A" tone="light">
            {BRAND.name} · Thái Nguyên
          </SEyebrow>
          <STitle style="A" as="h1" className="mt-3 text-4xl md:text-5xl">
            {p.name}
          </STitle>
          <span aria-hidden className="mt-3 block h-px w-16 bg-[#B8924A]" />
          {p.tagline && <p className={`mt-3 text-lg leading-relaxed ${muted('A', 'light')}`}>{p.tagline}</p>}
          {p.options.length > 0 && (
            <div role="tablist" aria-label="Chọn quy cách" className="mt-6 flex flex-wrap gap-x-2 border-b border-[#B8924A]/35">
              {p.options.map((o) => {
                const on = o.id === sel?.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => select(o.id)}
                    className={`-mb-px min-h-[44px] border-b-2 px-3 text-base font-semibold ${on ? 'border-[#B8924A] text-[#1E2620]' : 'border-transparent text-[#1E2620]/70'}`}
                  >
                    {o.label}
                  </button>
                );
              })}
            </div>
          )}
          <div className="mt-5">
            <Price o={sel} style="A" tone="light" big />
            {sel?.sublabel && <p className={`mt-1 text-base ${muted('A', 'light')}`}>{sel.sublabel}</p>}
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <BuyCta anchor={p.anchor} optionId={sel?.id} style="A" tone="light" />
          </div>
        </div>
      </div>
    </StyledSection>
  );
}

/** B (Style B): tên trà + dòng dẫn nhu cầu -> ảnh giữa đè lên dải xanh đặc -> chọn quy cách + CTA gọn trong màn hình đầu. */
export function HeroB(p: HeroViewProps) {
  const { sel, select } = useSelection(p.options);
  const img = sel?.images[0];
  const lead = [p.tagline, p.highlights[0]].filter((t): t is string => Boolean(t)).slice(0, 2);
  return (
    <StyledSection code={p.code} role={p.background} style="B" bare>
      <LeafDecor className="right-2 top-2 h-24 w-24 text-[#3F7D48] opacity-20 md:h-40 md:w-40" />
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-4 pt-6 text-center sm:px-6 md:pt-14">
        <SectionLogo background={p.background} logoVariant={p.logoVariant} mark />
        <STitle style="B" as="h1" className="mt-2 text-3xl sm:text-4xl md:text-5xl">
          {p.name}
        </STitle>
        {lead.length > 0 && (
          <div className="mt-2 grid gap-1">
            {lead.map((t) => (
              <p key={t} className={`text-base leading-snug sm:text-lg ${muted('B', 'light')}`}>
                {t}
              </p>
            ))}
          </div>
        )}
        {img && (
          <div className="relative z-10 -mb-8 mt-4 w-full max-w-[17rem] overflow-hidden rounded-2xl shadow-[0_18px_40px_-12px_rgba(28,30,27,0.5)] sm:max-w-xs md:-mb-12">
            <PhotoFrame src={img} alt={`${p.name} — ${sel?.label ?? ''}`} ratio="aspect-[4/3]" rounded="rounded-2xl" shadow={false} sizes="320px" priority fit="cover" />
          </div>
        )}
      </div>
      <div className={`relative bg-[#3F7D48] px-4 pb-6 text-white sm:px-6 ${img ? 'pt-12 md:pt-16' : 'mt-4 pt-6'}`}>
        <div className="mx-auto flex max-w-md flex-col items-center">
          {p.options.length > 0 && (
            <div role="radiogroup" aria-label="Chọn quy cách" className="grid w-full gap-2 text-left">
              {p.options.map((o) => {
                const on = o.id === sel?.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => select(o.id)}
                    className={`flex min-h-[48px] items-center justify-between gap-3 rounded-full border-2 px-5 py-2 ${on ? 'border-white bg-white text-[#1C1E1B]' : 'border-white/50 bg-white/10 text-white'}`}
                  >
                    <span className="text-base font-semibold leading-snug">{o.label}</span>
                    {o.price != null && <span className="shrink-0 text-base font-bold">{formatVND(o.price)}</span>}
                  </button>
                );
              })}
            </div>
          )}
          <div className="mt-3 w-full">
            {p.anchor ? (
              <VariantLink href={p.anchor} variantId={sel?.id} className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#1C1E1B] px-6 py-3 text-base font-bold text-white hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                Đặt hàng ngay
              </VariantLink>
            ) : (
              <SContact style="B" tone="dark" />
            )}
          </div>
        </div>
      </div>
    </StyledSection>
  );
}

/** C (Style C): kiểu bán nhanh: ảnh kèm dải ảnh phụ của CHÍNH SKU, ô quy cách hiện sẵn giá từng loại, lưới thẻ sắc nét. */
export function HeroC(p: HeroViewProps) {
  const { sel, select } = useSelection(p.options);
  const [thumbIdx, setThumbIdx] = useState(0);
  const images = sel?.images ?? [];
  const main = images[Math.min(thumbIdx, Math.max(images.length - 1, 0))];
  return (
    <StyledSection code={p.code} role={p.background} style="C">
      <HeroHeader background={p.background} logoVariant={p.logoVariant} style="C" tone="light" />
      <div className={`mt-6 grid gap-6 md:mt-10 ${main ? 'md:grid-cols-5 lg:gap-12' : ''}`}>
        {main && (
          <div className="md:col-span-3">
            <PhotoFrame src={main} alt={`${p.name} — ${sel?.label ?? ''}`} ratio="aspect-[4/3]" rounded="rounded-xl" shadow={false} priority fit="contain" />
            {images.length > 1 && (
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Ảnh khác của quy cách này">
                {images.map((src, i) => (
                  <li key={src}>
                    <button
                      type="button"
                      aria-label={`Xem ảnh ${i + 1}`}
                      aria-current={i === thumbIdx}
                      onClick={() => setThumbIdx(i)}
                      className={`relative block h-14 w-14 overflow-hidden rounded-lg border-2 bg-white ${i === thumbIdx ? 'border-[#2E6F40]' : 'border-[#E2E8DF]'}`}
                    >
                      <Image src={src} alt="" fill sizes="56px" className="object-cover" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        <div className={main ? 'md:col-span-2' : ''}>
          <STitle style="C" as="h1" className="text-3xl md:text-4xl">
            {p.name}
          </STitle>
          {p.tagline && <p className={`mt-2 text-base leading-relaxed ${muted('C', 'light')}`}>{p.tagline}</p>}
          {p.options.length > 0 && (
            <div role="radiogroup" aria-label="Chọn quy cách" className="mt-5 grid grid-cols-2 gap-2">
              {p.options.map((o) => {
                const on = o.id === sel?.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => {
                      setThumbIdx(0);
                      select(o.id);
                    }}
                    className={`flex min-h-[76px] flex-col items-start justify-between rounded-xl border-2 p-3 text-left last:odd:col-span-2 ${on ? selected('C') : 'border-[#E2E8DF] bg-white'}`}
                  >
                    <span className="text-sm font-semibold leading-snug">{o.label}</span>
                    {o.price != null && <span className={`mt-1 text-lg ${priceCls('C', 'light')}`}>{formatVND(o.price)}</span>}
                  </button>
                );
              })}
            </div>
          )}
          <div className="mt-5">
            <BuyCta anchor={p.anchor} optionId={sel?.id} label="Mua ngay" full style="C" tone="light" className="min-h-[52px] text-lg font-bold" />
          </div>
          <p className="mt-4 flex items-start gap-2 text-sm text-[#1B2A20]/75">
            <LineIcon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-[#2E6F40]" />
            <span className="first-letter:uppercase">{VAT_NOTE}.</span>
          </p>
        </div>
      </div>
    </StyledSection>
  );
}
