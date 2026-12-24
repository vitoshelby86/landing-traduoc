import { SEyebrow, STitle, StyledSection } from './StyleKit';
import { sl04Data } from './sl04-data';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'SL-04-A',
  name: 'Thành phần & cách pha A · hai khối viền chỉ + hộp 3 bước (Style A: di sản sang trọng)',
  background: 'N2',
  needs: ['product.ingredients', 'product.experience', 'product.brew'],
};

export default function SL04A({ page }: SectionProps) {
  const d = sl04Data(page);
  if (!d) return null;
  const hasTop = d.ingredients.length > 0 || d.experience.length > 0;

  return (
    <StyledSection code={spec.code} role={spec.background} style="A">
      <div className="max-w-2xl">
        <SEyebrow style="A" tone="light2">
          Thành phần & cách pha
        </SEyebrow>
        <STitle style="A" className="mt-3 text-3xl md:text-4xl">
          {d.name}
        </STitle>
        <span aria-hidden className="mt-5 block h-px w-16 bg-[#B8924A]" />
      </div>

      {hasTop && (
        <div className="mt-8 grid gap-0 border border-[#B8924A]/35 bg-white/50 md:grid-cols-2 md:divide-x md:divide-[#B8924A]/35">
          {d.ingredients.length > 0 && (
            <div className="p-5 sm:p-8">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[#6F511C]">Thành phần</h3>
              <ul className="mt-4 grid gap-3">
                {d.ingredients.map((t) => (
                  <li key={t} className="flex gap-3 text-base leading-relaxed">
                    <span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rotate-45 bg-[#B8924A]" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {d.experience.length > 0 && (
            <div className="border-t border-[#B8924A]/35 p-5 sm:p-8 md:border-t-0">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-[#6F511C]">Trải nghiệm uống</h3>
              <ul className="mt-4 grid gap-3">
                {d.experience.map((t) => (
                  <li key={t} className="flex gap-3 text-base leading-relaxed">
                    <span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rotate-45 border border-[#B8924A]" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {d.brew && d.brew.steps.length > 0 && (
        <div className="mt-6 border border-[#B8924A]/50 bg-[#141D18] p-5 text-[#F4EFE4] sm:p-8">
          <h3 className="font-serif text-2xl font-medium">Pha trà chuẩn trong 3 bước</h3>
          <ol className="mt-5 grid gap-0 md:grid-cols-3 md:divide-x md:divide-[#B8924A]/35">
            {d.brew.steps.map((s, i) => (
              <li key={s.title} className="flex gap-4 border-t border-[#B8924A]/35 py-4 first:border-t-0 md:block md:border-t-0 md:px-5 md:py-0 md:first:pl-0">
                <span className="font-serif text-4xl font-medium leading-none text-[#B8924A]">{i + 1}</span>
                <div className="md:mt-3">
                  <p className="text-lg font-bold leading-snug">{s.title}</p>
                  <p className="mt-1 text-base leading-relaxed text-[#F4EFE4]/85">{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          {d.brew.note && <p className="mt-4 text-base text-[#B8924A]">{d.brew.note}</p>}
        </div>
      )}
    </StyledSection>
  );
}
