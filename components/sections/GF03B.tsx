import { BRAND, RETURN_POLICY, VAT_CAPTION } from './brand-data';
import { giftSets } from './gf-data';
import OrderForm from './OrderForm';
import { LeafDecor, SContact, SEyebrow, STitle, StyledSection } from './StyleKit';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'GF-03-B',
  name: 'Quy cách quà biếu B · 2 cột: quyền lợi doanh nghiệp bên trái, form báo giá trên dải xanh bên phải (Style B: mộc mạc nhiều lớp)',
  background: 'N1',
  needs: ['gift.items', 'product.productSlug'],
};

export default function GF03B({ page }: SectionProps) {
  const sets = giftSets(page);
  if (sets.length === 0) return null;
  const perks = ['Đặt số lượng lớn: tư vấn viên báo giá theo số lượng và bộ quà bạn chọn.', VAT_CAPTION, RETURN_POLICY.text];
  return (
    <StyledSection code={spec.code} role={spec.background} style="B" id="gift-specs">
      <LeafDecor className="right-0 top-0 h-28 w-28 text-[#3F7D48] opacity-20 md:h-40 md:w-40" />
      <div className="relative z-10 grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <SEyebrow style="B" tone="light">
            Quà biếu & đặt số lượng lớn
          </SEyebrow>
          <STitle style="B" className="mt-3 text-3xl md:text-4xl">
            Dành cho doanh nghiệp và đối tác
          </STitle>
          <ul className="mt-6 grid gap-4 text-base leading-relaxed">
            {perks.map((t) => (
              <li key={t} className="rounded-2xl bg-white p-4 shadow-lg">
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm font-bold uppercase tracking-[0.14em] text-[#3F7D48]">Bộ quà hiện có</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {sets.map((s) => (
              <li key={s.key} className="rounded-full bg-[#3F7D48] px-4 py-2 text-base font-medium text-white">
                {s.title}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <p className="mb-2 text-base text-[#222521]/75">Cần gấp? Liên hệ {BRAND.name}:</p>
            <SContact style="B" tone="light" />
          </div>
        </div>
        <div id="quote-form" className="scroll-mt-4 rounded-3xl bg-[#3F7D48] p-3 pt-5 shadow-2xl sm:p-5 sm:pt-6">
          <h3 className="mb-4 px-2 font-serif text-2xl font-semibold text-white">Nhận báo giá</h3>
          <OrderForm styleId="B" slug={page.slug} productName={page.product?.name ?? page.title} mode="lead" leadLabel="Báo giá quà biếu" submitLabel="Nhận báo giá" />
        </div>
      </div>
    </StyledSection>
  );
}
