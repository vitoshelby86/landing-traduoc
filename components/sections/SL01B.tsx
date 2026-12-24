import { buildSkuOptions } from './sku-options';
import { adsSafeText, cleanList, cleanText, formAnchor } from './kit';
import { HeroB } from './Sl01Views';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'SL-01-B',
  name: 'Hero sản phẩm B · dẫn nhu cầu, ảnh giữa, CTA gọn (Style B)',
  background: 'N1',
  logoVariant: 'color',
  needs: ['product.name', 'product.variants'],
};

export default function Sl01Wrapper({ page, logoVariant }: SectionProps) {
  const p = page.product;
  if (!p) return null;
  return (
    <HeroB
      code={spec.code}
      background={spec.background}
      logoVariant={logoVariant}
      name={adsSafeText(p.name)}
      tagline={cleanText(p.tagline)}
      highlights={cleanList(p.highlights).slice(0, 4)}
      options={buildSkuOptions(p)}
      anchor={formAnchor(page.sections)}
    />
  );
}
