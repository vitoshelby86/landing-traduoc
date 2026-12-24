import { LeafIcon, PhotoFrame } from './kit';
import { buildSkuOptions } from './sku-options';
import { LeafDecor, SEyebrow, STitle, StyledSection } from './StyleKit';
import { sl04Data } from './sl04-data';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'SL-04-B',
  name: 'Thành phần & cách pha B · sản phẩm ở giữa, 3 điểm mạnh trái và 3 điểm mạnh phải, thanh tóm tắt xanh đặc (Style B: mộc mạc nhiều lớp)',
  background: 'N2',
  needs: ['product.experience', 'product.ingredients', 'product.brew'],
};

const Point = ({ text, align }: { text: string; align: 'left' | 'right' }) => (
  <li className={`flex items-start gap-3 rounded-2xl bg-white p-4 shadow-lg ${align === 'right' ? 'md:flex-row-reverse md:text-right' : ''}`}>
    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#3F7D48] text-white">
      <LeafIcon />
    </span>
    <span className="text-base font-medium leading-relaxed">{text}</span>
  </li>
);

export default function SL04B({ page }: SectionProps) {
  const d = sl04Data(page);
  if (!d) return null;
  // Ảnh giữa: đúng SKU của quy cách khuyên dùng (hoặc đầu tiên); thiếu ảnh thì ẩn khung, bố cục còn hai cột điểm mạnh.
  const options = page.product ? buildSkuOptions(page.product) : [];
  const pick = options.find((o) => o.recommended && o.images[0]) ?? options.find((o) => o.images[0]);
  const photo = pick?.images[0];
  const points = [...d.experience, ...d.ingredients].slice(0, 6);
  const left = points.slice(0, 3);
  const right = points.slice(3, 6);
  const quick = [
    { label: 'Nhiệt độ', value: d.brew?.temperature },
    { label: 'Lượng trà', value: d.brew?.amount },
    { label: 'Thời gian hãm', value: d.brew?.time },
  ].filter((q): q is { label: string; value: string } => Boolean(q.value));
  const hasBar = quick.length > 0;

  return (
    <StyledSection code={spec.code} role={spec.background} style="B" bare>
      <LeafDecor className="left-2 top-2 h-28 w-28 -scale-x-100 text-[#3F7D48] opacity-20 md:h-40 md:w-40" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-12 sm:px-6 md:pt-16 lg:px-8">
        <div className="max-w-2xl">
          <SEyebrow style="B" tone="light2">
            Trải nghiệm uống
          </SEyebrow>
          <STitle style="B" className="mt-3 text-3xl md:text-4xl">
            {d.name}
          </STitle>
        </div>
        <div className={`mt-8 grid items-start gap-5 ${photo && right.length > 0 ? 'md:grid-cols-[1fr_minmax(0,320px)_1fr] md:gap-6' : 'md:grid-cols-2'} ${hasBar ? '' : 'pb-12 md:pb-16'}`}>
          {photo && (
            <div className={`order-first overflow-hidden rounded-3xl shadow-2xl md:order-none md:col-start-2 md:row-start-1 ${hasBar ? '-mb-10 md:-mb-14' : ''}`}>
              <PhotoFrame src={photo} alt={`${d.name} — ${pick?.label ?? ''}`} ratio="aspect-[4/5]" rounded="rounded-3xl" shadow={false} fit="cover" sizes="320px" />
            </div>
          )}
          {left.length > 0 && (
            <ul className={`grid gap-3 ${photo && right.length > 0 ? 'md:col-start-1 md:row-start-1' : ''}`}>
              {left.map((t) => (
                <Point key={t} text={t} align="left" />
              ))}
            </ul>
          )}
          {right.length > 0 && (
            <ul className={`grid gap-3 ${photo ? 'md:col-start-3 md:row-start-1' : ''}`}>
              {right.map((t) => (
                <Point key={t} text={t} align="right" />
              ))}
            </ul>
          )}
        </div>
      </div>
      {hasBar && (
        <div className={`relative bg-[#3F7D48] pb-8 text-white ${photo ? 'pt-16 md:pt-20' : 'mt-8 pt-8'}`}>
          <dl className="mx-auto grid max-w-3xl grid-cols-3 divide-x divide-white/30 px-4 sm:px-6">
            {quick.map((q) => (
              <div key={q.label} className="px-2 text-center sm:px-5">
                <dt className="text-xs font-bold uppercase tracking-[0.1em] text-white/90">{q.label}</dt>
                <dd className="mt-1 text-sm font-semibold leading-snug sm:text-lg">{q.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </StyledSection>
  );
}
