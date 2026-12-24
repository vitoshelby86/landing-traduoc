'use client';

import Image from 'next/image';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { BRAND, RETURN_POLICY, VAT_NOTE } from './brand-data';
import { formatVND } from './format';
import { VARIANT_EVENT } from './variant-sync';
import { btn, field as fieldTone, formCard, priceCls, selected, type StyleId } from './style-tokens';

export interface OrderVariant {
  id: string;
  label: string;
  price?: number;
  /** Ảnh đúng SKU; không có thì ẩn khung ảnh. */
  image?: string;
  /** Mã quy cách (SKU), gửi về Sheet để đối chiếu đơn. */
  sku?: string;
}

type Tracker = {
  fbq?: (...args: unknown[]) => void;
  ttq?: { track: (event: string, data?: Record<string, unknown>) => void };
};
const tracker = () => (typeof window === 'undefined' ? ({} as Tracker) : (window as unknown as Tracker));

const getCookie = (name: string) => {
  if (typeof document === 'undefined') return '';
  const m = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return m ? decodeURIComponent(m[2]) : '';
};

const FIELD =
  'block min-h-[44px] w-full rounded-xl border border-td-text/25 bg-white px-4 py-2.5 text-base text-td-text placeholder:text-td-text2/70 focus:border-td-leaf focus:outline focus:outline-2 focus:outline-td-leaf/40';
const LABEL = 'mb-1.5 block text-sm font-semibold text-td-text';
const EMPTY: OrderVariant[] = [];

/**
 * Form dùng chung: SL-13 (3 bố cục) và LD-01 (để lại SĐT).
 *  - single: một cột, tóm tắt SKU ở trên.   - split: trái tóm tắt + cam kết, phải form.
 *  - quick: chọn quy cách bằng nút + Tên + SĐT.
 * Input >= 16px (text-base), mọi vùng chạm >= 44px. Thanh đáy cố định (md:hidden) chỉ hiện khi
 * khu vực form còn nằm DƯỚI màn hình, nên không bao giờ che ô nhập hay nút gửi.
 */
