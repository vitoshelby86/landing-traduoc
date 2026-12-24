import { BRAND } from './brand-data';
import { SectionLogo } from './kit';
import { LineIcon, SContact, STitle, StyledSection } from './StyleKit';
import { muted } from './style-tokens';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'TY-01-C',
  name: 'Cảm ơn C · xác nhận ngắn gọn ở trên + hộp hỗ trợ nhanh (Zalo, Hotline, traduoc.vn) (Style C: nông trại & e-commerce)',
  background: 'N1',
  logoVariant: 'color',
  needs: [],
};

export default function TY01C({ logoVariant }: SectionProps) {
  return (
    <StyledSection code={spec.code} role={spec.background} style="C">
      <div className="mx-auto max-w-xl">
        <div className="flex items-center gap-3">
          <SectionLogo background={spec.background} logoVariant={logoVariant} mark />
          <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2E6F40] text-white">
            <LineIcon name="check" />
          </span>
        </div>
        <STitle style="C" className="mt-4 text-3xl">
          Cảm ơn bạn, đơn đã được ghi nhận
        </STitle>
        <p className={`mt-3 text-base leading-relaxed ${muted('C', 'light')}`}>Tư vấn viên sẽ liên hệ để xác nhận đơn.</p>
        <div className="mt-8 rounded-xl border border-[#E2E8DF] bg-[#F3F7F1] p-5">
          <h3 className="text-base font-bold">Cần hỗ trợ ngay?</h3>
          <SContact style="C" tone="light" className="mt-3" />
          <a href={BRAND.websiteUrl} className="mt-3 inline-flex min-h-[44px] items-center text-base font-semibold text-[#2E6F40] underline">
            Về {BRAND.website}
          </a>
        </div>
      </div>
    </StyledSection>
  );
}
