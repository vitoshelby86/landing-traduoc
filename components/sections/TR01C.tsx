import { LotCard, StepBadge } from './TrParts';
import { LineIcon, StyledSection } from './StyleKit';
import { card } from './style-tokens';
import { traceData } from './tr-data';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'TR-01-C',
  name: 'Truy xuất C · cột trái 8 bước trên nền tối đặc, cột phải khối QR sạch trên xanh đặc (Style C: nông trại & e-commerce)',
  background: 'N3',
  logoVariant: 'white',
  needs: ['trace.steps'],
};

export default function TR01C({ page }: SectionProps) {
  const t = traceData(page);
  if (t.steps.length === 0) return null;
  const stages = [
    { title: 'Vùng trồng & Thu hái', range: 'Bước 1–4', icon: 'leaf' as const, steps: t.steps.filter((s) => s.step <= 4) },
    { title: 'Chế biến & Đóng gói', range: 'Bước 5–8', icon: 'factory' as const, steps: t.steps.filter((s) => s.step > 4) },
  ].filter((g) => g.steps.length > 0);
  return (
    <StyledSection code={spec.code} role={spec.background} style="C" bare>
      <div className="grid md:grid-cols-2">
        <div className="bg-[#16241B] px-5 py-12 text-white sm:px-10 md:px-12 md:py-16">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#6BA342]">Truy xuất minh bạch</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">Truy xuất nguồn gốc 8 bước</h2>
          <div className="mt-8 grid gap-5">
            {stages.map((g) => (
              <section key={g.title} aria-label={g.title} className={`p-5 sm:p-6 ${card('C', 'dark')}`}>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#6BA342]/15 text-[#6BA342]">
                    <LineIcon name={g.icon} />
                  </span>
                  <div>
                    <p className="sty-num text-sm font-bold uppercase tracking-[0.14em] text-[#6BA342]">{g.range}</p>
                    <h3 className="text-xl font-bold leading-tight">{g.title}</h3>
                  </div>
                </div>
                <ol className="mt-5 grid gap-4">
                  {g.steps.map((s) => (
                    <li key={s.step} className="flex gap-3">
                      <StepBadge n={s.step} style="C" />
                      <div className="min-w-0">
                        <h4 className="text-base font-bold leading-snug">{s.title}</h4>
                        {s.detail && <p className="mt-1 text-base leading-relaxed text-white/80">{s.detail}</p>}
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
        </div>
        <div className="flex items-center bg-[#2E6F40] px-5 py-12 text-white sm:px-10 md:px-12 md:py-16">
          <LotCard style="C" lotCode={t.lotCode} qrImage={t.qrImage} verifyUrl={t.verifyUrl} className="mx-auto w-full max-w-md" />
        </div>
      </div>
    </StyledSection>
  );
}
