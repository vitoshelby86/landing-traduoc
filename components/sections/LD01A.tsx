import { LD_LABEL, LD_SUBMIT } from './ld-data';
import OrderForm from './OrderForm';
import { SEyebrow, STitle, StyledSection } from './StyleKit';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'LD-01-A',
  name: 'Thu lead A · hộp form căn giữa tối giản (tiêu đề, Tên, SĐT, nút gọi lại) (Style A: di sản sang trọng)',
  background: 'N2',
  needs: [],
};

export default function LD01A({ page }: SectionProps) {
  return (
    <StyledSection code={spec.code} role={spec.background} style="A" id="lead-form">
      <div className="mx-auto max-w-lg text-center">
        <SEyebrow style="A" tone="light2">
          Tư vấn
        </SEyebrow>
        <STitle style="A" className="mt-3 text-3xl md:text-4xl">
          Để lại số điện thoại, tư vấn viên sẽ gọi lại
        </STitle>
        <span aria-hidden className="mx-auto mt-5 block h-px w-16 bg-[#B8924A]" />
      </div>
      <div className="mt-8">
        <OrderForm styleId="A" slug={page.slug} productName={page.product?.name ?? page.title} mode="lead" layout="quick" leadLabel={LD_LABEL} submitLabel={LD_SUBMIT} />
      </div>
    </StyledSection>
  );
}
