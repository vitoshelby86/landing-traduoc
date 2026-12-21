'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  Phone,
  QrCode,
  CheckCircle2,
  ChevronDown,
  Sprout,
  Hand,
  Factory,
  FlaskConical,
  Package,
  Store,
  Truck,
  Handshake,
  ShieldCheck,
  Star,
  ArrowLeft,
  MapPin,
  Mail,
} from 'lucide-react';
import TrackingScripts from './TrackingScripts';
import { LandingPageConfig } from '@/types/landing';
import ChapterImage from './ChapterImage';
import BrandLogo from './BrandLogo';
import { SKU_PHOTO_IDS } from '@/lib/saleKit';
import { prepareLandingConfig } from '@/lib/prepareLandingConfig';
import { RETURN_POLICY_TEXT, VAT_TEXT } from '@/lib/adsCompliance';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    ttq?: { track: (event: string, data?: Record<string, unknown>) => void };
  }
}

// Bảng màu Mẫu 2 — dùng giá trị trực tiếp để không phụ thuộc cấu hình Tailwind
const C = {
  green: '#0f3d2b',
  green2: '#16513a',
  gold: '#c9a24b',
  goldL: '#e8d59b',
  crimson: '#9e1f1b',
  crimsonD: '#7f1714',
  cream: '#fbf6ea',
  cream2: '#f4ecd8',
  ink: '#1c2a22',
  muted: '#5a675f',
};

const LATTICE = `url("data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='56' height='56' viewBox='0 0 56 56'><g fill='none' stroke='#c9a24b' stroke-opacity='.28' stroke-width='1.4'><rect x='6' y='6' width='44' height='44'/><rect x='16' y='16' width='24' height='24'/><path d='M6 28h10M40 28h10M28 6v10M28 40v10'/></g></svg>`,
)}")`;

const formatVND = (n: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n);

const getCookie = (name: string) => {
  if (typeof document === 'undefined') return '';
  const m = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return m ? decodeURIComponent(m[2]) : '';
};

const STEP_ICONS = [Sprout, Hand, Factory, FlaskConical, Package, Store, Truck, Handshake];

interface OrderResult {
  name: string;
  phone: string;
  summary: string;
  total: number;
}

