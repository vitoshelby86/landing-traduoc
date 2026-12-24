// Dữ liệu dùng chung cho TR-01. Không bịa mã lô, QR hay link xác thực: thiếu thì ẩn.
import { adsSafeText } from './brand-data';
import { cleanText } from './kit';
import type { LandingRegistryEntry } from './types';

export function traceData(page: LandingRegistryEntry) {
  const t = page.trace;
  const steps = (t?.steps ?? []).map((s) => ({
    step: s.step,
    title: adsSafeText(s.title),
    detail: cleanText(s.detail) ?? '',
  }));
  return {
    steps,
    verifyUrl: t?.verifyUrl,
    lotCode: cleanText(t?.lotCode),
    qrImage: t?.qrImage,
  };
}

export const TRACE_INTRO = adsSafeText('Mỗi sản phẩm có tem QR riêng gắn trên bao bì để xem thông tin lô trà.');
