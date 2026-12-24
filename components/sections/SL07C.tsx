import { PhotoFrame } from './kit';
import { OfferList, PickButton, PolicyStrip, PriceLine } from './Sl07Parts';
import { SEyebrow, STitle, StyledSection } from './StyleKit';
import { sl07Data } from './sl07-data';
import { tag } from './style-tokens';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'SL-07-C',
  name: 'Combo & chính sách C · gói chủ lực + lưới thẻ chốt đơn (Style C: nông trại & e-commerce)',
  background: 'N4',
  needs: ['product.variants[recommended]'],
};

/** Một gói chủ lực nổi bật ở trên, các quy cách còn lại xếp thành lưới thẻ sắc nét. */
export default function SL07C({ page }: SectionProps) {
  const d = sl07Data(page);
  if (!d) return null;
  const main = d.items.find((i) => i.recommended) ?? d.items.find((i) => i.combo) ?? d.items[0];
  const rest = d.items.filter((i) => i.id !== main.id);

  return (
    <StyledSection code={spec.code} role={spec.background} style="C">
      <SEyebrow style="C" tone="warm">
        Gói khuyên dùng
      </SEyebrow>
      <STitle style="C" className="mt-3 text-3xl md:text-4xl">
        Chọn gói phù hợp
      </STitle>

      <article className={`mt-8 grid items-center gap-6 rounded-xl border-2 border-[#2E6F40] bg-white p-4 shadow-sm sm:p-6 ${main.image ? 'md:grid-cols-2 md:gap-10' : ''}`}>
        <PhotoFrame src={main.image} alt={`${d.productName} — ${main.label}`} ratio="aspect-[4/3]" rounded="rounded-lg" shadow={false} sizes="(min-width: 768px) 480px, 100vw" />
        <div>
          <span className={tag('C', 'warm')}>{main.recommended ? 'Khuyên dùng' : 'Gói nổi bật'}</span>
          <h3 className="mt-3 text-2xl font-bold leading-tight md:text-3xl">{main.label}</h3>
          {main.sublabel && <p className="mt-2 text-base text-[#1B2A20]/75">{main.sublabel}</p>}
          <div className="mt-3">
            <PriceLine item={main} size="text-3xl" style="C" tone="warm" />
          </div>
          <div className="mt-5">
            <PickButton anchor={d.anchor} id={main.id} label="Chọn gói này" style="C" tone="warm" />
          </div>
        </div>
      </article>

      {rest.length > 0 && (
        <div className="mt-8">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#2E6F40]">Quy cách khác</p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {rest.map((v) => (
              <li key={v.id} className="flex min-h-[64px] items-center justify-between gap-3 rounded-xl border border-[#E2E8DF] bg-white p-4">
                <div className="min-w-0">
                  <p className="text-base font-semibold leading-snug">{v.label}</p>
                  <PriceLine item={v} size="text-base" style="C" tone="warm" />
                </div>
                <PickButton anchor={d.anchor} id={v.id} label="Chọn" ghost style="C" tone="warm" />
              </li>
            ))}
          </ul>
        </div>
      )}
      <OfferList offers={d.offers} style="C" tone="warm" />
      <PolicyStrip style="C" />
    </StyledSection>
  );
}
