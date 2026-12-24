import OrderForm from './OrderForm';
import { LeafDecor, SEyebrow, STitle, StyledSection } from './StyleKit';
import { sl13Data } from './sl13-data';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'SL-13-B',
  name: 'Form đặt hàng B · hai khối tóm tắt và form, form đè lên dải xanh (Style B: mộc mạc nhiều lớp)',
  background: 'N3',
  logoVariant: 'white',
  needs: ['product.name', 'product.variants'],
};

export default function SL13B({ page }: SectionProps) {
  const d = sl13Data(page);
  if (!d) return null;
  return (
    <StyledSection code={spec.code} role={spec.background} style="B" id="order-form">
      <LeafDecor className="right-3 top-3 h-28 w-28 text-[#6BA342] opacity-25 md:h-40 md:w-40" />
      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-24 bg-[#3F7D48] md:h-32" />
      <div className="relative z-10 mb-6 max-w-2xl">
        <SEyebrow style="B" tone="dark">
          Đặt hàng
        </SEyebrow>
        <STitle style="B" className="mt-3 text-3xl md:text-4xl">
          {d.productName}
        </STitle>
        <p className="mt-3 text-base leading-relaxed text-white/85">Kiểm tra đơn ở bên trái, nhập thông tin nhận hàng ở bên phải.</p>
      </div>
      <div className="relative z-10">
        <OrderForm styleId="B" slug={d.slug} productName={d.productName} mode="order" layout="split" variants={d.variants} submitLabel="Xác nhận đặt hàng" stickyBar />
      </div>
    </StyledSection>
  );
}
