import { BRAND } from './brand-data';
import { SectionLogo } from './kit';
import { SLink, STitle, StyledSection } from './StyleKit';
import { muted } from './style-tokens';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'TY-01-A',
  name: 'Cảm ơn A · thẻ xác nhận đơn căn giữa + 2 nút lớn Zalo OA, Hotline (Style A: di sản sang trọng)',
  background: 'N1',
  logoVariant: 'color',
  needs: [],
};

export default function TY01A({ logoVariant }: SectionProps) {
  return (
    <StyledSection code={spec.code} role={spec.background} style="A">
      <div className="mx-auto max-w-xl border border-[#B8924A]/50 p-2">
        <div className="border border-[#B8924A]/35 p-6 text-center sm:p-10">
          <div className="flex justify-center">
            <SectionLogo background={spec.background} logoVariant={logoVariant} />
          </div>
          <span aria-hidden className="mx-auto mt-6 flex h-12 w-12 items-center justify-center rounded-sm border border-[#B8924A] text-xl text-[#6F511C]">
            ✓
          </span>
          <STitle style="A" className="mt-4 text-3xl">
            Đã nhận đơn của bạn
          </STitle>
          <span aria-hidden className="mx-auto mt-4 block h-px w-12 bg-[#B8924A]" />
          <p className={`mt-4 text-base leading-relaxed ${muted('A', 'light')}`}>
            Cảm ơn bạn đã tin chọn {BRAND.name}. Tư vấn viên sẽ sớm gọi điện hoặc nhắn Zalo để xác nhận đơn và địa chỉ giao hàng.
          </p>
          <div className="mt-6 grid gap-3">
            <SLink style="A" tone="light" href={BRAND.zaloUrl} external>
              Mở Zalo Trà Dược Việt Nam
            </SLink>
            <SLink style="A" tone="light" kind="ghost" href={BRAND.hotlineTel}>
              Gọi {BRAND.hotline}
            </SLink>
          </div>
        </div>
      </div>
    </StyledSection>
  );
}
