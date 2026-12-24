import Image from 'next/image';
import { BRAND } from './brand-data';
import { BR_TAGLINE } from './br-data';
import { SectionLogo } from './kit';
import { SEyebrow, STitle, StyledSection } from './StyleKit';
import { btn } from './style-tokens';
import { companyImage } from '@/lib/saleKit';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'BR-01-A',
  name: 'Hero thương hiệu A · ảnh vùng trà phủ nền tối, nội dung giữa (Style A: di sản sang trọng)',
  background: 'N3',
  logoVariant: 'white',
  needs: [],
};

export default function BR01A({ logoVariant }: SectionProps) {
  const farm = companyImage('farm', 0); // thiếu ảnh thì chỉ còn nền tối
  return (
    <StyledSection code={spec.code} role={spec.background} style="A" bare>
      {farm && (
        <>
          <Image src={farm} alt="Vùng trồng chè Thái Nguyên của Trà Dược Việt Nam" fill priority sizes="100vw" className="object-cover" />
          <div aria-hidden className="absolute inset-0 bg-[#141D18]/80" />
        </>
      )}
      <div className="relative mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 md:py-20">
        <div className="border border-[#B8924A]/35 p-2 sm:p-3">
          <div className="flex min-h-[min(560px,100svh)] flex-col items-center justify-center border border-[#B8924A]/35 px-5 py-12 text-center md:py-16">
            <SectionLogo background={spec.background} logoVariant={logoVariant} />
            <div className="mt-6">
              <SEyebrow style="A" tone="dark">
                Thái Nguyên · Trà sạch
              </SEyebrow>
            </div>
            <STitle style="A" as="h1" className="mt-3 text-4xl md:text-6xl">
              {BRAND.name}
            </STitle>
            <span aria-hidden className="mt-5 block h-px w-16 bg-[#B8924A]" />
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#F4EFE4]/90">{BR_TAGLINE}</p>
            <div className="mt-8 flex w-full max-w-2xl flex-col gap-3 sm:flex-row sm:justify-center">
              <a href={BRAND.hotlineTel} className={`${btn('A', 'dark', 'primary')} whitespace-nowrap sm:flex-1 sm:px-8`}>
                Gọi Hotline {BRAND.hotline}
              </a>
              <a
                href={BRAND.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btn('A', 'dark', 'ghost')} whitespace-nowrap sm:flex-1 sm:px-8`}
              >
                Zalo Trà Dược Việt Nam
              </a>
            </div>
            <a
              href={BRAND.websiteUrl}
              className="mt-5 text-base tracking-wide text-[#F4EFE4]/85 underline decoration-[#B8924A] decoration-1 underline-offset-4 hover:text-white"
            >
              {BRAND.website}
            </a>
          </div>
        </div>
      </div>
    </StyledSection>
  );
}
