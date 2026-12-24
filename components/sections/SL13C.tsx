import OrderForm from './OrderForm';
import { SEyebrow, STitle, StyledSection } from './StyleKit';
import { sl13Data } from './sl13-data';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'SL-13-C',
  name: 'Form đặt hàng C · chốt đơn siêu gọn, chọn quy cách bằng nút (Style C: nông trại & e-commerce)',
  background: 'N3',
  logoVariant: 'white',
  needs: ['product.name', 'product.variants'],
};

export default function SL13C({ page }: SectionProps) {
  const d = sl13Data(page);
  if (!d) return null;
  return (
    <StyledSection code={spec.code} role={spec.background} style="C" id="order-form">
      <div className="mx-auto mb-6 max-w-xl text-center">
        <SEyebrow style="C" tone="dark">
          Đặt hàng
        </SEyebrow>
        <STitle style="C" className="mt-3 text-3xl md:text-4xl">
          {d.productName}
        </STitle>
        <p className="mt-3 text-base leading-relaxed text-white/85">Chọn gói, nhập tên và số điện thoại. Xong.</p>
      </div>
      <OrderForm styleId="C" slug={d.slug} productName={d.productName} mode="order" layout="quick" variants={d.variants} submitLabel="Chốt đơn" stickyBar />
    </StyledSection>
  );
}
