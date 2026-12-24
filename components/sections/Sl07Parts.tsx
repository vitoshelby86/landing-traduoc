import { RETURN_POLICY, VAT_NOTE } from './brand-data';
import { formatVND } from './format';
import { LineIcon } from './StyleKit';
import { accentText, btn, card, hairline, muted, priceCls, type StyleId, type Tone } from './style-tokens';
import type { Sl07Data, Sl07Item } from './sl07-data';
import VariantLink from './VariantLink';

/** Dải VAT và đổi trả 7 ngày có điều kiện. Style A: khung tối viền vàng; B: dải xanh đặc; C: hai thẻ có icon. */
export const PolicyStrip = ({ style }: { style: StyleId }) => {
  const items = [
    { icon: 'shield' as const, title: 'Hóa đơn VAT', text: `${VAT_NOTE.charAt(0).toUpperCase()}${VAT_NOTE.slice(1)}.` },
    { icon: 'check' as const, title: RETURN_POLICY.title, text: RETURN_POLICY.text },
  ];
  if (style === 'C') {
    return (
      <div className="mt-8 grid gap-3 md:grid-cols-2">
        {items.map((it) => (
          <div key={it.title} className="flex gap-3 rounded-xl border border-[#E2E8DF] bg-white p-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#2E6F40]/10 text-[#2E6F40]">
              <LineIcon name={it.icon} />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-[#2E6F40]">{it.title}</p>
              <p className="mt-1 text-base leading-relaxed">{it.text}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }
  const wrap = style === 'A' ? 'rounded-sm border border-[#B8924A]/50 bg-[#141D18] text-[#F4EFE4]' : 'rounded-3xl bg-[#3F7D48] text-white shadow-2xl';
  const head = style === 'A' ? 'text-[#B8924A]' : 'text-white';
  return (
    <div className={`mt-8 grid gap-4 p-5 sm:p-6 md:grid-cols-2 ${wrap}`}>
      {items.map((it) => (
        <div key={it.title}>
          <p className={`text-sm font-bold uppercase tracking-[0.14em] ${head}`}>{it.title}</p>
          <p className="mt-1 text-base leading-relaxed">{it.text}</p>
        </div>
      ))}
    </div>
  );
};

export const OfferList = ({ offers, style, tone }: { offers: Sl07Data['offers']; style: StyleId; tone: Tone }) =>
  offers.length > 0 ? (
    <ul className="mt-6 grid gap-3 md:grid-cols-2">
      {offers.map((o) => (
        <li key={o.title} className={`p-5 ${card(style, tone)}`}>
          <p className="text-base font-bold">{o.title}</p>
          {o.detail && <p className={`mt-1 text-base ${muted(style, tone)}`}>{o.detail}</p>}
        </li>
      ))}
    </ul>
  ) : null;

export const PriceLine = ({ item, size = 'text-xl', style, tone }: { item: Sl07Item; size?: string; style: StyleId; tone: Tone }) =>
  item.price != null ? (
    <p className={`${priceCls(style, tone)} ${size}`}>
      {formatVND(item.price)}
      {item.originalPrice != null && <span className={`ml-2 text-base font-normal line-through ${muted(style, tone)}`}>{formatVND(item.originalPrice)}</span>}
    </p>
  ) : null;

/** Nút chọn gói: có neo form thì cuộn tới và chọn sẵn quy cách; không có thì ẩn. */
export const PickButton = ({
  anchor,
  id,
  label,
  ghost = false,
  style,
  tone,
}: {
  anchor?: string;
  id: string;
  label: string;
  ghost?: boolean;
  style: StyleId;
  tone: Tone;
}) =>
  anchor ? (
    <VariantLink href={anchor} variantId={id} className={btn(style, tone, ghost ? 'ghost' : 'primary')}>
      {label}
    </VariantLink>
  ) : null;

export { accentText, hairline };
