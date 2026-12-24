import { BRAND_FACTS, BRAND_TIMELINE } from './brand-data';
import { SectionLogo } from './kit';
import { SEyebrow, STitle, StyledSection } from './StyleKit';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'BR-04-A',
  name: 'Lịch sử A · trục thời gian dọc, đường nối mảnh (Style A: di sản sang trọng)',
  background: 'N1',
  logoVariant: 'color',
  needs: [],
};

export default function BR04A({ logoVariant }: SectionProps) {
  return (
    <StyledSection code={spec.code} role={spec.background} style="A">
      <div className="grid gap-10 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-4">
          <SectionLogo background={spec.background} logoVariant={logoVariant} mark />
          <div className="mt-6">
            <SEyebrow style="A" tone="light">
              {BRAND_FACTS.span}
            </SEyebrow>
          </div>
          <STitle style="A" className="mt-3 text-3xl md:text-4xl">
            Hành trình của Trà Dược Việt Nam
          </STitle>
          <span aria-hidden className="mt-5 block h-px w-16 bg-[#B8924A]" />
        </div>
        <ol className="grid gap-0 border-l border-[#B8924A]/35 pl-8 md:col-span-8">
          {BRAND_TIMELINE.map((m) => {
            const hi = 'highlight' in m && m.highlight;
            return (
              <li key={m.year} className="relative pb-9 last:pb-0">
                <span aria-hidden className={`absolute -left-[37px] top-3 h-2.5 w-2.5 rotate-45 border border-[#B8924A] ${hi ? 'bg-[#B8924A]' : 'bg-[#F7F3EB]'}`} />
                <p className="font-serif text-3xl font-medium text-[#6F511C]">{m.year}</p>
                <h3 className="mt-1 font-serif text-xl font-medium">{m.title}</h3>
                <p className="mt-1 text-base leading-relaxed text-[#1E2620]/75">{m.desc}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </StyledSection>
  );
}
