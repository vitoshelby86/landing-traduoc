import Image from 'next/image';
import { SLink } from './StyleKit';
import { card, hairline, headingFont, type StyleId } from './style-tokens';
import { TRACE_INTRO } from './tr-data';

/**
 * Thẻ mã lô và QR (nền tối) theo Style A/B/C. Quy tắc:
 *  - ảnh QR đặt trên nền trắng, có viền trắng đủ rộng; KHÔNG có nhãn/icon đè lên ảnh (chú thích nằm dưới ảnh);
 *  - thiếu ảnh QR thì chỉ hiện hướng dẫn quét tem trên bao bì; thiếu mã lô thì ẩn dòng mã lô;
 *  - thiếu link xác thực thật thì ẩn nút.
 */
export function LotCard({
  style,
  lotCode,
  qrImage,
  verifyUrl,
  className = '',
}: {
  style: StyleId;
  lotCode?: string;
  qrImage?: string;
  verifyUrl?: string;
  className?: string;
}) {
  const qrBox = style === 'A' ? 'rounded-sm' : style === 'B' ? 'rounded-2xl' : 'rounded-xl';
  return (
    <div className={`p-5 sm:p-6 ${card(style, 'dark')} ${className}`}>
      <h3 className={`${headingFont(style)} text-xl`}>Quét tem QR trên bao bì</h3>
      <p className="mt-2 text-base leading-relaxed text-white/85">{TRACE_INTRO}</p>
      {qrImage && (
        <div className={`mx-auto mt-4 w-full max-w-[220px] bg-white p-4 ${qrBox}`}>
          <div className="relative aspect-square w-full">
            <Image src={qrImage} alt="Mã QR truy xuất của lô trà" fill sizes="220px" className="object-contain" />
          </div>
        </div>
      )}
      {qrImage && <p className="mt-2 text-center text-sm text-white/75">Quét bằng camera điện thoại</p>}
      {lotCode && (
        <p className="mt-4 text-base">
          <span className="text-white/75">Mã lô: </span>
          <strong className={`font-mono ${style === 'A' ? 'text-[#B8924A]' : style === 'B' ? 'text-[#9BCB7B]' : 'text-[#6BA342]'}`}>{lotCode}</strong>
        </p>
      )}
      {verifyUrl && (
        <div className="mt-4">
          <SLink style={style} tone="dark" href={verifyUrl} external>
            Xác thực lô trà
          </SLink>
        </div>
      )}
    </div>
  );
}

export function StepBadge({ n, style }: { n: number; style: StyleId }) {
  const cls =
    style === 'A'
      ? 'rounded-sm border border-[#B8924A] font-serif text-[#B8924A]'
      : style === 'B'
        ? 'rounded-full bg-[#3F7D48] text-white'
        : 'rounded-lg bg-[#6BA342] text-[#16241B]';
  return <span className={`sty-num flex h-9 w-9 shrink-0 items-center justify-center text-base font-bold ${cls}`}>{n}</span>;
}

export const stepLine = (style: StyleId) => `border-b ${hairline(style, 'dark')}`;
