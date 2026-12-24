// Hệ style dùng chung cho kho section: 3 bộ Style A / B / C.
// Chỉ là chuỗi class Tailwind + vài hằng màu; không chứa dữ liệu nội dung.
//  A · Di sản sang trọng (PatioTime / Verdure): nền #F7F3EB, tối #141D18, nhấn vàng đồng #B8924A, khung chỉ mảnh, bo góc tối thiểu.
//  B · Mộc mạc nhiều lớp (Kaffa / CoffeeKing): giấy grain #F5F2EB, tối #1C1E1B, dải xanh đặc #3F7D48, nút pill, thẻ chồng lớp.
//  C · Nông trại & e-commerce (TheLeaf): trắng / #F3F7F1, tối #16241B, xanh #2E6F40 + lá sáng #6BA342, lưới thẻ sắc nét.
import type { BackgroundRole } from './types';

export type StyleId = 'A' | 'B' | 'C';
export type Tone = 'light' | 'light2' | 'warm' | 'dark';

/** Vai trò nền (N1..N4) quyết định tông; vai trò vẫn giữ nguyên để luật ghép nền liền kề không đổi. */
export const toneOf = (role: BackgroundRole): Tone => (role === 'N3' ? 'dark' : role === 'N2' ? 'light2' : role === 'N4' ? 'warm' : 'light');

export const COLORS = {
  A: { light: '#F7F3EB', light2: '#EEE6D5', dark: '#141D18', accent: '#B8924A', accentText: '#6F511C', text: '#1E2620', textDark: '#F4EFE4' },
  B: { light: '#F5F2EB', light2: '#EBE7DC', dark: '#1C1E1B', accent: '#3F7D48', text: '#222521', textDark: '#FFFFFF' },
  C: { light: '#FFFFFF', light2: '#F3F7F1', dark: '#16241B', accent: '#2E6F40', leaf: '#6BA342', border: '#E2E8DF', text: '#1B2A20', textDark: '#FFFFFF' },
} as const;

const SURFACE: Record<StyleId, Record<Tone, string>> = {
  A: { light: 'bg-[#F7F3EB] text-[#1E2620]', light2: 'bg-[#EEE6D5] text-[#1E2620]', warm: 'bg-[#F1E8D2] text-[#1E2620]', dark: 'bg-[#141D18] text-[#F4EFE4]' },
  B: { light: 'sty-paper text-[#222521]', light2: 'sty-paper-2 text-[#222521]', warm: 'sty-paper-warm text-[#222521]', dark: 'bg-[#1C1E1B] text-white' },
  C: { light: 'bg-white text-[#1B2A20]', light2: 'bg-[#F3F7F1] text-[#1B2A20]', warm: 'bg-[#EAF2E3] text-[#1B2A20]', dark: 'bg-[#16241B] text-white' },
};
export const surface = (s: StyleId, t: Tone) => SURFACE[s][t];

/** Chữ phụ (mô tả) theo style và tông. */
export const muted = (s: StyleId, t: Tone) =>
  t === 'dark' ? (s === 'A' ? 'text-[#F4EFE4]/80' : 'text-white/80') : s === 'A' ? 'text-[#1E2620]/75' : s === 'B' ? 'text-[#222521]/75' : 'text-[#1B2A20]/75';

/** Màu nhấn dùng cho CHỮ (đủ tương phản). Vàng đồng trên nền sáng dùng sắc đậm hơn. */
export const accentText = (s: StyleId, t: Tone) =>
  s === 'A' ? (t === 'dark' ? 'text-[#B8924A]' : 'text-[#6F511C]') : s === 'B' ? (t === 'dark' ? 'text-[#9BCB7B]' : 'text-[#3F7D48]') : t === 'dark' ? 'text-[#6BA342]' : 'text-[#2E6F40]';

/** Đường kẻ / viền mảnh. */
export const hairline = (s: StyleId, t: Tone) =>
  s === 'A' ? 'border-[#B8924A]/35' : s === 'B' ? (t === 'dark' ? 'border-white/20' : 'border-[#222521]/15') : t === 'dark' ? 'border-white/15' : 'border-[#E2E8DF]';

/** Phông tiêu đề. */
export const headingFont = (s: StyleId) =>
  s === 'A' ? 'font-serif font-medium tracking-tight' : s === 'B' ? 'font-serif font-semibold' : 'font-sans font-bold tracking-tight';

/** Bo góc của khối/thẻ. */
export const radius = (s: StyleId) => (s === 'A' ? 'rounded-sm' : s === 'B' ? 'rounded-3xl' : 'rounded-xl');

