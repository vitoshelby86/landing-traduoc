import { BRAND, VAT_NOTE } from './brand-data';
import { giftAnchors, giftCopy, giftPhoto } from './gf-data';
import { PhotoFrame, SectionLogo } from './kit';
import { LeafDecor, SContact, SEyebrow, SLink, STitle, StyledSection } from './StyleKit';
import { muted } from './style-tokens';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'GF-01-B',
  name: 'Hero quà biếu B · lệch nhịp: tiêu đề + lời chúc bên trái, hộp quà lớn bên phải đè lên dải xanh (Style B: mộc mạc nhiều lớp)',
  background: 'N4',
  logoVariant: 'color',
  needs: ['product.productSlug', 'gift.headline'],
};

export default function GF01B({ page, logoVariant }: SectionProps) {
  const photo = giftPhoto(page.product?.productSlug);
  const { headline, intro } = giftCopy(page);
  const a = giftAnchors(page.sections);
  return (
    <StyledSection code={spec.code} role={spec.background} style="B" bare>
      <LeafDecor className="left-2 top-2 h-24 w-24 -scale-x-100 text-[#3F7D48] opacity-20 md:h-40 md:w-40" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6 md:pt-14 lg:px-8">
        <SectionLogo background={spec.background} logoVariant={logoVariant} />
        <div className={`mt-8 grid items-center gap-8 md:mt-10 ${photo ? 'md:grid-cols-12 md:gap-10' : ''}`}>
          <div className={photo ? 'md:col-span-5' : ''}>
            <SEyebrow style="B" tone="warm">
              Quà biếu doanh nghiệp
            </SEyebrow>
            <STitle style="B" as="h1" className="mt-3 text-4xl md:text-5xl">
              {headline}
            </STitle>
            {intro && <p className={`mt-4 border-l-4 border-[#3F7D48] pl-4 text-lg leading-relaxed ${muted('B', 'warm')}`}>{intro}</p>}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {a.quote ? (
                <>
                  <SLink style="B" tone="warm" href={a.quote}>
                    Nhận báo giá
                  </SLink>
                  <SLink style="B" tone="warm" kind="ghost" href={BRAND.zaloUrl} external>
                    Zalo Trà Dược Việt Nam
                  </SLink>
                </>
              ) : (
                <SContact style="B" tone="warm" />
              )}
            </div>
          </div>
          {photo && (
            <div className="relative z-10 -mb-10 overflow-hidden rounded-3xl shadow-2xl md:col-span-7 md:-mb-16">
              <PhotoFrame src={photo} alt={`${page.product?.name ?? BRAND.name} — hộp quà`} ratio="aspect-[4/5] md:aspect-[5/4]" rounded="rounded-3xl" shadow={false} sizes="(min-width: 768px) 55vw, 100vw" priority />
            </div>
          )}
        </div>
      </div>
      <div className={`relative bg-[#3F7D48] px-4 pb-6 text-white sm:px-6 ${photo ? 'pt-14 md:pt-20' : 'mt-8 pt-6'}`}>
        <p className="mx-auto max-w-6xl text-base font-medium first-letter:uppercase md:text-lg">{VAT_NOTE}.</p>
      </div>
    </StyledSection>
  );
}
