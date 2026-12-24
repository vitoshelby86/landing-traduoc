import Image from 'next/image';
import { BRAND, VAT_NOTE } from './brand-data';
import { giftAnchors, giftCopy, giftPhoto } from './gf-data';
import { SectionLogo } from './kit';
import { LineIcon, SContact, SEyebrow, SLink, STitle, StyledSection } from './StyleKit';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'GF-01-C',
  name: 'Hero quà biếu C · ảnh hộp quà tràn khung trên, thẻ nội dung nổi bên dưới, CTA nổi (Style C: nông trại & e-commerce)',
  background: 'N4',
  logoVariant: 'color',
  needs: ['product.productSlug', 'gift.headline'],
};

export default function GF01C({ page, logoVariant }: SectionProps) {
  const photo = giftPhoto(page.product?.productSlug);
  const { headline, intro } = giftCopy(page);
  const a = giftAnchors(page.sections);
  return (
    <StyledSection code={spec.code} role={spec.background} style="C" bare>
      <div className="mx-auto flex max-w-6xl justify-center px-4 pt-6 sm:px-6 lg:px-8">
        <SectionLogo background={spec.background} logoVariant={logoVariant} />
      </div>
      {/* Ảnh tràn hết bề ngang section; thẻ nội dung đè lên mép dưới ảnh. */}
      {photo && (
        <div className="relative mt-4 aspect-[4/3] w-full bg-white md:aspect-[16/7]">
          <Image src={photo} alt={`${page.product?.name ?? BRAND.name} — hộp quà`} fill priority sizes="100vw" className="object-contain" />
        </div>
      )}
      <div className={`relative mx-auto max-w-3xl px-4 pb-12 sm:px-6 md:pb-16 ${photo ? '-mt-10 md:-mt-14' : 'mt-6'}`}>
        <div className="rounded-xl border border-[#E2E8DF] bg-white p-6 shadow-lg md:p-10">
          <SEyebrow style="C" tone="warm">
            Quà biếu doanh nghiệp
          </SEyebrow>
          <STitle style="C" as="h1" className="mt-3 text-3xl md:text-4xl">
            {headline}
          </STitle>
          {intro && <p className="mt-3 text-base leading-relaxed text-[#1B2A20]/75 md:text-lg">{intro}</p>}
          <p className="mt-4 flex items-start gap-2 text-sm text-[#1B2A20]/75">
            <LineIcon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-[#2E6F40]" />
            <span className="first-letter:uppercase">{VAT_NOTE}.</span>
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            {a.quote ? (
              <>
                <SLink style="C" tone="light" href={a.quote}>
                  Nhận báo giá
                </SLink>
                <SLink style="C" tone="light" kind="ghost" href={a.specs ?? a.quote}>
                  Xem quy cách
                </SLink>
              </>
            ) : (
              <SContact style="C" tone="light" />
            )}
          </div>
        </div>
      </div>
    </StyledSection>
  );
}
