import { LD_LABEL, LD_NEEDS, LD_SUBMIT } from './ld-data';
import OrderForm from './OrderForm';
import { SEyebrow, STitle, StyledSection } from './StyleKit';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'LD-01-C',
  name: 'Thu lead C · chọn nhanh nhu cầu bằng nút, nối thẳng ô Tên và SĐT (Style C: nông trại & e-commerce)',
  background: 'N2',
  needs: [],
};

export default function LD01C({ page }: SectionProps) {
  return (
    <StyledSection code={spec.code} role={spec.background} style="C" id="lead-form">
      <div className="mx-auto max-w-lg text-center">
        <SEyebrow style="C" tone="light2">
          Tư vấn nhanh
        </SEyebrow>
        <STitle style="C" className="mt-3 text-3xl md:text-4xl">
          Bạn đang tìm trà để làm gì?
        </STitle>
      </div>
      <div className="mt-8">
        <OrderForm
          styleId="C"
          slug={page.slug}
          productName={page.product?.name ?? page.title}
          mode="lead"
          layout="quick"
          leadLabel={LD_LABEL}
          quantityOptions={LD_NEEDS}
          quantityLabel="Nhu cầu của bạn"
          submitLabel={LD_SUBMIT}
        />
      </div>
    </StyledSection>
  );
}