export default function OrderForm({
  slug,
  productName,
  mode,
  layout = 'single',
  variants = EMPTY,
  submitLabel,
  stickyBar = false,
  quantityOptions,
  leadLabel = 'Tư vấn',
  quantityLabel = 'Số lượng dự kiến',
  styleId,
  stickyTarget = '#order-form',
  stickyLabel = 'Đặt hàng',
}: {
  slug: string;
  productName: string;
  mode: 'order' | 'lead';
  layout?: 'single' | 'split' | 'quick';
  variants?: OrderVariant[];
  submitLabel: string;
  stickyBar?: boolean;
  /** Chỉ cho mode 'lead' (báo giá B2B): mốc số lượng chọn bằng nút, ghi vào ghi chú gửi đi. */
  quantityOptions?: string[];
  /** Nhãn 'variant' gửi kèm đơn lead (mặc định 'Tư vấn'). */
  leadLabel?: string;
  /** Tiêu đề nhóm nút chọn (mặc định 'Số lượng dự kiến'; LD-01-C dùng 'Nhu cầu của bạn'). */
  quantityLabel?: string;
  /** Chỉ đổi giao diện (Style A/B/C); không có thì giữ giao diện mặc định. */
  styleId?: StyleId;
  /** Đích nút trên thanh đáy mobile (mặc định form đặt hàng). */
  stickyTarget?: string;
  /** Nhãn nút trên thanh đáy mobile. */
  stickyLabel?: string;
}) {
  const router = useRouter();
  const list = useMemo(() => (mode === 'order' ? variants : EMPTY), [mode, variants]);
  const [variantId, setVariantId] = useState(list[0]?.id ?? '');
  const [qty, setQty] = useState(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [address, setAddress] = useState('');
  const [bucket, setBucket] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [utm, setUtm] = useState<Record<string, string>>({});
  const [barOn, setBarOn] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const variant = list.find((v) => v.id === variantId) ?? list[0];
  const showQty = layout !== 'quick';
  const effQty = showQty ? qty : 1;
  const total = variant?.price != null ? variant.price * effQty : undefined;

  useEffect(() => {
    const onPick = (e: Event) => {
      const id = (e as CustomEvent<{ id?: string }>).detail?.id;
      if (id && list.some((v) => v.id === id)) setVariantId(id);
    };
    window.addEventListener(VARIANT_EVENT, onPick);
    return () => window.removeEventListener(VARIANT_EVENT, onPick);
  }, [list]);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const got: Record<string, string> = {};
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'].forEach((k) => {
        const v = params.get(k);
        if (v) got[k] = v;
      });
      if (Object.keys(got).length) {
        sessionStorage.setItem('tdvn_utm', JSON.stringify(got));
        setUtm(got);
      } else {
        const saved = sessionStorage.getItem('tdvn_utm');
        if (saved) setUtm(JSON.parse(saved));
      }
    } catch {
      /* trình duyệt chặn storage: bỏ qua UTM */
    }
  }, []);

  // Thanh đáy: chỉ khi khu vực form còn nằm phía dưới màn hình (chưa tới) và không giao với viewport.
  useEffect(() => {
    if (!stickyBar || !rootRef.current) return;
    const io = new IntersectionObserver(([e]) => setBarOn(!e.isIntersecting && e.boundingClientRect.top > 0), { threshold: 0 });
    io.observe(rootRef.current);
    return () => io.disconnect();
  }, [stickyBar]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!name.trim() || !phone.trim()) {
      setError('Vui lòng nhập họ tên và số điện thoại.');
      return;
    }
    if (mode === 'order' && !address.trim()) {
      setError('Vui lòng nhập địa chỉ nhận hàng.');
      return;
    }
    if (quantityOptions?.length && !bucket) {
      setError(`Vui lòng chọn: ${quantityLabel.toLowerCase()}.`);
      return;
    }
    setSubmitting(true);
    const eventId = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId,
          slug,
          productName,
          variant: mode === 'order' ? (variant?.label ?? '') : leadLabel,
          mode,
          sku: mode === 'order' ? (variant?.sku ?? '') : '',
          address: mode === 'order' ? address.trim() : '',
          quantity: mode === 'order' ? effQty : undefined,
          totalPrice: total,
          name: name.trim(),
          phone: phone.trim(),
          note: [bucket && `${quantityLabel}: ${bucket}`, note.trim()].filter(Boolean).join('. '),
          utm,
          fbp: getCookie('_fbp'),
          fbc: getCookie('_fbc') || (utm.fbclid ? `fb.1.${Date.now()}.${utm.fbclid}` : ''),
          sourceUrl: window.location.href,
          fbPixelId: process.env.NEXT_PUBLIC_FB_PIXEL_ID,
        }),
      });
      if (!res.ok) throw new Error('send_failed');
      const t = tracker();
      t.fbq?.('track', 'Lead', { content_name: productName, value: total, currency: 'VND' }, { eventID: eventId });
      t.ttq?.track('SubmitForm', { value: total, currency: 'VND' });
      router.push(`/${slug}/cam-on?name=${encodeURIComponent(name.trim())}&product=${encodeURIComponent(productName)}`);
    } catch {
      setError('Chưa gửi được. Vui lòng thử lại hoặc gọi Hotline 1900 0093.');
      setSubmitting(false);
    }
  }

  const reactId = useId().replace(/:/g, '');
  const uid = `${mode === 'order' ? 'od' : 'ld'}${reactId}`; // id duy nhất khi nhiều form cùng trang
  const sty = styleId;
  const FIELD_ = sty ? fieldTone(sty) : FIELD;
  const CARD = sty ? formCard(sty) : 'rounded-3xl bg-white p-5 text-td-text shadow-editorial sm:p-8';
  const SEL = sty ? selected(sty) : 'border-td-leaf bg-td-bg2';
  const PRICE = sty ? priceCls(sty, 'light') : 'font-bold text-td-leaf-d';
  const SUBMIT = sty
    ? `mt-6 w-full ${btn(sty, 'light', 'primary')} min-h-[48px] font-bold disabled:opacity-60`
    : 'mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-td-leaf px-6 py-3 text-base font-bold text-white transition-colors hover:bg-td-leaf-d disabled:opacity-60';

  // ---- các mảnh giao diện ----
  const contactRow = (tone: 'light' | 'dark') => (
    <div className="flex flex-wrap gap-2">
      <a
        href={BRAND.hotlineTel}
        className={`inline-flex min-h-[44px] items-center rounded-full px-4 text-base font-semibold ${
          tone === 'dark' ? 'border border-white/40 text-white' : 'border border-td-text/25 text-td-leaf-d'
        }`}
      >
        Gọi {BRAND.hotline}
      </a>
      <a
        href={BRAND.zaloUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex min-h-[44px] items-center rounded-full px-4 text-base font-semibold ${
          tone === 'dark' ? 'border border-white/40 text-white' : 'border border-td-text/25 text-td-leaf-d'
        }`}
      >
        Zalo Trà Dược Việt Nam
      </a>
    </div>
  );

  const thumb = (size: string, sizes: string) =>
    variant?.image ? (
      <div className={`relative shrink-0 overflow-hidden rounded-xl bg-td-bg2 ${size}`}>
        <Image src={variant.image} alt={`${productName} — ${variant.label}`} fill sizes={sizes} className="object-cover" />
      </div>
    ) : null;

  const summaryRow = variant && (
    <div className="flex items-center gap-3 rounded-2xl bg-td-bg2 p-3 text-td-text">
      {thumb('h-16 w-16', '64px')}
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-td-leaf-d">Đang chọn</p>
        <p className="text-base font-bold leading-snug">{variant.label}</p>
        {variant.price != null && <p className="text-base font-bold text-td-leaf-d">{formatVND(variant.price)}</p>}
      </div>
    </div>
  );

  const picker = (style: 'list' | 'chips', tone: 'light' | 'dark') =>
    list.length > 0 && (
      <fieldset>
        <legend className={tone === 'dark' ? 'mb-1.5 block text-sm font-semibold text-white' : LABEL}>Chọn quy cách</legend>
        <div className={style === 'chips' ? 'grid gap-2 sm:grid-cols-3' : 'grid gap-2'} role="radiogroup" aria-label="Chọn quy cách">
          {list.map((v) => {
            const on = v.id === variant?.id;
            const base =
              tone === 'dark'
                ? on
                  ? 'border-td-lime bg-white/15 text-white'
                  : 'border-white/30 bg-white/5 text-white'
                : on
                  ? `${SEL} text-td-text`
                  : 'border-td-text/20 bg-white text-td-text';
            return style === 'chips' ? (
              <button
                key={v.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setVariantId(v.id)}
                className={`flex min-h-[52px] flex-col items-start justify-center rounded-xl border-2 px-4 py-2 text-left ${base}`}
              >
                <span className="text-base font-semibold leading-snug">{v.label}</span>
                {v.price != null && <span className={`text-base ${PRICE}`}>{formatVND(v.price)}</span>}
              </button>
            ) : (
              <label key={v.id} className={`flex min-h-[44px] cursor-pointer items-center gap-3 rounded-xl border px-4 py-2.5 ${base}`}>
                <input
                  type="radio"
                  name={`${uid}-variant`}
                  value={v.id}
                  checked={on}
                  onChange={() => setVariantId(v.id)}
                  className="h-5 w-5 shrink-0 accent-[#3f8c33]"
                />
                <span className="min-w-0 flex-1 text-base font-medium leading-snug">{v.label}</span>
                {v.price != null && (
                  <span className={`shrink-0 text-base font-bold ${tone === 'dark' ? 'text-td-lime' : 'text-td-leaf-d'}`}>{formatVND(v.price)}</span>
                )}
              </label>
            );
          })}
        </div>
      </fieldset>
    );

  const bucketPicker = mode === 'lead' && quantityOptions && quantityOptions.length > 0 && (
    <fieldset>
      <legend className={LABEL}>{quantityLabel}</legend>
      <div className="grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label={quantityLabel}>
        {quantityOptions.map((q) => {
          const on = q === bucket;
          return (
            <button
              key={q}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setBucket(q)}
              className={`flex min-h-[48px] items-center justify-center rounded-xl border-2 px-4 py-2 text-base font-semibold ${
                on ? (sty ? `${SEL} text-[#1E2620]` : 'border-td-leaf bg-td-leaf text-white') : 'border-td-text/20 bg-white text-td-text'
              }`}
            >
              {q}
            </button>
          );
        })}
      </div>
    </fieldset>
  );

  const qtyRow = showQty && mode === 'order' && list.length > 0 && (
    <div className="flex items-center gap-3">
      <span className="text-sm font-semibold">Số lượng</span>
      <button type="button" aria-label="Giảm số lượng" onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex h-11 w-11 items-center justify-center rounded-full border border-td-text/25 text-xl">
        −
      </button>
      <span className="min-w-[2ch] text-center text-base font-bold" aria-live="polite">
        {qty}
      </span>
      <button type="button" aria-label="Tăng số lượng" onClick={() => setQty((q) => Math.min(99, q + 1))} className="flex h-11 w-11 items-center justify-center rounded-full border border-td-text/25 text-xl">
        +
      </button>
    </div>
  );

  const fields = (withNote: boolean) => (
    <div className="grid gap-4">
      <div>
        <label htmlFor={`${uid}-name`} className={LABEL}>
          Họ và tên
        </label>
        <input id={`${uid}-name`} className={FIELD_} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
      </div>
      <div>
        <label htmlFor={`${uid}-phone`} className={LABEL}>
          Số điện thoại
        </label>
        <input id={`${uid}-phone`} className={FIELD_} value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" inputMode="tel" autoComplete="tel" required />
      </div>
      {mode === 'order' && (
        <div>
          <label htmlFor={`${uid}-address`} className={LABEL}>
            Địa chỉ nhận hàng
          </label>
          <textarea id={`${uid}-address`} className={`${FIELD_} min-h-[88px]`} value={address} onChange={(e) => setAddress(e.target.value)} autoComplete="street-address" rows={2} required />
        </div>
      )}
      {withNote && (
        <div>
          <label htmlFor={`${uid}-note`} className={LABEL}>
            Ghi chú (không bắt buộc)
          </label>
          <textarea id={`${uid}-note`} className={`${FIELD_} min-h-[88px]`} value={note} onChange={(e) => setNote(e.target.value)} rows={3} />
        </div>
      )}
    </div>
  );

  const totalLine = total != null && (
    <p className="text-base">
      Tạm tính: <strong className="text-td-leaf-d">{formatVND(total)}</strong>
    </p>
  );

  const submitBlock = (
    <>
      {error && (
        <p role="alert" className="mt-4 text-base font-medium text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={submitting}
        className={SUBMIT}
      >
        {submitting ? 'Đang gửi…' : submitLabel}
      </button>
    </>
  );

  const commitments = (
    <ul className="grid gap-2 text-base text-white/90">
      <li>Giao hàng toàn quốc.</li>
      <li className="first-letter:uppercase">{VAT_NOTE}.</li>
      <li>{RETURN_POLICY.text}</li>
      <li>Tư vấn viên gọi xác nhận đơn và địa chỉ trước khi giao.</li>
    </ul>
  );

  let body: React.ReactNode;
  if (layout === 'split') {
    body = (
      <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-10">
        <aside className="rounded-3xl bg-[#222521] p-5 text-white sm:p-8">
          <h3 className="font-serif text-2xl font-semibold">Tóm tắt đơn</h3>
          {variant && (
            <div className="mt-4 flex items-center gap-3">
              {thumb('h-20 w-20', '80px')}
              <div className="min-w-0 flex-1">
                <p className="text-lg font-bold leading-snug">{variant.label}</p>
                {total != null && (
                  <p className="mt-1 text-base text-td-lime">
                    {effQty} × {variant.price != null ? formatVND(variant.price) : ''} = <strong>{formatVND(total)}</strong>
                  </p>
                )}
              </div>
            </div>
          )}
          <div className="mt-5">{picker('list', 'dark')}</div>
          <h3 className="mt-6 text-sm font-bold uppercase tracking-[0.14em] text-td-lime">Cam kết giao hàng, VAT</h3>
          <div className="mt-3">{commitments}</div>
        </aside>
        <form onSubmit={onSubmit} noValidate className={`w-full ${CARD}`}>
          <h3 className="mb-4 font-serif text-2xl font-semibold">Thông tin nhận hàng</h3>
          <div className="mb-5 grid gap-4">{qtyRow}</div>
          {fields(true)}
          <div className="mt-4">{totalLine}</div>
          {submitBlock}
        </form>
      </div>
    );
  } else if (layout === 'quick') {
    body = (
      <form onSubmit={onSubmit} noValidate className={`mx-auto w-full max-w-lg ${CARD}`}>
        <div className="grid gap-5">
          {picker('chips', 'light')}
          {bucketPicker}
          {fields(false)}
          {totalLine}
        </div>
        {submitBlock}
      </form>
    );
  } else {
    body = (
      <form onSubmit={onSubmit} noValidate className={`mx-auto w-full max-w-xl ${CARD}`}>
        {mode === 'order' && (
          <div className="mb-5 grid gap-3">
            {summaryRow}
            {contactRow('light')}
          </div>
        )}
        <div className="grid gap-5">
          {picker('list', 'light')}
          {bucketPicker}
          {qtyRow}
          {fields(true)}
          {totalLine}
        </div>
        {submitBlock}
      </form>
    );
  }

  return (
    <div ref={rootRef}>
      {body}
      {stickyBar && barOn && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-td-text/15 bg-white/95 px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] text-td-text shadow-[0_-8px_24px_-12px_rgba(21,37,26,0.35)] backdrop-blur md:hidden">
          <div className="mx-auto flex max-w-xl items-center gap-2">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold leading-tight">{variant?.label ?? productName}</p>
              {variant?.price != null && <p className="text-base font-bold leading-tight text-td-leaf-d">{formatVND(variant.price)}</p>}
            </div>
            <a href={BRAND.hotlineTel} aria-label={`Gọi Hotline ${BRAND.hotline}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-td-text/25 text-lg">
              ☎
            </a>
            <a href={stickyTarget} className={sty ? `${btn(sty, 'light', 'primary')} shrink-0 !px-5 font-bold` : 'inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-td-leaf px-5 text-base font-bold text-white'}>
              {stickyLabel}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
