import { LotCard, StepBadge } from './TrParts';
import { LeafDecor, SEyebrow, STitle, StyledSection } from './StyleKit';
import { traceData } from './tr-data';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'TR-01-B',
  name: 'Truy xuất B · desktop 2 cột: thẻ mã lô và QR dính bên trái, 8 bước mở rộng bên phải (Style B: mộc mạc nhiều lớp)',
  background: 'N3',
  logoVariant: 'white',
  needs: ['trace.steps'],
};

export default function TR01B({ page }: SectionProps) {
  const t = traceData(page);
  if (t.steps.length === 0) return null;
  return (
    <StyledSection code={spec.code} role={spec.background} style="B">
      <LeafDecor className="right-0 top-0 h-36 w-36 text-[#9BCB7B] opacity-15" />
      <div className="relative z-10 lg:grid lg:grid-cols-2 lg:items-start lg:gap-12">
        <div className="lg:sticky lg:top-24">
          <SEyebrow style="B" tone="dark">
            Quy trình chung
          </SEyebrow>
          <STitle style="B" className="mt-3 text-3xl md:text-4xl">
            8 bước chuẩn hóa chung cho sản phẩm
          </STitle>
          {t.qrImage && (
            <LotCard style="B" lotCode={t.lotCode} qrImage={t.qrImage} verifyUrl={t.verifyUrl} className="mx-auto mt-6 max-w-xl shadow-2xl lg:mx-0" />
          )}
        </div>
        <div>
          <h3 className="mx-auto mt-10 max-w-xl text-sm font-bold uppercase tracking-[0.14em] text-[#9BCB7B] lg:mx-0 lg:mt-0">8 bước truy xuất</h3>
          <div className="mx-auto mt-3 grid max-w-xl gap-2 lg:mx-0">
            {t.steps.map((s) => (
              <details key={s.step} className="group rounded-3xl bg-white/10">
                <summary className="flex min-h-[52px] cursor-pointer list-none items-center gap-3 rounded-3xl px-4 py-2 [&::-webkit-details-marker]:hidden">
                  <StepBadge n={s.step} style="B" />
                  <span className="min-w-0 flex-1 text-base font-bold leading-snug">{s.title}</span>
                  <span aria-hidden className="shrink-0 text-xl text-[#9BCB7B] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                {s.detail && <p className="px-4 pb-4 pl-[4.25rem] text-base leading-relaxed text-white/80">{s.detail}</p>}
              </details>
            ))}
          </div>
        </div>
      </div>
    </StyledSection>
  );
}
