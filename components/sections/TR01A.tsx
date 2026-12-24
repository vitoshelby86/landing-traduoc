import Image from 'next/image';
import { LotCard, StepBadge, stepLine } from './TrParts';
import { SEyebrow, STitle, StyledSection } from './StyleKit';
import { traceData } from './tr-data';
import { productImage } from '@/lib/saleKit';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'TR-01-A',
  name: 'Truy xuất A · 8 bước đánh số gọn + thẻ mã lô và QR riêng bên cạnh (Style A: di sản sang trọng)',
  background: 'N3',
  logoVariant: 'white',
  needs: ['trace.steps'],
};

export default function TR01A({ page }: SectionProps) {
  const t = traceData(page);
  if (t.steps.length === 0) return null;
  const cert = page.product ? productImage(page.product.productSlug, ['cert']) : undefined;
  return (
    <StyledSection code={spec.code} role={spec.background} style="A">
      <SEyebrow style="A" tone="dark">
        Truy xuất minh bạch
      </SEyebrow>
      <STitle style="A" className="mt-3 text-3xl md:text-4xl">
        Truy xuất nguồn gốc 8 bước
      </STitle>
      <span aria-hidden className="mt-5 block h-px w-16 bg-[#B8924A]" />
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-5 lg:gap-14">
        <ol className="grid gap-0 lg:col-span-3">
          {t.steps.map((s) => (
            <li key={s.step} className={`flex gap-4 py-4 first:pt-0 last:border-b-0 ${stepLine('A')}`}>
              <StepBadge n={s.step} style="A" />
              <div className="min-w-0">
                <h3 className="font-serif text-lg font-medium leading-snug">{s.title}</h3>
                {s.detail && <p className="mt-1 text-base leading-relaxed text-[#F4EFE4]/80">{s.detail}</p>}
              </div>
            </li>
          ))}
        </ol>
        <div className="grid gap-5 lg:col-span-2 lg:sticky lg:top-6">
          <LotCard style="A" lotCode={t.lotCode} qrImage={t.qrImage} verifyUrl={t.verifyUrl} />
          {cert && (
            <figure>
              <div className="photo-frame relative aspect-[3/4] w-full overflow-hidden rounded-sm border border-[#B8924A]/35 bg-[#F7F3EB] p-1.5">
                <Image src={cert} alt="Phiếu kiểm nghiệm và chứng nhận của sản phẩm" fill sizes="(min-width: 1024px) 400px, 100vw" className="object-contain" />
              </div>
              <figcaption className="mt-2 text-center text-sm text-[#F4EFE4]/75">Chứng nhận / phiếu kiểm nghiệm</figcaption>
            </figure>
          )}
        </div>
      </div>
    </StyledSection>
  );
}
