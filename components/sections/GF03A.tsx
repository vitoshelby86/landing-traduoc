import { RETURN_POLICY, VAT_CAPTION } from './brand-data';
import { giftSets } from './gf-data';
import { formatVND } from './format';
import { PhotoFrame } from './kit';
import OrderForm from './OrderForm';
import { SEyebrow, STitle, StyledSection } from './StyleKit';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'GF-03-A',
  name: 'Quy cách quà biếu A · danh sách thẻ xếp dọc viền chỉ + form báo giá ở cuối (Style A: di sản sang trọng)',
  background: 'N1',
  needs: ['gift.items', 'product.productSlug'],
};

export default function GF03A({ page }: SectionProps) {
  const sets = giftSets(page);
  if (sets.length === 0) return null;
  return (
    <StyledSection code={spec.code} role={spec.background} style="A" id="gift-specs">
      <div className="mx-auto max-w-2xl text-center">
        <SEyebrow style="A" tone="light">
          Bộ quà tặng
        </SEyebrow>
        <STitle style="A" className="mt-3 text-3xl md:text-4xl">
          Chọn bộ quà phù hợp
        </STitle>
        <span aria-hidden className="mx-auto mt-5 block h-px w-16 bg-[#B8924A]" />
      </div>
      <ul className="mx-auto mt-8 grid max-w-2xl gap-4">
        {sets.map((s) => (
          <li key={s.key} className="flex items-center gap-4 border border-[#B8924A]/35 bg-white/60 p-3 sm:p-4">
            {s.image && (
              <div className="w-24 shrink-0 border border-[#B8924A]/35 p-1 sm:w-32">
                <PhotoFrame src={s.image} alt={s.title} ratio="aspect-square" rounded="rounded-none" shadow={false} sizes="128px" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <h3 className="font-serif text-xl font-medium leading-snug">{s.title}</h3>
              {s.detail && <p className="mt-1 text-base leading-relaxed text-[#1E2620]/75">{s.detail}</p>}
              {s.price != null && <p className="mt-1 font-serif text-lg font-medium text-[#6F511C]">{formatVND(s.price)}</p>}
            </div>
          </li>
        ))}
      </ul>
      <ul className="mx-auto mt-6 grid max-w-2xl gap-2 border-t border-[#B8924A]/35 pt-4 text-base text-[#1E2620]/75">
        <li>{VAT_CAPTION}</li>
        <li>{RETURN_POLICY.text}</li>
      </ul>
      <div id="quote-form" className="mx-auto mt-10 max-w-2xl scroll-mt-4">
        <h3 className="mb-4 text-center font-serif text-2xl font-medium">Nhận báo giá quà biếu</h3>
        <OrderForm styleId="A" slug={page.slug} productName={page.product?.name ?? page.title} mode="lead" leadLabel="Báo giá quà biếu" submitLabel="Nhận báo giá" />
      </div>
    </StyledSection>
  );
}
