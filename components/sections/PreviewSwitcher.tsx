'use client';

import { useState, type ReactNode } from 'react';

export interface PreviewGroup {
  base: string;
  variants: Array<{ code: string; letter?: string; name: string; node: ReactNode }>;
}

const chip = (on: boolean) =>
  `inline-flex min-h-[44px] shrink-0 items-center rounded-full border-2 px-4 text-base font-semibold ${
    on ? 'border-td-leaf bg-td-leaf text-white' : 'border-td-text/25 bg-white text-td-text'
  }`;

/**
 * Thanh xem thử (chỉ dựng ở dev): chọn nhanh theo mã, đổi biến thể A/B/C, hoặc xem cả trang ghép.
 * Chỉ MỘT biến thể mỗi mã được gắn vào DOM nên id/neo không bị trùng.
 */
export default function PreviewSwitcher({ title, groups }: { title: string; groups: PreviewGroup[] }) {
  const [focus, setFocus] = useState<string>('all');
  const [picked, setPicked] = useState<Record<string, string>>({});

  const current = (g: PreviewGroup) => g.variants.find((v) => v.code === picked[g.base]) ?? g.variants[0];
  const focusGroup = groups.find((g) => g.base === focus);
  const shown = focusGroup ? [focusGroup] : groups;

  return (
    <div>
      <p className="bg-td-gold px-4 py-1.5 text-center text-xs font-bold text-td-deep2">
        Bản xem thử (chỉ dev, section ở trạng thái draft, production trả 404) · {title}
      </p>
      <div className="sticky top-0 z-50 border-b border-td-text/15 bg-white text-td-text shadow-md">
        <div className="flex gap-2 overflow-x-auto px-4 py-2" role="tablist" aria-label="Chọn section">
          <button type="button" role="tab" aria-selected={focus === 'all'} onClick={() => setFocus('all')} className={chip(focus === 'all')}>
            Cả trang
          </button>
          {groups.map((g) => (
            <button key={g.base} type="button" role="tab" aria-selected={focus === g.base} onClick={() => setFocus(g.base)} className={chip(focus === g.base)}>
              {g.base}
            </button>
          ))}
        </div>
        {focusGroup && focusGroup.variants.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto border-t border-td-text/10 px-4 py-2" role="tablist" aria-label="Chọn biến thể">
            <span className="shrink-0 text-sm font-semibold text-td-text2">Biến thể</span>
            {focusGroup.variants.map((v) => (
              <button
                key={v.code}
                type="button"
                role="tab"
                aria-selected={current(focusGroup).code === v.code}
                onClick={() => setPicked((p) => ({ ...p, [focusGroup.base]: v.code }))}
                className={chip(current(focusGroup).code === v.code)}
              >
                {v.letter ?? v.code}
              </button>
            ))}
          </div>
        )}
      </div>

      <p className="bg-td-bg px-4 py-1 text-xs leading-snug text-td-text2">
          {focusGroup
            ? current(focusGroup).name
            : groups
                .filter((g) => g.variants.length > 1)
                .map((g) => `${g.base}: ${current(g).letter}`)
                .join(' · ')}
      </p>

      {shown.map((g) => (
        <div key={`${g.base}-${current(g).code}`}>{current(g).node}</div>
      ))}
    </div>
  );
}