export default function GiftLandingTemplate({ config: rawConfig }: { config: LandingPageConfig }) {
  const config = useMemo(() => prepareLandingConfig(rawConfig), [rawConfig]);
  const [showVat, setShowVat] = useState(false);
  const [picked, setPicked] = useState(false); // khách đã chủ động chọn quy cách → hero đổi theo SKU
  const [selected, setSelected] = useState(config.variants[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeStep, setActiveStep] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<OrderResult | null>(null);
  const [utm, setUtm] = useState<Record<string, string>>({
    utm_source: 'facebook',
    utm_medium: 'cpc',
    utm_campaign: `${config.slug.replace(/-/g, '_')}_gift`,
  });

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const captured: Record<string, string> = {};
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'].forEach((k) => {
        const v = params.get(k);
        if (v) captured[k] = v;
      });
      if (Object.keys(captured).length) {
        sessionStorage.setItem('tdvn_utm', JSON.stringify(captured));
        setUtm((p) => ({ ...p, ...captured }));
      } else {
        const saved = sessionStorage.getItem('tdvn_utm');
        if (saved) setUtm((p) => ({ ...p, ...JSON.parse(saved) }));
      }
    } catch {
      // bỏ qua nếu trình duyệt chặn storage
    }
  }, []);

  const photo = (id: string) => config.heroPhotos.find((p) => p.id === id)?.imageUrl;
  // Ảnh theo SKU: đúng ảnh của quy cách; thiếu thì chỉ lùi về ảnh SẢN PHẨM khác, không sang ảnh tư liệu.
  const skuPhotos = config.heroPhotos.filter((p) => SKU_PHOTO_IDS.has(p.id));
  const photoFor = (v?: (typeof config.variants)[number]) =>
    config.heroPhotos.find((p) => p.id === v?.photoId) ?? skuPhotos[0];
  // Mặc định hero là hộp quà/hộp thiếc; sau khi khách chọn quy cách thì theo quy cách đó.
  const heroImg = picked
    ? photoFor(selected)?.imageUrl
    : photo('giftSet') || photo('tin100g') || skuPhotos[0]?.imageUrl;
  const total = selected.price * quantity;
  const step = config.traceabilitySteps.find((s) => s.step === activeStep) || config.traceabilitySteps[0];
  const tel = `tel:${config.businessInfo.hotline.replace(/\s+/g, '')}`;

  const goOrder = (fire = false) => {
    if (fire) window.fbq?.('track', 'InitiateCheckout', { value: total, currency: 'VND' });
    document.getElementById('dat-hang')?.scrollIntoView({ behavior: 'smooth' });
  };
  const contact = (channel: string) => {
    window.fbq?.('track', 'Contact', { content_name: `${config.productName} - ${channel}` });
    window.ttq?.track('Contact', { content_name: `${config.productName} - ${channel}` });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\s+/g, '');
    if (!cleanName) return setError('Vui lòng nhập họ và tên.');
    if (!/^(0|\+84)[0-9]{8,10}$/.test(cleanPhone))
      return setError('Số điện thoại chưa đúng định dạng (ví dụ: 0912345678).');

    setSubmitting(true);
    const eventId = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const fbc = getCookie('_fbc') || (utm.fbclid ? `fb.1.${Date.now()}.${utm.fbclid}` : '');
    try {
      await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId,
          slug: config.slug,
          productName: config.productName,
          variant: selected.label,
          quantity,
          totalPrice: total,
          name: cleanName,
          phone: cleanPhone,
          note: note.trim(),
          utm,
          fbp: getCookie('_fbp'),
          fbc,
          sourceUrl: window.location.href,
          fbPixelId: config.tracking.fbPixelId,
        }),
      }).catch(() => null);
      window.fbq?.('track', 'Lead', { content_name: config.productName, value: total, currency: 'VND' }, { eventID: eventId });
      window.ttq?.track('SubmitForm', { value: total, currency: 'VND' });
      setResult({
        name: cleanName,
        phone: cleanPhone,
        summary: `${config.productName} (${selected.label} x${quantity})`,
        total,
      });
    } finally {
      setSubmitting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (result) {
    return (
      <div className="min-h-screen px-4 py-14" style={{ background: C.cream, color: C.ink }}>
        <div className="mx-auto max-w-xl rounded-3xl border-2 bg-white p-8 text-center shadow-lg" style={{ borderColor: C.gold }}>
          <CheckCircle2 className="mx-auto h-14 w-14" style={{ color: C.green2 }} />
          <h1 className="font-serif mt-4 text-3xl font-bold" style={{ color: C.green }}>
            Đặt Quà Thành Công
          </h1>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: C.muted }}>
            Cảm ơn <b style={{ color: C.ink }}>{result.name}</b> đã đặt <b style={{ color: C.ink }}>{result.summary}</b>.
            Nhân viên {config.businessInfo.companyName} sẽ gọi số <b style={{ color: C.crimson }}>{result.phone}</b> để xác
            nhận địa chỉ giao hàng.
          </p>
          <p className="font-serif mt-4 text-2xl font-bold" style={{ color: C.crimson }}>
            {formatVND(result.total)} <span className="text-xs font-normal">(COD)</span>
          </p>
          <a href={tel} className="mt-2 inline-block text-xs font-bold underline" style={{ color: C.green2 }}>
            Cần hỗ trợ hoặc xuất VAT: {config.businessInfo.hotline}
          </a>
          <button
            type="button"
            onClick={() => {
              setResult(null);
              setName('');
              setPhone('');
              setNote('');
            }}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-bold text-white"
            style={{ background: C.crimson }}
          >
            <ArrowLeft className="h-4 w-4" /> Quay lại trang sản phẩm
          </button>
        </div>
      </div>
    );
  }

  const sectionTitle = (eyebrow: string, title: string, light = false) => (
    <div className="mx-auto mb-8 max-w-2xl text-center">
      <span className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: light ? C.goldL : C.gold }}>
        {eyebrow}
      </span>
      <h2 className="font-serif mt-1 text-2xl font-bold uppercase leading-tight [text-wrap:balance] md:text-3xl" style={{ color: light ? C.goldL : C.green }}>
        {title}
      </h2>
      <div className="mx-auto mt-3 h-px w-28" style={{ background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)` }} />
    </div>
  );

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden pb-24 md:pb-0" style={{ background: C.cream, color: C.ink }}>
      <TrackingScripts fbPixelId={config.tracking.fbPixelId} tiktokPixelId={config.tracking.tiktokPixelId} />

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b" style={{ background: C.green, borderColor: C.gold }}>
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 md:h-16 md:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <BrandLogo mark variant={config.logoVariant ?? 'white'} className="h-9 shrink-0" />
            <div>
              <span className="font-serif block truncate text-sm font-bold leading-none tracking-wide md:text-lg" style={{ color: C.goldL }}>
                TRÀ DƯỢC VIỆT NAM
              </span>
              <span className="hidden text-[11px] sm:block" style={{ color: C.gold }}>
                Quà Tặng Tinh Hoa Việt — Đạt Chuẩn ISO 22000
              </span>
            </div>
          </div>
          <nav className="hidden items-center gap-5 text-xs lg:flex" style={{ color: C.goldL }}>
            <a href="#qua-tang">Bộ Quà Tặng</a>
            <a href="#truy-xuat">Truy Xuất 8 Bước</a>
            <a href="#nang-luc">Năng Lực Doanh Nghiệp</a>
            <a href="#huong-vi">Hương Vị & Cách Pha</a>
            <a href="#dat-hang">Đặt Hàng</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href={tel} onClick={() => contact('Header Phone')} className="hidden min-h-[44px] items-center gap-2 sm:flex" style={{ color: C.goldL }}>
              <Phone className="h-4 w-4" />
              <span className="text-left leading-tight">
                <span className="block text-[11px] opacity-80">Hotline</span>
                <b className="text-sm">{config.businessInfo.hotline}</b>
              </span>
            </a>
            <button
              type="button"
              onClick={() => goOrder(true)}
              className="min-h-[44px] shrink-0 whitespace-nowrap rounded-md border px-4 text-xs font-bold text-white"
              style={{ background: C.crimson, borderColor: C.gold }}
            >
              Đặt quà
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="qua-tang" className="relative overflow-hidden" style={{ background: `radial-gradient(ellipse at 50% 30%, ${C.green2} 0%, ${C.green} 70%)` }}>
        <div className="pointer-events-none absolute inset-0 opacity-60" style={{ backgroundImage: LATTICE, WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, transparent 42%)', maskImage: 'linear-gradient(to bottom, #000 0%, transparent 42%)' }} />
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 md:block" style={{ background: `linear-gradient(270deg, ${C.crimson}, transparent)`, opacity: 0.55 }} />
        <div className="relative mx-auto max-w-6xl px-4 py-6 md:px-6 md:py-14">
          <div className="mx-auto max-w-3xl text-center">
            <p className="hidden text-[11px] font-bold uppercase tracking-[0.2em] sm:block" style={{ color: C.gold }}>
              Tinh hoa quà tặng trà Thái Nguyên • Đạt chuẩn quốc tế ISO 22000:2018
            </p>
            <h1 className="font-serif text-[26px] font-bold uppercase leading-tight sm:mt-3 sm:text-4xl md:text-5xl" style={{ color: C.goldL }}>
              {config.productName.split('—')[0].trim()}
              <span className="block text-lg sm:text-2xl" style={{ color: C.goldL }}>Quà biếu Tân Cương, mở hộp thơm cốm</span>
            </h1>
            <p className="mx-auto mt-3 line-clamp-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:line-clamp-none md:text-base">{config.tagline}</p>
          </div>

          <div className="mt-5 grid items-center gap-5 md:mt-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mx-auto max-w-xl overflow-hidden rounded-[2rem] border-2 shadow-2xl" style={{ borderColor: C.gold, background: C.cream2 }}>
                {heroImg && <img src={heroImg} alt={config.productName} className="aspect-[4/3] w-full object-cover" />}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border-2 p-5 shadow-xl" style={{ background: C.cream, borderColor: C.gold }}>
                <div role="radiogroup" aria-label="Chọn quy cách" className="space-y-2">
                  {config.variants.map((v) => {
                    const on = v.id === selected.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => {
                          setSelected(v);
                          setPicked(true);
                        }}
                        className="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-md border px-3 py-2 text-left text-sm"
                        style={{ borderColor: on ? C.gold : C.goldL, background: on ? C.cream2 : '#fff', boxShadow: on ? `0 0 0 1px ${C.gold}` : 'none' }}
                      >
                        <span className="font-semibold">{v.label}</span>
                        <b className="shrink-0" style={{ color: C.crimson }}>{formatVND(v.price)}</b>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-4 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => goOrder(true)}
                    className="min-h-[48px] w-full rounded-md py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md"
                    style={{ background: C.crimson }}
                  >
                    Đặt mua — {formatVND(selected.price)}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setNote('Đơn hàng doanh nghiệp — cần tư vấn chiết khấu và xuất hóa đơn VAT');
                      goOrder();
                    }}
                    className="min-h-[44px] w-full rounded-md border-2 py-2.5 text-xs font-bold"
                    style={{ borderColor: C.gold, color: C.green, background: '#fff' }}
                  >
                    Đơn hàng doanh nghiệp
                  </button>
                </div>
              </div>
            </div>
          </div>

          <ul className="mx-auto mt-6 grid max-w-4xl gap-2 text-xs text-white/90 sm:grid-cols-2">
            {config.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" style={{ color: C.gold }} />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CHỨNG THƯ TRUY XUẤT */}
      <section id="truy-xuat" className="relative py-[72px] md:py-24" style={{ background: C.green }}>
        <div className="relative mx-auto max-w-5xl px-4 md:px-6">
          <div className="rounded-sm border-[3px] p-1.5 shadow-2xl" style={{ background: C.cream, borderColor: C.gold }}>
            <div className="border p-5 md:p-8" style={{ borderColor: C.gold }}>
              <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                <div className="text-center md:text-left">
                  <h2 className="font-serif text-2xl font-bold uppercase leading-tight [text-wrap:balance] md:text-3xl" style={{ color: C.crimson }}>
                    Chứng thư truy xuất
                    <span className="block whitespace-nowrap text-xl md:text-2xl" style={{ color: C.green }}>Lô {config.lotCode}</span>
                  </h2>
                  <p className="mt-1 text-xs" style={{ color: C.muted }}>
                    {config.originShort} • Thu hái {config.harvestSummary}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div
                    className="flex h-[76px] w-[76px] flex-col items-center justify-center rounded-full border-2 border-double text-center"
                    style={{ borderColor: C.crimson, color: C.crimson }}
                  >
                    <span className="text-[11px] font-bold uppercase leading-tight">Đạt chuẩn</span>
                    <b className="font-serif text-xs leading-tight">ISO 22000</b>
                    <span className="text-[11px] font-semibold leading-tight">2018</span>
                  </div>
                  <a
                    href={config.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    title="Xem hồ sơ lô thật"
                    className="flex h-16 w-16 items-center justify-center rounded-md border bg-white"
                    style={{ borderColor: C.gold, color: C.ink }}
                  >
                    <QrCode className="h-11 w-11" />
                  </a>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-4">
                {config.traceabilitySteps.map((s, i) => {
                  const Icon = STEP_ICONS[i] || Sprout;
                  const on = s.step === activeStep;
                  return (
                    <button
                      key={s.step}
                      type="button"
                      onClick={() => setActiveStep(s.step)}
                      className="min-h-[44px] rounded-lg p-2 text-left transition"
                      style={{ background: on ? '#fff' : 'transparent', boxShadow: on ? `0 0 0 1px ${C.gold}` : 'none' }}
                    >
                      <span className="flex items-center gap-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white" style={{ background: C.crimson }}>
                          0{s.step}
                        </span>
                        <span className="h-px flex-1" style={{ background: C.gold }} />
                      </span>
                      <span className="mt-2 flex items-start gap-2">
                        <Icon className="mt-0.5 h-5 w-5 shrink-0" style={{ color: C.gold }} />
                        <span className="text-xs">
                          <b className="block" style={{ color: C.green }}>{s.title}</b>
                          <span style={{ color: C.muted }}>{s.metaTag}</span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 overflow-hidden rounded-lg border bg-white" style={{ borderColor: C.goldL }}>
                <div className="grid items-center md:grid-cols-5">
                  {step.imageUrl && (
                    <img src={step.imageUrl} alt={`Bước 0${step.step} — ${step.title}`} loading="lazy" className="aspect-[16/9] w-full object-cover md:col-span-3" />
                  )}
                  <div className={`p-5 ${step.imageUrl ? 'md:col-span-2' : 'md:col-span-5'}`}>
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em]" style={{ color: C.gold }}>
                      Bước 0{step.step} • {step.metaTag}
                    </span>
                    <h3 className="font-serif mt-1 text-xl font-bold" style={{ color: C.green }}>{step.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed" style={{ color: C.muted }}>{step.detail}</p>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-center text-[11px]" style={{ color: C.muted }}>
                Mỗi hộp quà đều dán tem QR định danh từng lô xuất xưởng.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ChapterImage src={config.chapters.lifestyleA} alt="Bộ quà trà" caption="Quà biếu • Tân Cương" />

      {/* NĂNG LỰC DOANH NGHIỆP */}
      <section id="nang-luc" className="py-[72px] md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          {sectionTitle('Trà Dược Việt Nam • Chuẩn mực quà tặng', 'Năng lực doanh nghiệp')}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {config.companyGallery.filter((g) => g.imageUrl).map((g) => (
              <figure key={g.id} className="text-center">
                <div className="overflow-hidden rounded-sm border" style={{ borderColor: C.gold }}>
                  <img src={g.imageUrl} alt={g.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </div>
                <figcaption className="mt-2 text-xs font-bold" style={{ color: C.green }}>{g.title}</figcaption>
                <p className="mt-0.5 text-[11px] leading-snug" style={{ color: C.muted }}>{g.caption}</p>
              </figure>
            ))}
          </div>

          <div className="mt-10 grid gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {config.timeline.map((t) => (
              <div key={t.year} className="text-center">
                <b className="font-serif text-2xl" style={{ color: t.highlight ? C.crimson : C.green }}>{t.year}</b>
                <div className="mx-auto my-1.5 h-px w-16" style={{ background: C.gold }} />
                <p className="text-xs font-bold" style={{ color: C.ink }}>{t.title}</p>
                <p className="mt-0.5 text-[11px] leading-snug" style={{ color: C.muted }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ChapterImage src={config.chapters.farmA} alt="Vùng nguyên liệu Thái Nguyên" caption="Vùng nguyên liệu • Thái Nguyên" />

      {/* HƯƠNG VỊ & CÁCH PHA */}
      <section id="huong-vi" className="py-[72px] md:py-24" style={{ background: C.cream2 }}>
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          {sectionTitle('Tinh hoa vị trà', 'Hương vị & nguồn gốc')}
          <div className="grid gap-4 md:grid-cols-3">
            {config.flavorOrigin.map((f) => {
              const img = photo(f.photoId);
              return (
                <div key={f.label} className="overflow-hidden rounded-lg border bg-white" style={{ borderColor: C.goldL }}>
                  {img && <img src={img} alt={f.title} loading="lazy" className="aspect-[16/10] w-full object-cover" />}
                  <div className="p-4">
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em]" style={{ color: C.gold }}>{f.label}</span>
                    <h3 className="font-serif mt-1 text-lg font-bold" style={{ color: C.green }}>{f.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed" style={{ color: C.muted }}>{f.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12">{sectionTitle('Nghệ thuật thưởng trà', 'Cách pha trọn hương cốm')}</div>
          <div className="grid gap-4 sm:grid-cols-3">
            {config.brewingGuide.map((b, i) => (
              <div key={i} className="overflow-hidden rounded-lg border bg-white" style={{ borderColor: C.goldL }}>
                {b.imageUrl && <img src={b.imageUrl} alt={`${b.label}: ${b.value}`} loading="lazy" className="aspect-[16/10] w-full object-cover" />}
                <div className="p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: C.crimson }}>{b.label}</p>
                  <p className="font-serif mt-0.5 text-2xl font-bold" style={{ color: C.green }}>{b.value}</p>
                  <p className="mt-1 text-xs" style={{ color: C.muted }}>{b.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ĐÁNH GIÁ — trước form; chỉ hiện đánh giá có nguồn */}
      {config.reviews.length > 0 && (
        <section id="danh-gia" className="py-[72px] md:py-24" style={{ background: C.cream2 }}>
          <div className="mx-auto max-w-5xl px-4 md:px-6">
            {sectionTitle('Khách hàng nói gì', 'Đánh giá từ khách hàng')}
          <div className="grid gap-3 md:grid-cols-3">
            {config.reviews.map((r) => (
              <div key={r.name} className="rounded-md border p-4 text-xs" style={{ background: C.cream, borderColor: C.gold }}>
                <div className="flex items-center gap-2.5">
                  {r.photoUrl ? (
                    <img src={r.photoUrl} alt={r.name} loading="lazy" className="h-9 w-9 rounded-full object-cover" />
                  ) : (
                    <span className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: C.green2 }}>
                      {r.name.charAt(0)}
                    </span>
                  )}
                  <div>
                    <b className="block" style={{ color: C.ink }}>{r.name}</b>
                    <span style={{ color: C.muted }}>{r.role}</span>
                  </div>
                  <span className="ml-auto flex" style={{ color: C.gold }}>
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-current" />
                    ))}
                  </span>
                </div>
                <p className="mt-2.5 leading-relaxed" style={{ color: C.muted }}>{r.comment}</p>
                {r.source && <p className="mt-1.5 text-[11px]" style={{ color: C.muted }}>Nguồn: {r.source}</p>}
              </div>
            ))}
          </div>
          </div>
        </section>
      )}

      {/* ĐẶT HÀNG */}
      <section id="dat-hang" className="relative py-[72px] md:py-24" style={{ background: C.green }}>
        <div className="relative mx-auto max-w-3xl px-4 md:px-6">
          <form onSubmit={submit} className="rounded-sm border-[3px] p-1.5 shadow-2xl" style={{ background: C.cream, borderColor: C.gold }}>
            <div className="space-y-4 border p-5 md:p-8" style={{ borderColor: C.gold }}>
              <h2 className="font-serif text-center text-2xl font-bold uppercase md:text-3xl" style={{ color: C.green }}>
                Đặt quà tặng & đơn hàng doanh nghiệp
              </h2>

              <div className="flex items-center justify-between gap-3 rounded-md border p-3 text-sm" style={{ borderColor: C.gold, background: C.cream2 }}>
                {photoFor(selected)?.imageUrl && (
                  <img src={photoFor(selected)?.imageUrl} alt={selected.label} className="h-14 w-14 shrink-0 rounded-sm object-cover" />
                )}
                <div className="min-w-0 flex-1">
                  <b className="block" style={{ color: C.ink }}>{selected.label}</b>
                  <span className="font-bold" style={{ color: C.crimson }}>{formatVND(selected.price)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => document.getElementById('qua-tang')?.scrollIntoView({ behavior: 'smooth' })}
                  className="min-h-[44px] shrink-0 px-2 text-xs font-bold underline"
                  style={{ color: C.green2 }}
                >
                  Đổi quy cách
                </button>
              </div>

              <div className="flex items-center gap-3 text-sm">
                <span className="font-semibold" style={{ color: C.muted }}>Số lượng</span>
                <div className="flex items-center rounded-md border bg-white" style={{ borderColor: C.goldL }}>
                  <button type="button" aria-label="Giảm số lượng" className="h-11 w-11 text-lg font-bold" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
                  <span className="w-10 text-center text-base font-bold">{quantity}</span>
                  <button type="button" aria-label="Tăng số lượng" className="h-11 w-11 text-lg font-bold" onClick={() => setQuantity((q) => Math.min(99, q + 1))}>+</button>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Họ và tên *"
                  autoComplete="name"
                  className="min-h-[48px] w-full rounded-md border bg-white px-3.5 py-3 text-base outline-none focus:border-[#16513a]"
                  style={{ borderColor: C.goldL }}
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Số điện thoại *"
                  autoComplete="tel"
                  className="min-h-[48px] w-full rounded-md border bg-white px-3.5 py-3 text-base outline-none focus:border-[#16513a]"
                  style={{ borderColor: C.goldL }}
                />
              </div>
              {showVat || note ? (
                <div>
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={2}
                    placeholder="Ghi chú / thông tin xuất hóa đơn VAT (tên công ty, MST)"
                    className="w-full rounded-md border bg-white px-3.5 py-3 text-base outline-none focus:border-[#16513a]"
                    style={{ borderColor: C.goldL }}
                  />
                  <p className="mt-1 text-xs" style={{ color: C.muted }}>{VAT_TEXT}</p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowVat(true)}
                  className="min-h-[44px] w-full text-center text-sm font-semibold underline"
                  style={{ color: C.green2 }}
                >
                  Cần xuất hóa đơn VAT hoặc ghi chú?
                </button>
              )}
              {error && <p className="text-center text-xs font-semibold" style={{ color: C.crimson }}>{error}</p>}
              <button
                type="submit"
                disabled={submitting}
                className="min-h-[52px] w-full rounded-md py-4 text-sm font-bold uppercase tracking-wider text-white shadow-md disabled:opacity-60"
                style={{ background: C.crimson }}
              >
                {submitting ? 'Đang gửi đơn...' : `Đặt mua — ${formatVND(total)}`}
              </button>
              <p className="text-center text-xs" style={{ color: C.muted }}>
                Kiểm tra hàng rồi thanh toán (COD). {RETURN_POLICY_TEXT}
              </p>
              <div className="flex items-center justify-center gap-6 text-sm">
                <a href={tel} className="inline-flex min-h-[44px] items-center font-bold underline" onClick={() => contact('Form Phone')}>Hotline {config.businessInfo.hotline}</a>
                <a href={config.businessInfo.zaloUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center font-bold underline" onClick={() => contact('Form Zalo')}>Zalo</a>
              </div>
            </div>
          </form>

        </div>
      </section>

      {/* FAQ */}
      <section className="py-[72px] md:py-24">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          {sectionTitle('Giải đáp nhanh', 'Câu hỏi thường gặp')}
          <div className="space-y-2.5">
            {config.faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.question} className="rounded-md border bg-white" style={{ borderColor: C.goldL }}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="flex min-h-[44px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-bold"
                    style={{ color: C.green }}
                  >
                    {f.question}
                    <ChevronDown className={`h-4 w-4 shrink-0 transition ${open ? 'rotate-180' : ''}`} />
                  </button>
                  {open && <p className="px-4 pb-4 text-xs leading-relaxed" style={{ color: C.muted }}>{f.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-4 py-8 text-center text-[11px] text-white/80" style={{ background: C.green, borderTop: `2px solid ${C.gold}` }}>
        <BrandLogo variant="white" className="mx-auto mb-3 h-16" />
        <p className="font-bold" style={{ color: C.goldL }}>{config.businessInfo.companyName}</p>
        <p className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" />{config.businessInfo.address}</span>
          <a href={tel} className="inline-flex min-h-[44px] items-center gap-1"><Phone className="h-3 w-3" />Hotline: {config.businessInfo.hotline}</a>
          <a href={`mailto:${config.businessInfo.email}`} className="inline-flex min-h-[44px] items-center gap-1"><Mail className="h-3 w-3" />{config.businessInfo.email}</a>
          <span>Website: {config.businessInfo.website}</span>
        </p>
        <p className="mt-2">{config.businessInfo.isoText}</p>
      </footer>

      {/* THANH ĐẶT HÀNG TRÊN ĐIỆN THOẠI */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex w-full max-w-full gap-2 overflow-hidden border-t p-2.5 md:hidden" style={{ background: C.green, borderColor: C.gold, paddingBottom: 'calc(0.625rem + env(safe-area-inset-bottom))' }}>
        <a
          href={config.businessInfo.zaloUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() => contact('Mobile Sticky Zalo')}
          className="flex min-h-[48px] min-w-0 flex-1 items-center justify-center rounded-md border text-center text-xs font-bold"
          style={{ borderColor: C.gold, color: C.goldL }}
        >
          Zalo
        </a>
        <button
          type="button"
          onClick={() => goOrder(true)}
          className="min-h-[48px] min-w-0 flex-[2] truncate rounded-md px-2 text-center text-xs font-bold text-white"
          style={{ background: C.crimson }}
        >
          Đặt quà ({formatVND(selected.price)})
        </button>
      </div>
    </div>
  );
}
