import { BRAND_FACTS, BRAND_TIMELINE } from './brand-data';
import { SectionLogo } from './kit';
import { LeafDecor, SEyebrow, STitle, StyledSection } from './StyleKit';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'BR-04-B',
  name: 'Lịch sử B · dải thẻ mốc vuốt ngang, đầu thẻ xanh đặc (Style B: mộc mạc nhiều lớp)',
  background: 'N1',
  logoVariant: 'color',
  needs: [],
};

export default function BR04B({ logoVariant }: SectionProps) {
  return (
    <StyledSection code={spec.code} role={spec.background} style="B">
      <LeafDecor className="right-0 top-0 h-32 w-32 text-[#3F7D48] opacity-20 md:h-44 md:w-44" />
      <div className="relative z-10">
        <div className="flex items-center gap-4">
          <SectionLogo background={spec.background} logoVariant={logoVariant} mark />
          <SEyebrow style="B" tone="light">
            {BRAND_FACTS.span}
          </SEyebrow>
        </div>
        <STitle style="B" className="mt-3 text-3xl md:text-4xl">
          Hành trình của Trà Dược Việt Nam
        </STitle>
        <p className="mt-3 text-sm text-[#222521]/75 md:hidden">Vuốt ngang để xem các mốc.</p>
        {/* Chỉ dải này cuộn ngang; trang không tràn vì section có overflow-x-hidden. */}
        <ol
          tabIndex={0}
          aria-label="Các mốc thời gian, cuộn ngang"
          className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-10 pt-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#3F7D48] md:grid md:grid-cols-5 md:overflow-visible"
        >
          {BRAND_TIMELINE.map((m) => {
            const hi = 'highlight' in m && m.highlight;
            return (
              <li key={m.year} className="w-[78%] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-3xl bg-white shadow-2xl sm:w-[44%] md:w-auto md:max-w-none">
                <p className={`px-5 py-3 font-serif text-3xl font-semibold text-white ${hi ? 'bg-[#1C1E1B]' : 'bg-[#3F7D48]'}`}>{m.year}</p>
                <div className="p-5">
                  <h3 className="text-base font-bold leading-snug">{m.title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-[#222521]/75">{m.desc}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </StyledSection>
  );
}
