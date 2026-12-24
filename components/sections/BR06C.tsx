import { BRAND_FACTS } from './brand-data';
import { PhotoFrame, SectionLogo } from './kit';
import { LineIcon, SEyebrow, STitle, StyledSection, type IconName } from './StyleKit';
import { companyImage } from '@/lib/saleKit';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'BR-06-C',
  name: 'Vùng nguyên liệu C · ảnh vùng trồng lớn, thanh thông số năng lực ở chân ảnh (Style C: nông trại & e-commerce)',
  background: 'N2',
  logoVariant: 'color',
  needs: [],
};

export default function BR06C({ logoVariant }: SectionProps) {
  const farm = companyImage('farm', 3);
  const bar: Array<{ value: string; label: string; icon: IconName }> = [
    { value: '20+', label: 'Vùng trồng VietGAP', icon: 'leaf' },
    { value: BRAND_FACTS.iso, label: 'Xưởng sản xuất', icon: 'shield' },
    { value: BRAND_FACTS.span, label: 'Gắn bó với nghề trà', icon: 'calendar' },
  ];
  return (
    <StyledSection code={spec.code} role={spec.background} style="C">
      <div className="flex items-center gap-4">
        <SectionLogo background={spec.background} logoVariant={logoVariant} mark />
        <SEyebrow style="C" tone="light">
          Vùng nguyên liệu
        </SEyebrow>
      </div>
      <STitle style="C" className="mt-3 text-3xl md:text-4xl">
        Vùng chè Thái Nguyên, nơi bắt đầu mỗi gói trà
      </STitle>
      <div className="mt-8">
        <PhotoFrame src={farm} alt="Vùng trồng chè Thái Nguyên" ratio="aspect-[4/3] md:aspect-[16/8]" rounded="rounded-xl" shadow={false} sizes="(min-width: 1152px) 1100px, 100vw" />
        <dl className={`relative z-10 grid gap-3 px-3 sm:grid-cols-3 sm:px-6 ${farm ? '-mt-6' : ''}`}>
          {bar.map((b) => (
            <div key={b.label} className="flex items-center gap-3 rounded-xl border border-[#E2E8DF] bg-white p-4 shadow-sm">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#2E6F40]/10 text-[#2E6F40]">
                <LineIcon name={b.icon} />
              </span>
              <div className="min-w-0">
                <dd className="sty-num break-words text-lg font-bold leading-tight text-[#2E6F40]">{b.value}</dd>
                <dt className="text-sm leading-snug text-[#1B2A20]/75">{b.label}</dt>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </StyledSection>
  );
}
