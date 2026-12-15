'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import TrackingScripts from './TrackingScripts';
import { LandingPageProps, ProductVariant } from '@/types/landing';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    ttq?: { track: (event: string, data?: Record<string, unknown>) => void };
  }
}

const formatVND = (n: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n);

const getCookie = (name: string) => {
  if (typeof document === 'undefined') return '';
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? decodeURIComponent(match[2]) : '';
};

export default function LandingTemplate(props: LandingPageProps) {
  const {
    slug,
    productName,
    tagline,
    heroMedia,
    highlights,
    flavorOrigin,
    mascot,
    traceabilitySteps,
    traceabilityTicket,
    companyProfile,
    brewingGuide,
    variants,
    realOffers,
    reviews,
    policySummary,
    faqs,
    businessInfo,
    tracking,
  } = props;

  const router = useRouter();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(variants[0]);
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeStep, setActiveStep] = useState<number>(1);
  const [scanning, setScanning] = useState(false);
  const [utmData, setUtmData] = useState<Record<string, string>>({});

  const totalPrice = selectedVariant.price * quantity;
  const activeProductImage = selectedVariant.image || heroMedia.src;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'];
    const captured: Record<string, string> = {};
    let hasNew = false;

    keys.forEach((k) => {
      const val = params.get(k);
      if (val) {
        captured[k] = val;
        hasNew = true;
      }
    });

    if (hasNew) {
      sessionStorage.setItem('tdvn_utm', JSON.stringify(captured));
      setUtmData(captured);
    } else {
      const saved = sessionStorage.getItem('tdvn_utm');
      if (saved) setUtmData(JSON.parse(saved));
    }
  }, []);

  const trackContact = (channel: string) => {
    window.fbq?.('track', 'Contact', { content_name: `${productName} - ${channel}` });
    window.ttq?.track('Contact', { content_name: `${productName} - ${channel}` });
  };

  const scrollToOrder = () => {
    window.fbq?.('track', 'InitiateCheckout', { value: totalPrice, currency: 'VND' });
    document.getElementById('order-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const triggerScan = () => {
    setScanning(true);
    setTimeout(() => setScanning(false), 2600);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!name.trim() || !phone.trim()) return;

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
          variant: selectedVariant.label,
          quantity,
          totalPrice,
          name: name.trim(),
          phone: phone.trim(),
          utm: utmData,
          fbp: getCookie('_fbp'),
          fbc: getCookie('_fbc') || (utmData.fbclid ? `fb.1.${Date.now()}.${utmData.fbclid}` : ''),
          sourceUrl: window.location.href,
          fbPixelId: tracking.fbPixelId,
        }),
      });

      if (!res.ok) throw new Error('Gửi đơn thất bại');

      window.fbq?.(
        'track',
        'Lead',
        { content_name: productName, value: totalPrice, currency: 'VND' },
        { eventID: eventId }
      );
      window.ttq?.track('SubmitForm', { value: totalPrice, currency: 'VND' });

      router.push(
        `/${slug}/cam-on?name=${encodeURIComponent(name.trim())}&product=${encodeURIComponent(
          `${productName} (${selectedVariant.label} x${quantity})`
        )}`
      );
    } catch {
      setErrorMsg(`Chưa gửi được đơn. Anh/chị gọi trực tiếp ${businessInfo.hotline} để được hỗ trợ ngay.`);
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-td-bg pb-20 text-td-text md:pb-0">
      <TrackingScripts fbPixelId={tracking.fbPixelId} tiktokPixelId={tracking.tiktokPixelId} />

      {/* HEADER KÍNH MỜ */}
      <header className="sticky top-0 z-50 border-b border-td-text/10 bg-white/95 backdrop-blur-md shadow-[0_10px_30px_-22px_rgba(21,37,26,0.3)]">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-td-gold bg-[#fbf8f1] font-serif text-sm font-bold text-td-leaf-d">
              TD
            </div>
            <div>
              <span className="block font-serif text-base font-semibold leading-none text-td-leaf-d md:text-lg">
                Trà Dược Việt Nam
              </span>
              <span className="hidden text-[11px] tracking-wider text-td-text2 sm:block">
                Trà sạch cho người sành
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm font-medium text-td-text md:flex">
            <a href="#nguon-goc" className="transition hover:text-td-leaf">Truy xuất 8 bước</a>
            <a href="#doanh-nghiep" className="transition hover:text-td-leaf">Năng lực xưởng</a>
            <a href="#huong-vi" className="transition hover:text-td-leaf">Hương vị</a>
            <a href="#danh-gia" className="transition hover:text-td-leaf">Đánh giá</a>
          </nav>

          <a
            href={`tel:${businessInfo.hotline.replace(/\s/g, '')}`}
            onClick={() => trackContact('Header Phone')}
            className="inline-flex items-center gap-2 rounded-full bg-td-leaf px-4 py-2 text-xs font-semibold text-white shadow-[0_12px_24px_-12px_rgba(63,140,51,0.85)] transition hover:-translate-y-0.5 hover:bg-td-leaf-d"
          >
            <span>Hotline: {businessInfo.hotline}</span>
          </a>
        </div>
      </header>

      {/* ==================== 1. HERO EDITORIAL SÁNG ==================== */}
      <section
        className="relative overflow-hidden py-10 md:py-16"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, #ffffff 0%, #fbf8f1 56%, #eef5e2 100%)',
        }}
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-12 md:items-center md:px-6">
          <div className="space-y-5 md:col-span-6">
            <span className="eyebrow">Đặc sản Thái Nguyên • Truy xuất 8 bước</span>

            <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-td-text md:text-5xl lg:text-[3.4rem]">
              {productName}
            </h1>

            <p className="max-w-lg text-sm leading-relaxed text-td-text2 md:text-base">
              {tagline}
            </p>

            <div className="flex flex-wrap items-baseline gap-3 pt-1">
              <span className="font-serif text-3xl font-bold text-td-leaf-d md:text-4xl">
                {formatVND(selectedVariant.price)}
              </span>
              {selectedVariant.originalPrice && (
                <span className="text-base text-td-text2/60 line-through">
                  {formatVND(selectedVariant.originalPrice)}
                </span>
              )}
              {selectedVariant.badge && (
                <span className="rounded-full bg-[#c23b30] px-3 py-1 text-[11px] font-bold text-white">
                  {selectedVariant.badge}
                </span>
              )}
            </div>

            <ul className="space-y-2.5 rounded-2xl border border-td-text/10 bg-white/80 p-4 text-sm text-td-text shadow-sm">
              {highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-td-fresh" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={scrollToOrder}
                className="w-full rounded-full bg-td-leaf px-8 py-4 text-sm font-semibold text-white shadow-[0_14px_30px_-14px_rgba(63,140,51,0.85)] transition hover:-translate-y-0.5 hover:bg-td-leaf-d md:w-auto"
              >
                Đặt mua ngay — COD toàn quốc →
              </button>
              <a
                href="#nguon-goc"
                className="w-full rounded-full border border-td-leaf px-6 py-3.5 text-center text-sm font-semibold text-td-leaf-d transition hover:bg-td-leaf hover:text-white md:w-auto"
              >
                Xem lý lịch gói trà
              </a>
            </div>
          </div>

          <div className="relative md:col-span-6">
            <div className="relative mx-auto aspect-square max-w-md rounded-[30px] border border-td-gold/60 bg-white p-6 shadow-editorial">
              <div className="pointer-events-none absolute -right-4 -top-4 z-10 hidden h-28 w-28 place-items-center rounded-full bg-[#fbf8f1] shadow-md sm:grid">
                <svg className="animate-spin-slow h-full w-full p-1" viewBox="0 0 120 120">
                  <defs>
                    <path
                      id="sealPath"
                      d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0"
                    />
                  </defs>
                  <text className="fill-td-leaf text-[9px] font-bold tracking-[0.22em]">
                    <textPath href="#sealPath">
                      TRÀ SẠCH CHO NGƯỜI SÀNH • TỪ ĐỒI CHÈ THÁI NGUYÊN •
                    </textPath>
                  </text>
                </svg>
                <span className="absolute font-serif text-lg font-bold text-td-leaf-d">ISO</span>
              </div>

              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[22px] bg-[#f7f2e5]">
                {heroMedia.type === 'video' ? (
                  <video
                    src={heroMedia.src}
                    poster={heroMedia.poster}
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <Image
                    src={activeProductImage}
                    alt={productName}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain p-5 drop-shadow-[0_20px_28px_rgba(21,37,26,0.22)] transition-transform duration-500 hover:scale-105"
                  />
                )}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {variants.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVariant(v)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    v.id === selectedVariant.id
                      ? 'bg-td-leaf text-white shadow-sm'
                      : 'border border-td-text/15 bg-white text-td-text2 hover:border-td-leaf hover:text-td-leaf-d'
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2. DẢI USP XANH RỪNG SÂU ==================== */}
      <section className="bg-td-deep py-12 text-[#f3f8ea]">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 sm:grid-cols-2 lg:grid-cols-4 md:px-6">
          {[
            { title: 'Hơn 30 năm', desc: 'Kinh nghiệm nuôi trồng & chế biến từ 1990' },
            { title: '6.893+ đơn', desc: 'Đơn hàng giao tới người sành trà mỗi tháng' },
            { title: 'ISO 22000', desc: 'Xưởng đạt chuẩn ATTP & giám sát kiểm nghiệm' },
            { title: '48 giờ', desc: 'Đổi trả miễn phí nhanh chóng bất kể lý do' },
          ].map((u, idx) => (
            <div
              key={idx}
              className="rounded-[22px] border border-white/15 bg-white/[0.07] p-6 text-center transition hover:-translate-y-1 hover:bg-white/[0.11]"
            >
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-td-fresh font-serif text-base font-bold text-[#10260f]">
                0{idx + 1}
              </div>
              <b className="block font-serif text-2xl font-semibold text-td-lime">{u.title}</b>
              <span className="mt-1.5 block text-xs leading-relaxed text-[#f3f8ea]/80">{u.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== 3. TRUY XUẤT NGUỒN GỐC 8 BƯỚC + VÉ LÝ LỊCH ==================== */}
      {traceabilitySteps && traceabilitySteps.length > 0 && (
        <section
          id="nguon-goc"
          className="py-16 md:py-24"
          style={{ background: 'linear-gradient(180deg, #f2f6e6 0%, #edf3df 100%)' }}
        >
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <div className="mb-12 grid gap-4 md:grid-cols-2 md:items-end">
              <div>
                <span className="eyebrow">Truy xuất nguồn gốc</span>
                <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-td-text md:text-5xl">
                  Mỗi gói trà <br />
                  có một <em className="italic text-td-leaf">lý lịch.</em>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-td-text2 md:justify-self-end md:text-base">
                Lật mặt sau gói trà, quét mã in trên tem: bạn sẽ biết trà được hái ở nương nào,
                sao ngày nào, ai kiểm nghiệm và tổ đóng gói nào chịu trách nhiệm.
              </p>
            </div>

            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <ol className="grid gap-2.5 sm:grid-cols-2 lg:col-span-7">
                {traceabilitySteps.map((s) => {
                  const isOn = activeStep === s.step;
                  return (
                    <li key={s.step}>
                      <button
                        type="button"
                        onClick={() => setActiveStep(s.step)}
                        className={`flex w-full items-start gap-3.5 rounded-[20px] border p-4 text-left transition ${
                          isOn
                            ? 'border-td-fresh bg-white shadow-[0_18px_36px_-24px_rgba(30,77,34,0.45)]'
                            : 'border-td-text/10 bg-white/65 hover:bg-white'
                        }`}
                      >
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-serif text-sm font-bold transition ${
                            isOn ? 'bg-td-leaf text-white' : 'bg-td-bg2 text-td-leaf-d'
                          }`}
                        >
                          0{s.step}
                        </span>
                        <div>
                          <b className="block text-sm font-bold text-td-text">{s.title}</b>
                          <p className="mt-1 text-xs leading-relaxed text-td-text2">
                            {s.description}
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>

              <div className="lg:col-span-5">
                <div className="tk-paper relative rounded-2xl border border-td-text/15 p-6 shadow-[0_30px_50px_-28px_rgba(21,37,26,0.35)] transition-transform duration-500 hover:rotate-0 lg:-rotate-1">
                  <div className="pointer-events-none absolute right-4 top-4 flex h-20 w-20 -rotate-12 flex-col items-center justify-center rounded-full border-[3px] border-double border-[#b3342b]/80 text-center text-[#b3342b]/85">
                    <span className="text-[8px] font-bold tracking-widest uppercase">Đạt chuẩn</span>
                    <b className="font-serif text-base leading-none">ISO</b>
                    <span className="text-[8px] font-semibold">TRÀ DƯỢC</span>
                  </div>

                  <div className="border-b-2 border-td-text pb-3 pr-20">
                    <small className="block text-[10px] font-bold tracking-[0.16em] text-td-leaf-d uppercase">
                      Hồ sơ lô thành phẩm
                    </small>
                    <b className="font-serif text-xl font-semibold text-td-text">
                      {productName}
                    </b>
                  </div>

                  <dl className="mt-3 divide-y divide-dotted divide-td-text/25 text-xs">
                    <div className="grid grid-cols-3 py-2.5">
                      <dt className="font-semibold text-td-text2 uppercase">Mã lô</dt>
                      <dd className="col-span-2 font-mono font-bold text-td-text">
                        {traceabilityTicket?.lotCode || 'TP-181126-01'}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 py-2.5">
                      <dt className="font-semibold text-td-text2 uppercase">Vùng trồng</dt>
                      <dd className="col-span-2 font-medium text-td-text">
                        {traceabilityTicket?.originShort || 'Xóm Hồng Thái, Tân Cương, Thái Nguyên'}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 py-2.5">
                      <dt className="font-semibold text-td-text2 uppercase">Thu hái</dt>
                      <dd className="col-span-2 font-medium text-td-text">
                        {traceabilityTicket?.harvestDate || 'Ghi nhận nhật ký từng ngày hái'}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 py-2.5">
                      <dt className="font-semibold text-td-text2 uppercase">Tiêu chuẩn</dt>
                      <dd className="col-span-2 font-medium text-td-leaf-d">
                        {traceabilityTicket?.standard || 'Hệ thống quản lý ATTP chuẩn ISO 22000:2018'}
                      </dd>
                    </div>
                    <div className="grid grid-cols-3 py-2.5">
                      <dt className="font-semibold text-td-text2 uppercase">Đóng gói</dt>
                      <dd className="col-span-2 font-medium text-td-text">
                        {traceabilityTicket?.packSpec || 'Tự kiểm đạt 6/6 chỉ tiêu xuất xưởng'}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-4 flex items-center justify-between gap-4 border-t-2 border-dashed border-td-text/20 pt-4">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-td-text/15 bg-white p-1.5">
                      <svg viewBox="0 0 100 100" className="h-full w-full fill-td-text">
                        <rect x="6" y="6" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="6" />
                        <rect x="14" y="14" width="10" height="10" />
                        <rect x="68" y="6" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="6" />
                        <rect x="76" y="14" width="10" height="10" />
                        <rect x="6" y="68" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="6" />
                        <rect x="14" y="76" width="10" height="10" />
                        <rect x="42" y="10" width="8" height="8" />
                        <rect x="52" y="20" width="8" height="14" />
                        <rect x="42" y="42" width="16" height="16" />
                        <rect x="66" y="46" width="10" height="10" />
                        <rect x="82" y="54" width="10" height="18" />
                        <rect x="48" y="70" width="14" height="10" />
                        <rect x="68" y="78" width="18" height="12" />
                      </svg>
                      {scanning && (
                        <div className="animate-scan absolute inset-x-0 top-0 h-1 bg-td-fresh shadow-[0_0_12px_3px_rgba(124,189,61,0.75)]" />
                      )}
                    </div>

                    <div className="flex-1 space-y-2">
                      <p className="text-xs leading-relaxed text-td-text2">
                        Quét mã trên bao bì để đối chiếu hình ảnh thực tế tại xưởng & phiếu kiểm nghiệm.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={triggerScan}
                          className="rounded-full border border-td-leaf px-3.5 py-1.5 text-xs font-semibold text-td-leaf-d transition hover:bg-td-leaf hover:text-white"
                        >
                          {scanning ? 'Đang quét mã...' : 'Quét thử mã QR'}
                        </button>
                        {traceabilityTicket?.verifyUrl && (
                          <a
                            href={traceabilityTicket.verifyUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-full bg-td-bg2 px-3.5 py-1.5 text-xs font-semibold text-td-leaf-d hover:bg-td-lime"
                          >
                            Xem lô thật ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ==================== 4. HÌNH ẢNH & NĂNG LỰC DOANH NGHIỆP ==================== */}
      {companyProfile && (
        <section id="doanh-nghiep" className="bg-td-bg py-16 md:py-24">
          <div className="mx-auto max-w-6xl space-y-12 px-4 md:px-6">
            <div className="grid gap-4 md:grid-cols-2 md:items-end">
              <div>
                <span className="eyebrow">Về Trà Dược Việt Nam</span>
                <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-td-text md:text-4xl">
                  {companyProfile.headline}
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-td-text2 md:text-base">
                {companyProfile.summary}
              </p>
            </div>

            {/* Gallery 4 thẻ 4:3 */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {companyProfile.gallery.map((g, i) => (
                <figure
                  key={i}
                  className="group overflow-hidden rounded-[22px] border border-td-text/10 bg-white shadow-editorial transition hover:-translate-y-1.5"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-td-bg2">
                    {g.image ? (
                      <Image
                        src={g.image}
                        alt={g.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-td-bg2 to-[#dce8c7] p-4 text-center">
                        <span className="font-serif text-sm italic text-td-leaf-d">
                          Ảnh thực tế: {g.title}
                        </span>
                      </div>
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-td-deep/85 px-2.5 py-1 text-[10px] font-bold tracking-wider text-td-lime uppercase backdrop-blur-sm">
                      {g.tag}
                    </span>
                  </div>
                  <figcaption className="p-4">
                    <b className="block font-serif text-base font-semibold text-td-text">{g.title}</b>
                    <p className="mt-1 text-xs leading-relaxed text-td-text2">{g.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>

            {/* Chứng nhận VietGAP & ISO 22000:2018 */}
            <div className="grid gap-5 md:grid-cols-2">
              {companyProfile.certifications.map((cert, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 rounded-[24px] border border-td-gold/50 bg-[#fbf8f1] p-6 shadow-sm"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-td-leaf font-serif text-sm font-bold text-white">
                    {cert.code}
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-td-leaf-d">{cert.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-td-text2 md:text-sm">
                      {cert.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Timeline lịch sử 1990 - 2025 trên nền xanh rừng sâu */}
            <div className="rounded-[30px] bg-td-deep p-6 text-[#f3f8ea] md:p-10">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="eyebrow eyebrow-light">Hành trình phát triển</span>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-white md:text-3xl">
                    Hơn 30 năm gìn giữ <em className="italic text-td-lime">vị trà Thái Nguyên</em>
                  </h3>
                </div>
                <span className="rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold text-td-lime">
                  1990 — 2025
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {companyProfile.milestones.map((m, i) => (
                  <div
                    key={i}
                    className={`rounded-2xl border p-5 transition ${
                      m.highlight
                        ? 'border-td-lime/60 bg-white/10'
                        : 'border-white/15 bg-white/[0.04] hover:bg-white/[0.08]'
                    }`}
                  >
                    <span className="font-serif text-3xl font-bold text-td-lime">{m.year}</span>
                    <b className="mt-2 block text-sm font-bold text-white">{m.title}</b>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#f3f8ea]/75">
                      {m.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ==================== 5. HƯƠNG VỊ & CÁCH THƯỞNG TRÀ ==================== */}
      <section id="huong-vi" className="border-t border-td-text/10 bg-td-bg py-16 md:py-20">
        <div className="mx-auto max-w-6xl space-y-14 px-4 md:px-6">
          <div className="text-center">
            <span className="eyebrow">Hương vị & Nguồn gốc</span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-td-text md:text-4xl">
              Tinh hoa từ <em className="italic text-td-leaf">đồi chè Thái Nguyên</em>
            </h2>
            <i className="orn-divider" />
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              { k: 'Vùng nguyên liệu', v: flavorOrigin.origin },
              { k: 'Hương & Vị trà', v: flavorOrigin.tasteNotes },
              { k: 'Thu hái & Sao sấy', v: flavorOrigin.harvestInfo },
            ].map((box, i) => (
              <div
                key={i}
                className="rounded-[24px] border border-td-text/10 bg-white p-6 shadow-editorial transition hover:-translate-y-1"
              >
                <p className="text-xs font-bold tracking-widest text-td-leaf-d uppercase">{box.k}</p>
                <p className="mt-3 text-sm leading-relaxed text-td-text2">{box.v}</p>
              </div>
            ))}
          </div>

          {mascot && (
            <div className="rounded-[28px] border border-td-text/10 bg-white p-6 shadow-editorial md:p-10">
              <div className="grid gap-8 md:grid-cols-12 md:items-center">
                <div className="relative mx-auto aspect-square w-44 overflow-hidden rounded-2xl bg-td-bg2 md:col-span-4 md:w-full">
                  <Image src={mascot.image} alt="Linh vật Trà Dược" fill className="object-contain p-3" />
                </div>
                <div className="space-y-3 md:col-span-8">
                  <span className="eyebrow">Chuyện trà sạch</span>
                  <h3 className="font-serif text-2xl font-semibold text-td-text md:text-3xl">
                    {mascot.headline}
                  </h3>
                  {mascot.paragraphs.map((p, i) => (
                    <p key={i} className="text-sm leading-relaxed text-td-text2">{p}</p>
                  ))}
                  <blockquote className="border-l-4 border-td-fresh bg-td-bg2/70 px-4 py-3 font-serif text-base italic text-td-leaf-d">
                    “{mascot.quote}”
                  </blockquote>
                </div>
              </div>
            </div>
          )}

          <div id="cach-pha" className="rounded-[28px] border border-td-text/10 bg-td-bg2/70 p-6 md:p-10">
            <div className="mb-6">
              <span className="eyebrow">Nghệ thuật thưởng trà</span>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-td-text md:text-3xl">
                Cách pha để trọn <em className="italic text-td-leaf">hương cốm</em>
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {brewingGuide.map((b, i) => (
                <div key={i} className="rounded-2xl bg-white p-5 shadow-sm">
                  <span className="text-xs font-bold tracking-wider text-td-leaf uppercase">
                    Bước {i + 1} • {b.label}
                  </span>
                  <p className="mt-1.5 text-sm font-semibold text-td-text">{b.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 6. CHỌN QUY CÁCH & FORM ĐẶT HÀNG RÚT GỌN ==================== */}
      <section id="order-form" className="bg-td-bg2 py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <div className="rounded-[30px] border border-td-text/10 bg-white p-6 shadow-editorial md:p-10">
            <div className="text-center">
              <span className="eyebrow">Đặt hàng trực tiếp từ xưởng</span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-td-text md:text-4xl">
                Chọn quy cách & <em className="italic text-td-leaf">Đặt nhanh</em>
              </h2>
            </div>

            {realOffers && realOffers.length > 0 && (
              <div className="mt-6 space-y-1.5 rounded-2xl border border-td-gold/60 bg-[#fbf8f1] p-4">
                <p className="text-xs font-bold tracking-wider text-td-leaf-d uppercase">
                  Ưu đãi áp dụng trực tiếp
                </p>
                {realOffers.map((o, i) => (
                  <p key={i} className="text-sm text-td-text">
                    • <strong>{o.title}:</strong> {o.detail}
                  </p>
                ))}
              </div>
            )}

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div className="space-y-3">
                {variants.map((v) => {
                  const active = v.id === selectedVariant.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariant(v)}
                      className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
                        active
                          ? 'border-td-leaf bg-td-bg2/70 ring-1 ring-td-leaf'
                          : 'border-td-text/15 bg-white hover:border-td-fresh'
                      }`}
                    >
                      <div>
                        <span className="block text-sm font-bold text-td-text">{v.label}</span>
                        {v.badge && (
                          <span className="mt-1 inline-block rounded-full bg-td-leaf px-2.5 py-0.5 text-[10px] font-bold text-white">
                            {v.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-right">
                        <span className="block font-serif text-lg font-bold text-td-leaf-d">
                          {formatVND(v.price)}
                        </span>
                        {v.originalPrice && (
                          <span className="text-xs text-td-text2/60 line-through">
                            {formatVND(v.originalPrice)}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}

                <div className="flex items-center justify-between rounded-2xl bg-td-bg px-4 py-3 text-sm">
                  <span className="font-semibold text-td-text">Số lượng:</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="h-8 w-8 rounded-full border border-td-text/20 bg-white font-bold hover:border-td-leaf"
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-bold">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="h-8 w-8 rounded-full border border-td-text/20 bg-white font-bold hover:border-td-leaf"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col justify-between space-y-4">
                <div className="space-y-3.5">
                  <p className="text-xs leading-relaxed text-td-text2">
                    Chỉ cần để lại <strong>Họ tên</strong> và <strong>Số điện thoại</strong>. Tư vấn viên Trà Dược Việt Nam sẽ gọi xác nhận địa chỉ giao hàng và hỗ trợ xuất hóa đơn VAT miễn phí nếu cần.
                  </p>
                  <input
                    type="text"
                    required
                    placeholder="Họ và tên *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-2xl border border-td-text/20 bg-td-bg px-4 py-3.5 text-sm focus:border-td-leaf focus:bg-white focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Số điện thoại *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-2xl border border-td-text/20 bg-td-bg px-4 py-3.5 text-sm focus:border-td-leaf focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="space-y-2.5 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-full bg-td-leaf py-4 text-sm font-bold tracking-wide text-white shadow-[0_14px_30px_-14px_rgba(63,140,51,0.85)] transition hover:-translate-y-0.5 hover:bg-td-leaf-d disabled:opacity-60"
                  >
                    {submitting ? 'Đang gửi đơn...' : `Hoàn tất đặt hàng — ${formatVND(totalPrice)}`}
                  </button>
                  <p className="text-center text-[11px] text-td-text2">
                    Kiểm tra đúng sản phẩm & quét mã QR trước khi thanh toán (COD)
                  </p>
                  {errorMsg && <p className="text-center text-xs font-medium text-red-600">{errorMsg}</p>}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 7. ĐÁNH GIÁ, CHÍNH SÁCH & FAQ ==================== */}
      <section id="danh-gia" className="bg-td-bg py-16 md:py-20">
        <div className="mx-auto max-w-6xl space-y-14 px-4 md:px-6">
          <div className="text-center">
            <span className="eyebrow">Cảm nhận thực tế</span>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-td-text md:text-4xl">
              Người sành trà <em className="italic text-td-leaf">nói gì?</em>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {reviews.map((r, i) => (
              <div
                key={i}
                className="flex flex-col justify-between rounded-[24px] border border-td-text/10 bg-white p-6 shadow-editorial"
              >
                <div>
                  <p className="text-sm tracking-widest text-td-star">{'★'.repeat(r.rating)}</p>
                  <p className="mt-3 text-sm leading-relaxed text-td-text2">“{r.comment}”</p>
                  {r.image && (
                    <div className="relative mt-4 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-td-bg2">
                      <Image src={r.image} alt={`Đánh giá của ${r.name}`} fill className="object-cover" />
                    </div>
                  )}
                </div>
                <p className="mt-4 border-t border-td-text/10 pt-3 text-xs font-bold text-td-leaf-d">
                  {r.name} {r.location ? `• ${r.location}` : ''}
                </p>
              </div>
            ))}
          </div>

          <div className="grid gap-4 rounded-[28px] border border-td-text/10 bg-white p-6 shadow-editorial md:grid-cols-3">
            <div>
              <h3 className="font-serif text-lg font-semibold text-td-leaf-d">Giao hàng toàn quốc</h3>
              <p className="mt-1 text-xs leading-relaxed text-td-text2">{policySummary.shipping}</p>
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-td-leaf-d">Thanh toán khi nhận (COD)</h3>
              <p className="mt-1 text-xs leading-relaxed text-td-text2">{policySummary.payment}</p>
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-td-leaf-d">Đổi trả 48h</h3>
              <p className="mt-1 text-xs leading-relaxed text-td-text2">{policySummary.returns}</p>
            </div>
          </div>

          <div className="rounded-[28px] border border-td-text/10 bg-white p-6 shadow-editorial md:p-8">
            <h2 className="mb-4 font-serif text-2xl font-semibold text-td-text">Câu hỏi thường gặp</h2>
            <div className="divide-y divide-td-text/10">
              {faqs.map((faq, i) => (
                <div key={i} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="flex w-full items-center justify-between text-left text-sm font-bold text-td-text hover:text-td-leaf-d"
                  >
                    <span>{faq.question}</span>
                    <span className="ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-td-bg2 text-td-leaf-d">
                      {openFaq === i ? '−' : '+'}
                    </span>
                  </button>
                  {openFaq === i && (
                    <p className="mt-2.5 text-xs leading-relaxed text-td-text2 md:text-sm">
                      {faq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 8. FOOTER XANH SÂU + WATERMARK ==================== */}
      <footer className="overflow-hidden bg-td-deep2 pt-14 text-xs text-[#f3f8ea]/80">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-2 md:px-6">
          <div className="space-y-2">
            <p className="font-serif text-xl font-semibold text-white">{businessInfo.companyName}</p>
            <p>Mã số thuế: {businessInfo.taxId}</p>
            <p>Địa chỉ: {businessInfo.address}</p>
            <p>
              Hotline:{' '}
              <a
                href={`tel:${businessInfo.hotline.replace(/\s/g, '')}`}
                onClick={() => trackContact('Footer Phone')}
                className="font-bold text-td-lime underline"
              >
                {businessInfo.hotline}
              </a>{' '}
              • Website: {businessInfo.website}
            </p>
          </div>
          <div className="space-y-2 md:text-right">
            <p className="text-[11px] font-bold tracking-[0.16em] text-td-lime uppercase">
              Cam kết chất lượng
            </p>
            {businessInfo.certifications?.map((c, i) => (
              <p key={i}>• {c}</p>
            ))}
            <p className="pt-2">
              <Link href="/chinh-sach-bao-mat" className="underline hover:text-white">
                Chính sách bảo mật thông tin
              </Link>
            </p>
          </div>
        </div>

        <div className="watermark-text mt-10 select-none text-center font-serif text-4xl font-semibold tracking-tight sm:text-6xl md:text-8xl">
          Trà Dược Việt Nam
        </div>

        <div className="border-t border-white/15 py-5 text-center text-[11px] text-[#f3f8ea]/65">
          © {new Date().getFullYear()} {businessInfo.companyName}. Trà sạch cho người sành.
        </div>
      </footer>

      {/* NÚT CHAT NỔI DESKTOP */}
      <div className="fixed bottom-6 right-6 z-40 hidden flex-col gap-2 md:flex">
        <a
          href={businessInfo.zaloUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackContact('Desktop Zalo')}
          className="rounded-full bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-700"
        >
          Chat Zalo
        </a>
        {businessInfo.messengerUrl && (
          <a
            href={businessInfo.messengerUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackContact('Desktop Messenger')}
            className="rounded-full bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-700"
          >
            Messenger
          </a>
        )}
      </div>

      {/* THANH ĐẶT HÀNG CỐ ĐỊNH TRÊN MOBILE */}
      <div className="fixed inset-x-0 bottom-0 z-50 flex items-center gap-2 border-t border-td-text/10 bg-white/95 p-2.5 backdrop-blur-md shadow-lg md:hidden">
        <a
          href={`tel:${businessInfo.hotline.replace(/\s/g, '')}`}
          onClick={() => trackContact('Mobile Sticky Phone')}
          className="flex-1 rounded-full border border-td-leaf py-3 text-center text-xs font-bold text-td-leaf-d"
        >
          Gọi ngay
        </a>
        <a
          href={businessInfo.zaloUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackContact('Mobile Sticky Zalo')}
          className="flex-1 rounded-full bg-blue-600 py-3 text-center text-xs font-bold text-white"
        >
          Zalo
        </a>
        <button
          type="button"
          onClick={scrollToOrder}
          className="flex-[2] rounded-full bg-td-leaf py-3 text-center text-xs font-bold text-white"
        >
          Đặt ngay ({formatVND(selectedVariant.price)})
        </button>
      </div>
    </div>
  );
}
