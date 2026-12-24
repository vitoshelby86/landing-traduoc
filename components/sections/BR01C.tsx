import { BRAND } from './brand-data';
import { BR_STATS, BR_TAGLINE } from './br-data';
import { SectionLogo } from './kit';
import { LineIcon, SContact, SEyebrow, STitle, StyledSection, type IconName } from './StyleKit';
import { card } from './style-tokens';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'BR-01-C',
  name: 'Hero thương hiệu C · chữ tiêu đề lớn trên nền tối sạch, dải chỉ số ở chân (Style C: nông trại & e-commerce)',
  background: 'N3',
  logoVariant: 'white',
  needs: [],
};

const ICONS: IconName[] = ['calendar', 'factory', 'leaf'];

export default function BR01C({ logoVariant }: SectionProps) {
  return (
    <StyledSection code={spec.code} role={spec.background} style="C">
      <SectionLogo background={spec.background} logoVariant={logoVariant} />
      <div className="mt-10 md:mt-14">
        <SEyebrow style="C" tone="dark">
          Thái Nguyên · Trà sạch
        </SEyebrow>
        <STitle style="C" as="h1" className="mt-4 text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
          {BRAND.name}
        </STitle>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">{BR_TAGLINE}</p>
        <SContact style="C" tone="dark" className="mt-8 max-w-md" />
      </div>
      <dl className="mt-12 grid gap-3 sm:grid-cols-3 md:mt-16">
        {BR_STATS.map((s, i) => (
          <div key={s.label} className={`flex items-center gap-4 p-4 ${card('C', 'dark')}`}>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#6BA342]/15 text-[#6BA342]">
              <LineIcon name={ICONS[i % ICONS.length]} />
            </span>
            <div className="min-w-0">
              <dd className="sty-num break-words text-xl font-bold leading-tight text-white sm:text-2xl">{s.value}</dd>
              <dt className="mt-0.5 text-sm leading-snug text-white/75">{s.label}</dt>
            </div>
          </div>
        ))}
      </dl>
    </StyledSection>
  );
}
