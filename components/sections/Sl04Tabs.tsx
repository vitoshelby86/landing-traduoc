'use client';

import { useId, useState } from 'react';
import { LineIcon, SEyebrow, STitle, StyledSection } from './StyleKit';
import type { Sl04Data } from './sl04-data';
import type { BackgroundRole, SectionCode } from './types';

/** C (Style C): hai tab gọn cho mobile: "Thành phần & Hương vị" / "Cách pha chuẩn", nội dung trong lưới thẻ sắc nét. */
export default function Sl04Tabs({ code, background, data }: { code: SectionCode; background: BackgroundRole; data: Sl04Data }) {
  const hasTaste = data.ingredients.length > 0 || data.experience.length > 0;
  const hasBrew = Boolean(data.brew && data.brew.steps.length > 0);
  const tabs = [hasTaste && 'taste', hasBrew && 'brew'].filter((t): t is 'taste' | 'brew' => Boolean(t));
  const [tab, setTab] = useState<'taste' | 'brew'>(tabs[0] ?? 'taste');
  const uid = useId();
  const labels = { taste: 'Thành phần & Hương vị', brew: 'Cách pha chuẩn' } as const;

  return (
    <StyledSection code={code} role={background} style="C">
      <SEyebrow style="C" tone="light2">
        Thông tin trà
      </SEyebrow>
      <STitle style="C" className="mt-3 text-3xl md:text-4xl">
        {data.name}
      </STitle>

      {tabs.length > 1 && (
        <div role="tablist" aria-label="Thông tin trà" className="mt-6 grid grid-cols-2 gap-1 rounded-xl border border-[#E2E8DF] bg-white p-1 md:inline-grid">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              id={`${uid}-${t}-tab`}
              aria-selected={tab === t}
              aria-controls={`${uid}-${t}-panel`}
              onClick={() => setTab(t)}
              className={`min-h-[44px] rounded-lg px-3 text-base font-semibold md:px-6 ${tab === t ? 'bg-[#2E6F40] text-white' : 'text-[#1B2A20]'}`}
            >
              {labels[t]}
            </button>
          ))}
        </div>
      )}

      {tab === 'taste' && hasTaste && (
        <div role="tabpanel" id={`${uid}-taste-panel`} aria-labelledby={`${uid}-taste-tab`} className="mt-6 grid gap-4 md:grid-cols-2">
          {data.ingredients.length > 0 && (
            <div className="rounded-xl border border-[#E2E8DF] bg-white p-5">
              <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#2E6F40]">Thành phần</h3>
              <ul className="mt-3 grid gap-3">
                {data.ingredients.map((t) => (
                  <li key={t} className="flex gap-3 text-base leading-relaxed">
                    <LineIcon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-[#2E6F40]" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {data.experience.length > 0 && (
            <div className="rounded-xl border border-[#E2E8DF] bg-white p-5">
              <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#2E6F40]">Hương vị</h3>
              <ul className="mt-3 grid gap-3">
                {data.experience.map((t) => (
                  <li key={t} className="flex gap-3 text-base leading-relaxed">
                    <LineIcon name="leaf" className="mt-0.5 h-5 w-5 shrink-0 text-[#6BA342]" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {tab === 'brew' && hasBrew && data.brew && (
        <div role="tabpanel" id={`${uid}-brew-panel`} aria-labelledby={`${uid}-brew-tab`} className="mt-6 rounded-xl border border-[#E2E8DF] bg-[#16241B] p-4 text-white sm:p-5">
          <ol className="grid gap-3 md:grid-cols-3">
            {data.brew.steps.map((s, i) => (
              <li key={s.title} className="flex gap-3 rounded-lg border border-white/15 bg-white/5 p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#6BA342] font-bold text-[#16241B]">{i + 1}</span>
                <div>
                  <p className="text-lg font-bold leading-snug">{s.title}</p>
                  <p className="text-base leading-relaxed text-white/85">{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
          {data.brew.note && <p className="mt-4 text-base text-[#6BA342]">{data.brew.note}</p>}
        </div>
      )}
    </StyledSection>
  );
}
