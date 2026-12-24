import { BR_STAGES } from './br-data';
import { PhotoFrame, SectionLogo } from './kit';
import { LeafDecor, SEyebrow, STitle, StyledSection } from './StyleKit';
import { companyImage } from '@/lib/saleKit';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'BR-06-B',
  name: 'Vùng nguyên liệu B · 3 chặng Thu hái, Chế biến, Đóng gói kèm ảnh, chặng giữa nổi (Style B: mộc mạc nhiều lớp)',
  background: 'N2',
  logoVariant: 'color',
  needs: [],
};

export default function BR06B({ logoVariant }: SectionProps) {
  // Ảnh theo chặng. Chưa có ảnh tư liệu đóng gói riêng nên chặng này ẩn khung ảnh (không mượn ảnh khác).
  const images: Record<string, string | undefined> = {
    farm: companyImage('farm', 2),
    factory: companyImage('factory', 0),
    pack: undefined,
  };
  return (
    <StyledSection code={spec.code} role={spec.background} style="B">
      <LeafDecor className="left-0 top-0 h-28 w-28 -scale-x-100 text-[#3F7D48] opacity-20 md:h-40 md:w-40" />
      <div className="relative z-10">
        <div className="flex items-center gap-4">
          <SectionLogo background={spec.background} logoVariant={logoVariant} mark />
          <SEyebrow style="B" tone="light">
            Quy trình 3 chặng
          </SEyebrow>
        </div>
        <STitle style="B" className="mt-3 text-3xl md:text-4xl">
          Thu hái, chế biến, đóng gói
        </STitle>
        <ol className="mt-10 grid items-stretch gap-6 pb-4 md:grid-cols-3 md:gap-6">
          {BR_STAGES.map((s, i) => {
            const mid = i === 1;
            return (
              <li key={s.key} className={`flex flex-col overflow-hidden rounded-3xl bg-white ${mid ? 'shadow-2xl md:-mt-6' : 'shadow-lg'}`}>
                {images[s.key] ? (
                  <PhotoFrame src={images[s.key]} alt={s.title} ratio="aspect-[4/3]" rounded="rounded-none" shadow={false} sizes="(min-width: 768px) 33vw, 100vw" />
                ) : (
                  // Thiếu ảnh tư liệu của chặng: thay bằng dải số chặng sạch, thẻ vẫn cân với hai thẻ còn lại (không phải ảnh giả).
                  <div aria-hidden className="sty-num flex aspect-[4/3] items-center justify-center bg-[#3F7D48] font-serif text-6xl font-semibold text-white/90">
                    0{i + 1}
                  </div>
                )}
                <div className="p-5">
                  <span className="inline-flex min-h-[28px] items-center rounded-full bg-[#3F7D48] px-3 text-sm font-bold text-white">Chặng {i + 1}</span>
                  <h3 className="mt-3 font-serif text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[#222521]/75">{s.desc}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </StyledSection>
  );
}
