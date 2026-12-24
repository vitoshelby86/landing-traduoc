import type { ComponentType } from 'react';
import type { SectionCode, SectionMeta, SectionProps, SectionSpec } from './types';
import BR01A, { spec as BR01A_SPEC } from './BR01A';
import BR01B, { spec as BR01B_SPEC } from './BR01B';
import BR01C, { spec as BR01C_SPEC } from './BR01C';
import BR04A, { spec as BR04A_SPEC } from './BR04A';
import BR04B, { spec as BR04B_SPEC } from './BR04B';
import BR04C, { spec as BR04C_SPEC } from './BR04C';
import BR06A, { spec as BR06A_SPEC } from './BR06A';
import BR06B, { spec as BR06B_SPEC } from './BR06B';
import BR06C, { spec as BR06C_SPEC } from './BR06C';
import GF01A, { spec as GF01A_SPEC } from './GF01A';
import GF01B, { spec as GF01B_SPEC } from './GF01B';
import GF01C, { spec as GF01C_SPEC } from './GF01C';
import GF03A, { spec as GF03A_SPEC } from './GF03A';
import GF03B, { spec as GF03B_SPEC } from './GF03B';
import GF03C, { spec as GF03C_SPEC } from './GF03C';
import LD01A, { spec as LD01A_SPEC } from './LD01A';
import LD01B, { spec as LD01B_SPEC } from './LD01B';
import LD01C, { spec as LD01C_SPEC } from './LD01C';
import SL01A, { spec as SL01A_SPEC } from './SL01A';
import SL01B, { spec as SL01B_SPEC } from './SL01B';
import SL01C, { spec as SL01C_SPEC } from './SL01C';
import SL04A, { spec as SL04A_SPEC } from './SL04A';
import SL04B, { spec as SL04B_SPEC } from './SL04B';
import SL04C, { spec as SL04C_SPEC } from './SL04C';
import SL07A, { spec as SL07A_SPEC } from './SL07A';
import SL07B, { spec as SL07B_SPEC } from './SL07B';
import SL07C, { spec as SL07C_SPEC } from './SL07C';
import SL13A, { spec as SL13A_SPEC } from './SL13A';
import SL13B, { spec as SL13B_SPEC } from './SL13B';
import SL13C, { spec as SL13C_SPEC } from './SL13C';
import TR01A, { spec as TR01A_SPEC } from './TR01A';
import TR01B, { spec as TR01B_SPEC } from './TR01B';
import TR01C, { spec as TR01C_SPEC } from './TR01C';
import TY01A, { spec as TY01A_SPEC } from './TY01A';
import TY01B, { spec as TY01B_SPEC } from './TY01B';
import TY01C, { spec as TY01C_SPEC } from './TY01C';

// Kho section. Chỉ NGƯỜI DÙNG duyệt: đổi một dòng từ approved(...) sang
//   { ...SPEC, status: 'approved', approvedOn: 'YYYY-MM-DD' }  hoặc  { ...SPEC, status: 'rejected', rejectedReason: '...' }.
// Người dùng đã duyệt toàn bộ 36 mẫu (12 mã × 3 biến thể) ngày 2026-12-23.
const approved = (spec: SectionSpec): SectionMeta => ({ ...spec, status: 'approved', approvedOn: '2026-12-23' });

export const SECTION_REGISTRY: SectionMeta[] = [
  // SL · bán hàng (mỗi mã có 3 biến thể A/B/C khác bố cục)
  approved(SL01A_SPEC),
  approved(SL01B_SPEC),
  approved(SL01C_SPEC),
  approved(SL04A_SPEC),
  approved(SL04B_SPEC),
  approved(SL04C_SPEC),
  approved(SL07A_SPEC),
  approved(SL07B_SPEC),
  approved(SL07C_SPEC),
  approved(SL13A_SPEC),
  approved(SL13B_SPEC),
  approved(SL13C_SPEC),
  // BR · thương hiệu (3 biến thể A/B/C mỗi mã)
  approved(BR01A_SPEC),
  approved(BR01B_SPEC),
  approved(BR01C_SPEC),
  approved(BR04A_SPEC),
  approved(BR04B_SPEC),
  approved(BR04C_SPEC),
  approved(BR06A_SPEC),
  approved(BR06B_SPEC),
  approved(BR06C_SPEC),
  // GF · quà biếu · TR truy xuất, LD thu lead, TY cảm ơn (mỗi mã 3 biến thể A/B/C)
  approved(GF01A_SPEC),
  approved(GF01B_SPEC),
  approved(GF01C_SPEC),
  approved(GF03A_SPEC),
  approved(GF03B_SPEC),
  approved(GF03C_SPEC),
  approved(TR01A_SPEC),
  approved(TR01B_SPEC),
  approved(TR01C_SPEC),
  approved(LD01A_SPEC),
  approved(LD01B_SPEC),
  approved(LD01C_SPEC),
  approved(TY01A_SPEC),
  approved(TY01B_SPEC),
  approved(TY01C_SPEC),
];

