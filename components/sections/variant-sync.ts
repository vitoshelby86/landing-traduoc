// Đồng bộ quy cách đang chọn giữa hero/combo và form đặt hàng (một chiều: section bán -> SL-13).
export const VARIANT_EVENT = 'tdvn:variant';

export function emitVariant(id: string) {
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent(VARIANT_EVENT, { detail: { id } }));
}
