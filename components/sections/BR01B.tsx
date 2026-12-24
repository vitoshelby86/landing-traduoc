import { BRAND } from './brand-data';
import { BR_STATS, BR_TAGLINE } from './br-data';
import { PhotoFrame, SectionLogo } from './kit';
import { LeafDecor, SContact, SEyebrow, STitle, StyledSection } from './StyleKit';
import { companyImage } from '@/lib/saleKit';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'BR-01-B',
  name: 'Hero thương hiệu B · 2 cột: logo, slogan, CTA và ảnh tư liệu bo góc đè lên dải xanh (Style B: mộc mạc nhiều lớp)',
  background: 'N3',
  logoVariant: 'white',
  needs: [],
};

export default function BR01B({ logoVariant }: SectionProps) {
  const farm = companyImage('farm', 1);
  return (
    <StyledSection code={spec.code} role={spec.background} style="B" bare>
      <LeafDecor className="right-3 top-3 h-32 w-32 text-[#6BA342] opacity-25 md:h-44 md:w-44" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-12 sm:px-6 md:pt-16 lg:px-8">
        <div className={`grid items-center gap-8 md:gap-12 ${farm ? 'md:grid-cols-2' : ''}`}>
          <div>
            <SectionLogo background={spec.background} logoVariant={logoVariant} />
            <div className="mt-6">
              <SEyebrow style="B" tone="dark">
                Thái Nguyên · Trà sạch
              </SEyebrow>
            </div>
            <STitle style="B" as="h1" className="mt-3 text-4xl md:text-5xl">
              {BRAND.name}
            </STitle>
            <p className="mt-4 text-lg leading-relaxed text-white/85">{BR_TAGLINE}</p>
            <SContact style="B" tone="dark" className="mt-8" />
          </div>
          {farm && (
            <div className="relative z-10 -mb-6 overflow-hidden rounded-3xl shadow-2xl md:-mb-10">
              <PhotoFrame src={farm} alt="Vùng trồng chè Thái Nguyên của Trà Dược Việt Nam" ratio="aspect-[4/3] md:aspect-[5/4]" rounded="rounded-3xl" shadow={false} priority />
            </div>
          )}
        </div>
      </div>
      <div className={`relative bg-[#3F7D48] pb-8 text-white ${farm ? 'pt-12 md:pt-20' : 'mt-10 pt-8'}`}>
        <dl className="mx-auto grid max-w-4xl grid-cols-3 place-items-center divide-x divide-white/30 px-4 sm:px-6">
          {BR_STATS.map((s) => (
            <div key={s.label} className="px-2 text-center sm:px-6">
              <dd className="sty-num font-serif text-lg font-semibold leading-tight sm:text-3xl">{s.value}</dd>
              <dt className="mt-1 text-xs leading-snug text-white/90 sm:text-sm">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </StyledSection>
  );
}
