import { PhotoFrame } from './kit';
import { OfferList, PickButton, PolicyStrip, PriceLine } from './Sl07Parts';
import { SEyebrow, STitle, StyledSection } from './StyleKit';
import { sl07Data } from './sl07-data';
import { muted } from './style-tokens';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'SL-07-A',
  name: 'Combo & chính sách A · lưới thẻ song song + dải chính sách (Style A: di sản sang trọng)',
  background: 'N4',
  needs: ['product.variants[combo]'],
};

/** Lưới thẻ combo song song; gói khuyên dùng có khung vàng đậm; dải VAT và đổi trả 7 ngày ở đáy. */
export default function SL07A({ page }: SectionProps) {
  const d = sl07Data(page);
  const combos = d?.items.filter((i) => i.combo) ?? [];
  if (!d || combos.length === 0) return null;

  return (
    <StyledSection code={spec.code} role={spec.background} style="A">
      <div className="mx-auto max-w-2xl text-center">
        <SEyebrow style="A" tone="warm">
          Combo & quà biếu
        </SEyebrow>
        <STitle style="A" className="mt-3 text-3xl md:text-4xl">
          Chọn combo phù hợp
        </STitle>
        <span aria-hidden className="mx-auto mt-5 block h-px w-16 bg-[#B8924A]" />
      </div>
      <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {combos.map((v) => (
          <li key={v.id} className={`relative flex flex-col bg-white/70 p-2 ${v.recommended ? 'border-2 border-[#B8924A]' : 'border border-[#B8924A]/35'}`}>
            {v.recommended && <span className="absolute left-4 top-4 z-10 bg-[#B8924A] px-3 py-1 text-sm font-bold text-[#141D18]">Khuyên dùng</span>}
            <PhotoFrame src={v.image} alt={`${d.productName} — ${v.label}`} ratio="aspect-[4/3]" rounded="rounded-none" shadow={false} sizes="(min-width: 1024px) 360px, 100vw" />
            <div className="flex flex-1 flex-col p-4">
              {v.badge && <span className="mb-2 w-fit border border-[#B8924A] px-3 py-1 text-xs font-bold text-[#6F511C]">{v.badge}</span>}
              <h3 className="font-serif text-xl font-medium leading-snug">{v.label}</h3>
              {v.sublabel && <p className={`mt-1 text-base ${muted('A', 'warm')}`}>{v.sublabel}</p>}
              <div className="mt-3">
                <PriceLine item={v} size="text-2xl" style="A" tone="warm" />
              </div>
              <div className="mt-auto pt-5">
                <PickButton anchor={d.anchor} id={v.id} label="Chọn gói này" ghost={!v.recommended} style="A" tone="warm" />
              </div>
            </div>
          </li>
        ))}
      </ul>
      <OfferList offers={d.offers} style="A" tone="warm" />
      <PolicyStrip style="A" />
    </StyledSection>
  );
}
