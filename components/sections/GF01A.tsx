import { BRAND } from './brand-data';
import { giftAnchors, giftCopy, giftPhoto } from './gf-data';
import { PhotoFrame, SectionLogo } from './kit';
import { SContact, SEyebrow, SLink, STitle, StyledSection } from './StyleKit';
import { muted } from './style-tokens';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'GF-01-A',
  name: 'Hero quà biếu A · hộp quà giữa khung chỉ mảnh, 2 CTA bên dưới (Style A: di sản sang trọng)',
  background: 'N4',
  logoVariant: 'color',
  needs: ['product.productSlug', 'gift.headline'],
};

export default function GF01A({ page, logoVariant }: SectionProps) {
  const photo = giftPhoto(page.product?.productSlug);
  const { headline, intro } = giftCopy(page);
  const a = giftAnchors(page.sections);
  return (
    <StyledSection code={spec.code} role={spec.background} style="A">
      <div className="flex justify-center">
        <SectionLogo background={spec.background} logoVariant={logoVariant} />
      </div>
      <div className="mx-auto mt-6 max-w-3xl border border-[#B8924A]/35 p-2 sm:p-3">
        <div className="border border-[#B8924A]/35 px-4 py-8 text-center sm:px-8 md:py-12">
          <SEyebrow style="A" tone="warm">
            Quà biếu · Dịp lễ, tiếp khách
          </SEyebrow>
          <STitle style="A" as="h1" className="mt-3 text-3xl md:text-5xl">
            {headline}
          </STitle>
          <span aria-hidden className="mx-auto mt-5 block h-px w-16 bg-[#B8924A]" />
          {intro && <p className={`mx-auto mt-5 max-w-xl text-lg leading-relaxed ${muted('A', 'warm')}`}>{intro}</p>}
          {photo && (
            <div className="mx-auto mt-8 max-w-sm border border-[#B8924A]/35 p-1.5">
              <PhotoFrame src={photo} alt={`${page.product?.name ?? BRAND.name} — hộp quà`} ratio="aspect-square" rounded="rounded-none" shadow={false} sizes="(min-width: 640px) 384px, 90vw" priority />
            </div>
          )}
          <div className="mx-auto mt-8 flex max-w-md flex-col gap-3">
            {a.quote ? (
              <>
                <SLink style="A" tone="warm" href={a.quote}>
                  Nhận báo giá
                </SLink>
                <SLink style="A" tone="warm" kind="ghost" href={a.specs ?? a.quote}>
                  Xem quy cách
                </SLink>
              </>
            ) : (
              <SContact style="A" tone="warm" />
            )}
          </div>
        </div>
      </div>
    </StyledSection>
  );
}
