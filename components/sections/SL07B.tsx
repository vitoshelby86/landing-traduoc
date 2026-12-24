import { PhotoFrame } from './kit';
import { OfferList, PickButton, PolicyStrip, PriceLine } from './Sl07Parts';
import { LeafDecor, SEyebrow, STitle, StyledSection } from './StyleKit';
import { sl07Data } from './sl07-data';
import type { PurposeId, SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'SL-07-B',
  name: 'Combo & chính sách B · chọn nhanh theo mục đích, đầu cột xanh đặc + thẻ chồng lớp (Style B: mộc mạc nhiều lớp)',
  background: 'N4',
  needs: ['product.variants[purpose]'],
};

const PURPOSES: Array<{ id: PurposeId; title: string; hint: string }> = [
  { id: 'trial', title: 'Uống thử', hint: 'Làm quen hương vị trước khi lấy nhiều.' },
  { id: 'daily', title: 'Uống hàng ngày', hint: 'Dùng đều trong gia đình hoặc văn phòng.' },
  { id: 'gift', title: 'Biếu tặng', hint: 'Hộp quà gọn đẹp cho người thân, đối tác.' },
];

const COLS: Record<number, string> = { 1: 'md:grid-cols-1 md:max-w-md', 2: 'md:grid-cols-2', 3: 'md:grid-cols-3' };

/** Bảng chọn nhanh: khách tự khớp nhu cầu rồi chọn gói. Chỉ hiện cột mục đích có quy cách gắn nhãn. */
export default function SL07B({ page }: SectionProps) {
  const d = sl07Data(page);
  if (!d) return null;
  const cols = PURPOSES.map((p) => ({ ...p, items: d.items.filter((i) => i.purpose === p.id) })).filter((c) => c.items.length > 0);
  if (cols.length === 0) return null;

  return (
    <StyledSection code={spec.code} role={spec.background} style="B">
      <LeafDecor className="right-0 top-0 h-32 w-32 text-[#3F7D48] opacity-20 md:h-44 md:w-44" />
      <div className="relative z-10">
        <SEyebrow style="B" tone="warm">
          Chọn nhanh
        </SEyebrow>
        <STitle style="B" className="mt-3 text-3xl md:text-4xl">
          Bạn mua trà để làm gì?
        </STitle>
        <div className={`mt-10 grid gap-6 ${COLS[cols.length]}`}>
          {cols.map((c) => (
            <section key={c.id} aria-label={c.title} className="flex flex-col overflow-hidden rounded-3xl bg-[#3F7D48] text-white shadow-lg">
              <div className="px-5 pb-12 pt-5">
                <h3 className="font-serif text-2xl font-semibold">{c.title}</h3>
                <p className="mt-1 text-base text-white/90">{c.hint}</p>
              </div>
              <ul className="-mt-8 grid flex-1 gap-3 px-3 pb-3">
                {c.items.map((v) => (
                  <li key={v.id} className="rounded-2xl bg-white p-3 text-[#222521] shadow-2xl">
                    <PhotoFrame src={v.image} alt={`${d.productName} — ${v.label}`} ratio="aspect-[3/2]" rounded="rounded-xl" shadow={false} sizes="(min-width: 768px) 320px, 100vw" />
                    <p className="mt-3 text-base font-bold leading-snug">{v.label}</p>
                    <PriceLine item={v} style="B" tone="warm" />
                    <div className="mt-3">
                      <PickButton anchor={d.anchor} id={v.id} label={`Chọn ${c.title.toLowerCase()}`} ghost style="B" tone="warm" />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <OfferList offers={d.offers} style="B" tone="warm" />
        <PolicyStrip style="B" />
      </div>
    </StyledSection>
  );
}
