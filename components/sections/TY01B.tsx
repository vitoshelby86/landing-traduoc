import { BRAND } from './brand-data';
import { SectionLogo } from './kit';
import { LeafDecor, SContact, STitle, StyledSection } from './StyleKit';
import { muted } from './style-tokens';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'TY-01-B',
  name: 'Cảm ơn B · thanh lộ trình 3 bước tiếp theo nổi lớp + nút liên hệ (Style B: mộc mạc nhiều lớp)',
  background: 'N1',
  logoVariant: 'color',
  needs: [],
};

const STEPS = [
  { title: 'Đã nhận đơn', desc: 'Đơn của bạn đã được ghi nhận.' },
  { title: 'Xác nhận qua điện thoại hoặc Zalo', desc: 'Tư vấn viên xác nhận đơn và địa chỉ nhận hàng.' },
  { title: 'Giao hàng', desc: 'Đơn được đóng gói và giao đến địa chỉ của bạn.' },
];

export default function TY01B({ logoVariant }: SectionProps) {
  return (
    <StyledSection code={spec.code} role={spec.background} style="B">
      <LeafDecor className="right-0 top-0 h-28 w-28 text-[#3F7D48] opacity-20" />
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <div className="flex justify-center">
          <SectionLogo background={spec.background} logoVariant={logoVariant} />
        </div>
        <STitle style="B" className="mt-6 text-3xl md:text-4xl">
          Cảm ơn bạn đã tin chọn {BRAND.name}
        </STitle>
        <p className={`mt-3 text-base ${muted('B', 'light')}`}>Các bước tiếp theo:</p>
      </div>
      <ol className="relative z-10 mx-auto mt-6 grid max-w-3xl gap-4 rounded-3xl bg-white p-5 shadow-2xl md:grid-cols-3 md:gap-0 md:p-8">
        {STEPS.map((s, i) => (
          <li key={s.title} className="relative flex gap-4 md:flex-col md:items-center md:px-4 md:text-center">
            {i < STEPS.length - 1 && <span aria-hidden className="absolute left-[19px] top-10 h-[calc(100%+0.5rem)] w-px bg-[#3F7D48]/40 md:left-1/2 md:top-5 md:h-px md:w-full" />}
            <span
              className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-base font-bold ${
                i === 0 ? 'bg-[#3F7D48] text-white' : 'border-2 border-[#3F7D48] bg-white text-[#3F7D48]'
              }`}
            >
              {i === 0 ? '✓' : i + 1}
            </span>
            <div className="min-w-0 pb-2 md:pb-0">
              <h3 className="text-base font-bold leading-snug md:mt-3">{s.title}</h3>
              <p className={`mt-1 text-base leading-relaxed ${muted('B', 'light')}`}>{s.desc}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="relative z-10 mx-auto mt-8 flex max-w-md justify-center">
        <SContact style="B" tone="light" className="w-full" />
      </div>
    </StyledSection>
  );
}
