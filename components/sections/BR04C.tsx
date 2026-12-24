import Image from 'next/image';
import { companyImage } from '@/lib/saleKit';
import { BRAND_FACTS, BRAND_TIMELINE } from './brand-data';
import { SectionLogo } from './kit';
import { StyledSection } from './StyleKit';
import type { SectionProps, SectionSpec } from './types';

export const spec: SectionSpec = {
  code: 'BR-04-C',
  name: 'Lịch sử C · ảnh vùng trồng 50% trái + panel xanh đặc 50% phải chứa các mốc năm (Style C: nông trại & e-commerce)',
  background: 'N1',
  logoVariant: 'white',
  needs: [],
};

export default function BR04C({ logoVariant }: SectionProps) {
  // Thiếu ảnh thì ẩn khung ảnh, panel xanh vẫn đứng một mình (không lấy ảnh khác thay thế).
  const farm = companyImage('farm', 0);
  return (
    <StyledSection code={spec.code} role={spec.background} style="C" bare>
      <div className={farm ? 'grid md:grid-cols-2' : 'grid'}>
        {farm && (
          <div className="photo-frame photo-tone relative min-h-[280px] overflow-hidden md:min-h-[480px]">
            <Image
              src={farm}
              alt="Vùng trồng chè của Trà Dược Việt Nam"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        )}
        <div className="bg-[#2E6F40] px-5 py-12 text-white sm:px-10 md:px-12 md:py-16">
          <div className="flex items-center gap-4">
            <SectionLogo background={spec.background} logoVariant={logoVariant} mark />
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-[#BFE58A]">{BRAND_FACTS.span}</p>
          </div>
          <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">Hành trình của Trà Dược Việt Nam</h2>
          <ol className="mt-8 grid gap-3">
            {BRAND_TIMELINE.map((m) => {
              const hi = 'highlight' in m && m.highlight;
              return (
                <li
                  key={m.year}
                  className={`grid grid-cols-[auto_1fr] items-center gap-x-5 rounded-xl border p-4 sm:gap-x-8 sm:p-5 ${
                    hi ? 'border-[#BFE58A] bg-white/15' : 'border-white/25 bg-white/5'
                  }`}
                >
                  <p className="text-4xl font-bold leading-none tracking-tight text-white sm:text-5xl md:text-6xl">{m.year}</p>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold leading-snug">{m.title}</h3>
                    <p className="mt-1 text-base leading-relaxed text-white/85">{m.desc}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </StyledSection>
  );
}
