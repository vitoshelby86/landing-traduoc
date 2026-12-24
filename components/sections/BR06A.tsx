import { BRAND_FACTS } from './brand-data';
import { PhotoFrame, SectionLogo } from './kit';
import { SEyebrow, STitle, StyledSection } from './StyleKit';
import { companyImage } from '@/lib/saleKit';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'BR-06-A',
  name: 'Vùng nguyên liệu A · 2 con số lớn + lưới ảnh tư liệu trong khung chỉ mảnh (Style A: di sản sang trọng)',
  background: 'N2',
  logoVariant: 'color',
  needs: [],
};

export default function BR06A({ logoVariant }: SectionProps) {
  // Chỉ ảnh tư liệu vùng trồng/xưởng; slot thiếu thì ẩn, không dùng ảnh SKU.
  const photos = [
    { src: companyImage('farm', 1), alt: 'Vùng trồng chè Thái Nguyên của Trà Dược Việt Nam' },
    { src: companyImage('farm', 2), alt: 'Vùng trồng chè Thái Nguyên của Trà Dược Việt Nam' },
    { src: companyImage('factory', 0), alt: 'Xưởng sản xuất Trà Dược Việt Nam' },
    { src: companyImage('factory', 1), alt: 'Xưởng sản xuất Trà Dược Việt Nam' },
  ].filter((p): p is { src: string; alt: string } => Boolean(p.src));

  return (
    <StyledSection code={spec.code} role={spec.background} style="A">
      <div className="mx-auto max-w-3xl text-center">
        <div className="flex justify-center">
          <SectionLogo background={spec.background} logoVariant={logoVariant} mark />
        </div>
        <div className="mt-4">
          <SEyebrow style="A" tone="light">
            Vùng nguyên liệu & năng lực
          </SEyebrow>
        </div>
        <STitle style="A" className="mt-3 text-3xl md:text-4xl">
          Từ vùng chè Thái Nguyên đến từng gói trà
        </STitle>
        <span aria-hidden className="mx-auto mt-5 block h-px w-16 bg-[#B8924A]" />
      </div>
      <dl className="mx-auto mt-10 grid max-w-4xl border-y border-[#B8924A]/35 sm:grid-cols-2 sm:divide-x sm:divide-[#B8924A]/35">
        <div className="px-4 py-8 text-center">
          <dd className="sty-num font-serif text-6xl font-medium leading-none text-[#6F511C] md:text-7xl">20+</dd>
          <dt className="mt-3 text-base font-semibold">Vùng trồng đạt chuẩn VietGAP</dt>
        </div>
        <div className="border-t border-[#B8924A]/35 px-4 py-8 text-center sm:border-t-0">
          <dd className="sty-num font-serif text-4xl font-medium leading-none text-[#6F511C] md:text-5xl">{BRAND_FACTS.iso}</dd>
          <dt className="mt-3 text-base font-semibold">Chứng nhận an toàn thực phẩm của xưởng</dt>
        </div>
      </dl>
      {photos.length > 0 && (
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {photos.map((p) => (
            <li key={p.src} className="border border-[#B8924A]/35 p-1.5">
              <PhotoFrame src={p.src} alt={p.alt} ratio="aspect-square" rounded="rounded-none" shadow={false} sizes="(min-width: 768px) 25vw, 50vw" />
            </li>
          ))}
        </ul>
      )}
    </StyledSection>
  );
}