/** Thẻ nội dung. */
export const card = (s: StyleId, t: Tone) => {
  if (s === 'A') return `${radius(s)} border ${hairline(s, t)} ${t === 'dark' ? 'bg-[#141D18]' : 'bg-white/60'}`;
  if (s === 'B') return `${radius(s)} shadow-2xl ${t === 'dark' ? 'bg-white/10' : 'bg-white'}`;
  return `${radius(s)} border ${hairline(s, t)} ${t === 'dark' ? 'bg-white/5' : 'bg-white'}`;
};

const BTN = 'inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-6 py-3 text-center text-base font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2';

/** Nút/link >= 44px theo style. */
export function btn(s: StyleId, t: Tone, kind: 'primary' | 'ghost'): string {
  const dark = t === 'dark';
  const shape = s === 'A' ? 'rounded-sm tracking-wide' : s === 'B' ? 'rounded-full' : 'rounded-lg';
  const outline = dark ? 'focus-visible:outline-white' : 'focus-visible:outline-[#2E6F40]';
  let tone: string;
  if (kind === 'primary') {
    tone =
      s === 'A'
        ? dark
          ? 'bg-[#B8924A] text-[#141D18] hover:bg-[#c9a35b]'
          : 'bg-[#1E2620] text-[#F4EFE4] hover:bg-[#2c372f]'
        : s === 'B'
          ? 'bg-[#3F7D48] text-white hover:bg-[#356a3d]'
          : dark
            ? 'bg-[#6BA342] text-[#16241B] hover:bg-[#7cb552]'
            : 'bg-[#2E6F40] text-white hover:bg-[#255a34]';
  } else {
    tone =
      s === 'A'
        ? `border ${dark ? 'border-[#B8924A] text-[#F4EFE4] hover:bg-[#B8924A]/15' : 'border-[#B8924A] text-[#1E2620] hover:bg-[#B8924A]/10'}`
        : s === 'B'
          ? `border-2 ${dark ? 'border-white/60 text-white hover:bg-white/10' : 'border-[#222521]/40 text-[#222521] hover:bg-[#222521]/5'}`
          : `border-2 ${dark ? 'border-white/50 text-white hover:bg-white/10' : 'border-[#2E6F40] text-[#2E6F40] hover:bg-[#2E6F40]/5'}`;
  }
  return `${BTN} ${shape} ${tone} ${outline}`;
}

/** Eyebrow (nhãn nhỏ trên tiêu đề). */
export const eyebrow = (s: StyleId, t: Tone) =>
  `text-xs font-bold uppercase ${s === 'A' ? 'tracking-[0.28em]' : 'tracking-[0.18em]'} ${accentText(s, t)}`;

/** Ô nhập (>= 44px, chữ 16px) theo style; dùng trong form nền sáng. */
export const field = (s: StyleId) =>
  `block min-h-[44px] w-full border bg-white px-4 py-2.5 text-base text-[#1E2620] placeholder:text-[#1E2620]/55 focus:outline focus:outline-2 ${
    s === 'A'
      ? 'rounded-sm border-[#B8924A]/50 focus:border-[#B8924A] focus:outline-[#B8924A]/40'
      : s === 'B'
        ? 'rounded-xl border-[#222521]/25 focus:border-[#3F7D48] focus:outline-[#3F7D48]/40'
        : 'rounded-lg border-[#E2E8DF] focus:border-[#2E6F40] focus:outline-[#2E6F40]/40'
  }`;

/** Khung form (nền sáng) theo style. */
export const formCard = (s: StyleId) =>
  s === 'A'
    ? 'rounded-sm border border-[#B8924A]/50 bg-[#F7F3EB] p-5 text-[#1E2620] sm:p-8'
    : s === 'B'
      ? 'rounded-3xl bg-white p-5 text-[#222521] shadow-2xl sm:p-8'
      : 'rounded-xl border border-[#E2E8DF] bg-white p-5 text-[#1B2A20] shadow-sm sm:p-8';

/** Trạng thái đang chọn của nút/ô chọn quy cách (nền sáng). */
export const selected = (s: StyleId) =>
  s === 'A' ? 'border-[#B8924A] bg-[#B8924A]/10' : s === 'B' ? 'border-[#3F7D48] bg-[#3F7D48]/10' : 'border-[#2E6F40] bg-[#2E6F40]/5';

/** Nhãn nhỏ (badge) theo style. */
export const tag = (s: StyleId, t: Tone) =>
  `inline-flex min-h-[28px] items-center px-3 text-sm font-bold ${
    s === 'A' ? 'rounded-sm bg-[#B8924A] text-[#141D18]' : s === 'B' ? 'rounded-full bg-[#3F7D48] text-white' : t === 'dark' ? 'rounded-md bg-[#6BA342] text-[#16241B]' : 'rounded-md bg-[#2E6F40] text-white'
  }`;

/** Giá tiền. */
export const priceCls = (s: StyleId, t: Tone) => `sty-num ${s === 'A' ? 'font-serif font-medium' : 'font-bold'} ${accentText(s, t)}`;
