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
    <div className="min-h-screen bg-[#0D1B12] pb-20 text-[#F5F2EB] antialiased md:pb-0">
      <TrackingScripts fbPixelId={tracking.fbPixelId} tiktokPixelId={tracking.tiktokPixelId} />

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0D1B12]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <span className="text-sm font-bold tracking-[0.18em] text-[#F4EDE2] uppercase">
            TRÀ DƯỢC VIỆT NAM
          </span>
          <a
            href={`tel:${businessInfo.hotline.replace(/\s/g, '')}`}
            onClick={() => trackContact('Header Phone')}
            className="rounded-full bg-[#F4EDE2] px-4 py-1.5 text-xs font-bold text-[#0D1B12] transition hover:bg-white"
          >
            Hotline: {businessInfo.hotline}
          </a>
        </div>
      </header>

      {/* TẦNG 1: NỀN XANH RỪNG ĐẬM (#0D1B12) */}
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-12 md:items-center md:py-16">
        <div className="space-y-5 md:col-span-6">
          <span className="inline-block rounded-full border border-[#F4EDE2]/25 bg-white/5 px-3.5 py-1 text-[11px] font-semibold tracking-widest text-[#D8CBB8] uppercase">
            Đặc Sản Thái Nguyên • Truy Xuất 8 Bước
          </span>

          <h1 className="font-serif text-3xl font-bold leading-tight text-[#F5F2EB] md:text-5xl">
            {productName}
          </h1>

          <p className="text-sm leading-relaxed text-[#D8CBB8] md:text-base">{tagline}</p>

          <div className="flex items-baseline gap-3 pt-1">
            <span className="text-3xl font-extrabold text-[#F4EDE2] md:text-4xl">
              {formatVND(selectedVariant.price)}
            </span>
            {selectedVariant.originalPrice && (
              <span className="text-base text-white/40 line-through">
                {formatVND(selectedVariant.originalPrice)}
              </span>
            )}
          </div>

          <ul className="space-y-2 border-l-2 border-[#D8CBB8]/40 pl-4 text-sm text-[#E8E2D5]">
            {highlights.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={scrollToOrder}
              className="w-full rounded-full bg-[#F4EDE2] px-7 py-4 text-sm font-bold tracking-wide text-[#0D1B12] shadow-lg transition hover:bg-white md:w-auto"
            >
              ĐẶT HÀNG NGAY — COD TOÀN QUỐC →
            </button>
          </div>
        </div>

        <div className="relative md:col-span-6">
          <div className="relative mx-auto flex aspect-square max-w-md items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-transparent p-6">
            {heroMedia.type === 'video' ? (
              <video
                src={heroMedia.src}
                poster={heroMedia.poster}
                controls
                playsInline
                preload="metadata"
                className="h-full w-full rounded-2xl object-cover"
              />
            ) : (
              <Image
                src={activeProductImage}
                alt={productName}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain p-6 drop-shadow-[0_24px_32px_rgba(0,0,0,0.65)] transition-all duration-300"
              />
            )}
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {variants.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedVariant(v)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  v.id === selectedVariant.id
                    ? 'bg-[#F4EDE2] text-[#0D1B12]'
                    : 'border border-white/20 text-[#D8CBB8] hover:border-white/50'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {mascot && (
        <section className="border-t border-white/10 py-14">
          <div className="mx-auto grid max-w-5xl gap-8 px-4 md:grid-cols-12 md:items-center">
            <div className="relative mx-auto aspect-square w-44 overflow-hidden rounded-2xl border border-white/10 bg-white/5 md:col-span-4 md:w-full">
              <Image src={mascot.image} alt="Linh vật Trà Dược Việt Nam" fill className="object-contain p-3" />
            </div>
            <div className="space-y-4 md:col-span-8">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#D8CBB8] uppercase">
                Câu Chuyện Mỗi Ấm Trà
              </p>
              <h2 className="font-serif text-2xl font-bold text-[#F5F2EB] md:text-3xl">
                {mascot.headline}
              </h2>
              {mascot.paragraphs.map((p, i) => (
                <p key={i} className="text-sm leading-relaxed text-[#D8CBB8]">
                  {p}
                </p>
              ))}
              <blockquote className="border-l-2 border-[#F4EDE2] pl-4 text-sm italic text-[#F5F2EB]">
                “{mascot.quote}”
              </blockquote>
            </div>
          </div>
        </section>
      )}

      {traceabilitySteps && traceabilitySteps.length > 0 && (
        <section className="border-t border-white/10 bg-[#0A140D] py-14">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-8 text-center">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#D8CBB8] uppercase">
                The Journey of Tea
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-[#F5F2EB] md:text-4xl">
                Minh Bạch 8 Bước Truy Xuất Nguồn Gốc
              </h2>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {traceabilitySteps.map((s) => {
                const isActive = activeStep === s.step;
                return (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setActiveStep(s.step)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      isActive
                        ? 'border-[#F4EDE2] bg-white/10'
                        : 'border-white/10 bg-white/[0.03] hover:border-white/30'
                    }`}
                  >
                    <div className="mb-2 flex items-center gap-2.5">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                          isActive ? 'bg-[#F4EDE2] text-[#0D1B12]' : 'bg-white/10 text-[#F4EDE2]'
                        }`}
                      >
                        {s.step}
                      </span>
                      <h3 className="text-sm font-bold text-[#F5F2EB]">{s.title}</h3>
                    </div>
                    <p className="text-xs leading-relaxed text-[#D8CBB8]">{s.description}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* TẦNG 2: NỀN KEM ẤM (#F4EDE2) */}
      <div className="bg-[#F4EDE2] text-[#14261B]">
        <div className="mx-auto max-w-6xl space-y-14 px-4 py-14">
          <section className="space-y-6">
            <div className="text-center">
              <p className="text-xs font-bold tracking-[0.2em] text-emerald-900/70 uppercase">
                The Culture of Tea
              </p>
              <h2 className="mt-1 font-serif text-2xl font-bold md:text-3xl">Hương Vị & Nguồn Gốc</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-[#14261B]/10 bg-white/70 p-5">
                <p className="text-xs font-bold tracking-wider text-emerald-900 uppercase">Vùng nguyên liệu</p>
                <p className="mt-2 text-sm leading-relaxed text-[#2C3E32]">{flavorOrigin.origin}</p>
              </div>
              <div className="rounded-2xl border border-[#14261B]/10 bg-white/70 p-5">
                <p className="text-xs font-bold tracking-wider text-emerald-900 uppercase">Hương & Vị nước</p>
                <p className="mt-2 text-sm leading-relaxed text-[#2C3E32]">{flavorOrigin.tasteNotes}</p>
              </div>
              <div className="rounded-2xl border border-[#14261B]/10 bg-white/70 p-5">
                <p className="text-xs font-bold tracking-wider text-emerald-900 uppercase">Thu hái & Sao sấy</p>
                <p className="mt-2 text-sm leading-relaxed text-[#2C3E32]">{flavorOrigin.harvestInfo}</p>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-[#14261B]/10 bg-white/80 p-6 md:p-8">
            <h2 className="font-serif text-xl font-bold md:text-2xl">Cách Pha Trà Ngon Chuẩn Vị</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {brewingGuide.map((b, i) => (
                <div key={i} className="rounded-2xl bg-[#F4EDE2]/70 p-4">
                  <p className="text-xs font-bold text-emerald-900 uppercase">{b.label}</p>
                  <p className="mt-1 text-sm font-semibold text-[#14261B]">{b.value}</p>
                </div>
              ))}
            </div>
          </section>

          <section
            id="order-form"
            className="rounded-3xl border border-[#14261B]/15 bg-white p-6 shadow-md md:p-10"
          >
            <h2 className="text-center font-serif text-2xl font-bold md:text-3xl">
              Chọn Quy Cách & Đặt Hàng Nhanh
            </h2>

            {realOffers && realOffers.length > 0 && (
              <div className="mt-5 space-y-1.5 rounded-2xl border border-amber-300/70 bg-amber-50 p-4">
                <p className="text-xs font-bold text-amber-900 uppercase">Ưu đãi đang áp dụng</p>
                {realOffers.map((o, i) => (
                  <p key={i} className="text-sm text-amber-950">
                    • <strong>{o.title}:</strong> {o.detail}
                  </p>
                ))}
              </div>
            )}

            <div className="mt-6 grid gap-8 md:grid-cols-2">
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
                          ? 'border-[#0D1B12] bg-[#F4EDE2]/60 ring-1 ring-[#0D1B12]'
                          : 'border-slate-200 hover:border-[#0D1B12]/40'
                      }`}
                    >
                      <div>
                        <span className="block text-sm font-bold text-[#14261B]">{v.label}</span>
                        {v.badge && (
                          <span className="mt-1 inline-block rounded-full bg-[#0D1B12] px-2.5 py-0.5 text-[10px] font-semibold text-[#F4EDE2]">
                            {v.badge}
                          </span>
                        )}
                      </div>
                      <div className="text-right">
                        <span className="block text-base font-extrabold text-[#0D1B12]">
                          {formatVND(v.price)}
                        </span>
                        {v.originalPrice && (
                          <span className="text-xs text-slate-400 line-through">
                            {formatVND(v.originalPrice)}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}

                <div className="flex items-center justify-between rounded-2xl bg-[#F4EDE2]/50 px-4 py-3 text-sm">
                  <span className="font-semibold">Số lượng:</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="h-8 w-8 rounded-full border border-[#14261B]/20 bg-white font-bold"
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-bold">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="h-8 w-8 rounded-full border border-[#14261B]/20 bg-white font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <p className="text-xs text-slate-600">
                  Chỉ cần để lại tên và số điện thoại. Nhân viên Trà Dược VN sẽ gọi xác nhận địa chỉ giao hàng.
                </p>
                <input
                  type="text"
                  required
                  placeholder="Họ và tên *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3.5 text-sm focus:border-[#0D1B12] focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  placeholder="Số điện thoại *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3.5 text-sm focus:border-[#0D1B12] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-[#0D1B12] py-4 text-sm font-bold tracking-wide text-[#F4EDE2] transition hover:bg-emerald-950 disabled:opacity-60"
                >
                  {submitting ? 'ĐANG GỬI ĐƠN...' : `HOÀN TẤT ĐẶT HÀNG — ${formatVND(totalPrice)}`}
                </button>
                {errorMsg && <p className="text-center text-xs font-medium text-red-600">{errorMsg}</p>}
              </form>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-center font-serif text-2xl font-bold md:text-3xl">
              Khách Hàng Đã Thưởng Trà Nói Gì?
            </h2>
            <div className="grid gap-5 md:grid-cols-3">
              {reviews.map((r, i) => (
                <div key={i} className="flex flex-col justify-between rounded-2xl border border-[#14261B]/10 bg-white p-5">
                  <div>
                    <p className="text-xs font-bold text-amber-500">{'★'.repeat(r.rating)}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#2C3E32]">“{r.comment}”</p>
                    {r.image && (
                      <div className="relative mt-3 aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100">
                        <Image src={r.image} alt={`Đánh giá của ${r.name}`} fill className="object-cover" />
                      </div>
                    )}
                  </div>
                  <p className="mt-4 text-xs font-bold text-[#14261B]">
                    {r.name} {r.location ? `• ${r.location}` : ''}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid gap-4 rounded-2xl border border-[#14261B]/10 bg-white/80 p-6 md:grid-cols-3">
            <div>
              <h3 className="text-sm font-bold text-[#0D1B12]">Giao hàng toàn quốc</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{policySummary.shipping}</p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#0D1B12]">Thanh toán khi nhận (COD)</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{policySummary.payment}</p>
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#0D1B12]">Chính sách đổi trả</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{policySummary.returns}</p>
            </div>
          </section>

          <section className="rounded-2xl border border-[#14261B]/10 bg-white p-6 md:p-8">
            <h2 className="mb-4 font-serif text-xl font-bold">Câu Hỏi Thường Gặp</h2>
            <div className="divide-y divide-slate-200">
              {faqs.map((faq, i) => (
                <div key={i} className="py-3.5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="flex w-full items-center justify-between text-left text-sm font-bold text-[#14261B]"
                  >
                    <span>{faq.question}</span>
                    <span className="ml-4 text-lg">{openFaq === i ? '−' : '+'}</span>
                  </button>
                  {openFaq === i && (
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">{faq.answer}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <footer className="border-t border-white/10 bg-[#0D1B12] py-12 text-xs text-[#D8CBB8]">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <p className="text-sm font-bold tracking-wider text-[#F4EDE2]">{businessInfo.companyName}</p>
            <p>Mã số thuế: {businessInfo.taxId}</p>
            <p>Địa chỉ: {businessInfo.address}</p>
            <p>
              Hotline:{' '}
              <a
                href={`tel:${businessInfo.hotline.replace(/\s/g, '')}`}
                onClick={() => trackContact('Footer Phone')}
                className="font-bold text-white underline"
              >
                {businessInfo.hotline}
              </a>{' '}
              • Website: {businessInfo.website}
            </p>
          </div>
          <div className="space-y-2 md:text-right">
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
      </footer>

      <div className="fixed bottom-6 right-6 z-40 hidden flex-col gap-2 md:flex">
        <a
          href={businessInfo.zaloUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() => trackContact('Desktop Zalo')}
          className="rounded-full bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg hover:bg-blue-700"
        >
          Chat Zalo
        </a>
        {businessInfo.messengerUrl && (
          <a
            href={businessInfo.messengerUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackContact('Desktop Messenger')}
            className="rounded-full bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg hover:bg-indigo-700"
          >
            Messenger
          </a>
        )}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-50 flex items-center gap-2 border-t border-slate-200 bg-white p-2.5 shadow-lg md:hidden">
        <a
          href={`tel:${businessInfo.hotline.replace(/\s/g, '')}`}
          onClick={() => trackContact('Mobile Sticky Phone')}
          className="flex-1 rounded-full border border-[#0D1B12] py-3 text-center text-xs font-bold text-[#0D1B12]"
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
          className="flex-[2] rounded-full bg-[#0D1B12] py-3 text-center text-xs font-bold text-[#F4EDE2]"
        >
          Đặt ngay ({formatVND(selectedVariant.price)})
        </button>
      </div>
    </div>
  );
}
