import { VAT_CAPTION } from './brand-data';
import { QUANTITY_BUCKETS, giftSets } from './gf-data';
import OrderForm from './OrderForm';
import { LineIcon, SEyebrow, STitle, StyledSection } from './StyleKit';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'GF-03-C',
  name: 'Quy cách quà biếu C · chọn nhanh mốc số lượng bằng nút, nối thẳng ô để lại SĐT (Style C: nông trại & e-commerce)',
  background: 'N1',
  needs: ['gift.items', 'product.productSlug'],
};

export default function GF03C({ page }: SectionProps) {
  const sets = giftSets(page);
  if (sets.length === 0) return null;
  return (
    <StyledSection code={spec.code} role={spec.background} style="C" id="gift-specs">
      <div className="mx-auto max-w-lg text-center">
        <SEyebrow style="C" tone="light">
          Báo giá nhanh
        </SEyebrow>
        <STitle style="C" className="mt-3 text-3xl md:text-4xl">
          Bạn dự định đặt bao nhiêu hộp?
        </STitle>
      </div>
      <ul className="mx-auto mt-6 grid max-w-2xl gap-3 sm:grid-cols-2">
        {sets.map((s) => (
          <li key={s.key} className="flex items-center gap-3 rounded-xl border border-[#E2E8DF] bg-white p-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#2E6F40]/10 text-[#2E6F40]">
              <LineIcon name="check" />
            </span>
            <span className="min-w-0 text-base font-semibold leading-snug">{s.title}</span>
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-4 flex max-w-2xl items-start gap-2 text-sm text-[#1B2A20]/75">
        <LineIcon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-[#2E6F40]" />
        <span>{VAT_CAPTION}</span>
      </p>
      <div id="quote-form" className="mt-8 scroll-mt-4">
        <OrderForm
          styleId="C"
          slug={page.slug}
          productName={page.product?.name ?? page.title}
          mode="lead"
          layout="quick"
          leadLabel="Báo giá quà biếu"
          quantityOptions={QUANTITY_BUCKETS}
          submitLabel="Nhận báo giá"
        />
      </div>
    </StyledSection>
  );
}