/** Component render của từng section. Section chưa có component thì route bỏ qua (ẩn khung). */
export const SECTION_COMPONENTS: Partial<Record<SectionCode, ComponentType<SectionProps>>> = {
  'SL-01-A': SL01A,
  'SL-01-B': SL01B,
  'SL-01-C': SL01C,
  'SL-04-A': SL04A,
  'SL-04-B': SL04B,
  'SL-04-C': SL04C,
  'SL-07-A': SL07A,
  'SL-07-B': SL07B,
  'SL-07-C': SL07C,
  'SL-13-A': SL13A,
  'SL-13-B': SL13B,
  'SL-13-C': SL13C,
  'BR-01-A': BR01A,
  'BR-01-B': BR01B,
  'BR-01-C': BR01C,
  'BR-04-A': BR04A,
  'BR-04-B': BR04B,
  'BR-04-C': BR04C,
  'BR-06-A': BR06A,
  'BR-06-B': BR06B,
  'BR-06-C': BR06C,
  'GF-01-A': GF01A,
  'GF-01-B': GF01B,
  'GF-01-C': GF01C,
  'GF-03-A': GF03A,
  'GF-03-B': GF03B,
  'GF-03-C': GF03C,
  'TR-01-A': TR01A,
  'TR-01-B': TR01B,
  'TR-01-C': TR01C,
  'LD-01-A': LD01A,
  'LD-01-B': LD01B,
  'LD-01-C': LD01C,
  'TY-01-A': TY01A,
  'TY-01-B': TY01B,
  'TY-01-C': TY01C,
};

/** Chỉ trả về section đã duyệt; mọi trang thật phải lấy qua hàm này. */
export function approvedSections(): SectionMeta[] {
  return SECTION_REGISTRY.filter((s) => s.status === 'approved');
}

export function approvedSection(code: SectionCode): SectionMeta | undefined {
  return approvedSections().find((s) => s.code === code);
}

/**
 * Section được phép render theo thứ tự `codes`: đã duyệt (hoặc draft khi `includeDrafts`, chỉ dùng lúc dev)
 * và có component. 'rejected' không bao giờ render.
 */
export function renderableSections(codes: SectionCode[] | undefined, includeDrafts = false): SectionMeta[] {
  const out: SectionMeta[] = [];
  for (const code of codes ?? []) {
    const meta = SECTION_REGISTRY.find((s) => s.code === code);
    if (!meta || !SECTION_COMPONENTS[code]) continue;
    if (meta.status === 'approved' || (includeDrafts && meta.status === 'draft')) out.push(meta);
  }
  return out;
}

/** Luật ghép: hai section liền kề không được trùng vai trò nền (trừ 'khong-nen'). */
export function backgroundConflicts(metas: SectionMeta[]): Array<[SectionMeta, SectionMeta]> {
  const bad: Array<[SectionMeta, SectionMeta]> = [];
  for (let i = 1; i < metas.length; i++) {
    const a = metas[i - 1];
    const b = metas[i];
    if (a.background !== 'khong-nen' && a.background === b.background) bad.push([a, b]);
  }
  return bad;
}

/**
 * Luật cứng "1 URL = 1 Style": mọi section của một trang phải cùng chữ cái biến thể (A, B hoặc C).
 * Trả về các chữ cái đang bị trộn (rỗng nếu hợp lệ); mã không có chữ cái biến thể không tính.
 */
export function styleConflicts(metas: SectionMeta[]): string[] {
  const letters = new Set<string>();
  for (const m of metas) {
    const l = variantLetter(m.code);
    if (l) letters.add(l);
  }
  return letters.size > 1 ? [...letters].sort() : [];
}

/** Mã gốc của biến thể: 'SL-07-B' -> 'SL-07'; mã không có biến thể giữ nguyên. */
export const baseCode = (code: string) => code.replace(/-[A-Z]$/, '');
export const variantLetter = (code: string) => /-([A-Z])$/.exec(code)?.[1];

/** Gom các biến thể cùng mã gốc theo thứ tự xuất hiện đầu tiên (dùng cho trang xem thử). */
export function groupVariants(metas: SectionMeta[]): Array<{ base: string; metas: SectionMeta[] }> {
  const groups: Array<{ base: string; metas: SectionMeta[] }> = [];
  for (const m of metas) {
    const base = baseCode(m.code);
    const g = groups.find((x) => x.base === base);
    if (g) g.metas.push(m);
    else groups.push({ base, metas: [m] });
  }
  return groups;
}
