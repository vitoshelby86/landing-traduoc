import OrderForm from './OrderForm';
import { SEyebrow, STitle, StyledSection } from './StyleKit';
import { sl13Data } from './sl13-data';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'SL-13-A',
  name: 'Form đặt hàng A · một cột trong khung nổi viền vàng (Style A: di sản sang trọng)',
  background: 'N3',
  logoVariant: 'white',
  needs: ['product.name', 'product.variants'],
};

export default function SL13A({ page }: SectionProps) {
  const d = sl13Data(page);
  if (!d) return null;
  return (
    <StyledSection code={spec.code} role={spec.background} style="A" id="order-form">
      <div className="mx-auto mb-6 max-w-xl text-center">
        <SEyebrow style="A" tone="dark">
          Đặt hàng
        </SEyebrow>
        <STitle style="A" className="mt-3 text-3xl md:text-4xl">
          {d.productName}
        </STitle>
        <span aria-hidden className="mx-auto mt-4 block h-px w-16 bg-[#B8924A]" />
        <p className="mt-4 text-base leading-relaxed text-[#F4EFE4]/85">Chọn quy cách, để lại thông tin: tư vấn viên Trà Dược Việt Nam sẽ gọi xác nhận đơn.</p>
      </div>
      <div className="mx-auto max-w-2xl border border-[#B8924A]/35 p-2 sm:p-3">
        <OrderForm styleId="A" slug={d.slug} productName={d.productName} mode="order" layout="single" variants={d.variants} submitLabel="Gửi đơn đặt hàng" stickyBar />
      </div>
    </StyledSection>
  );
}
