import { BRAND } from './brand-data';
import { LD_LABEL, LD_SUBMIT } from './ld-data';
import OrderForm from './OrderForm';
import { LeafDecor, SEyebrow, STitle, StyledSection } from './StyleKit';
import { accentText, muted } from './style-tokens';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'LD-01-B',
  name: 'Thu lead B · dải xanh đặc: lời mời tư vấn bên trái, form nổi lớp bên phải (Style B: mộc mạc nhiều lớp)',
  background: 'N2',
  needs: [],
};

export default function LD01B({ page }: SectionProps) {
  return (
    <StyledSection code={spec.code} role={spec.background} style="B" id="lead-form">
      <LeafDecor className="left-0 top-0 h-28 w-28 -scale-x-100 text-[#3F7D48] opacity-20" />
      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <SEyebrow style="B" tone="light2">
            Tư vấn chọn trà
          </SEyebrow>
          <STitle style="B" className="mt-3 text-3xl md:text-4xl">
            Chưa biết chọn loại trà nào?
          </STitle>
          <p className={`mt-3 text-base leading-relaxed ${muted('B', 'light2')}`}>
            Cho chúng tôi biết gu uống và ngân sách của bạn, tư vấn viên sẽ gọi lại gợi ý loại trà phù hợp. Cần ngay, gọi{' '}
            <a href={BRAND.hotlineTel} className={`inline-flex min-h-[44px] items-center font-bold underline ${accentText('B', 'light2')}`}>
              {BRAND.hotline}
            </a>
            .
          </p>
        </div>
        <div className="rounded-3xl bg-[#3F7D48] p-3 shadow-2xl sm:p-5">
          <OrderForm styleId="B" slug={page.slug} productName={page.product?.name ?? page.title} mode="lead" layout="quick" stickyBar stickyTarget="#lead-form" stickyLabel="Nhận tư vấn" leadLabel={LD_LABEL} submitLabel={LD_SUBMIT} />
        </div>
      </div>
    </StyledSection>
  );
}
