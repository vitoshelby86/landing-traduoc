import { sl04Data } from './sl04-data';
import Sl04Tabs from './Sl04Tabs';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'SL-04-C',
  name: 'Thành phần & cách pha C · chuyển tab gọn, lưới thẻ sắc nét (Style C: nông trại & e-commerce)',
  background: 'N2',
  needs: ['product.ingredients', 'product.experience', 'product.brew'],
};

export default function SL04C({ page }: SectionProps) {
  const d = sl04Data(page);
  if (!d) return null;
  return <Sl04Tabs code={spec.code} background={spec.background} data={d} />;
}
