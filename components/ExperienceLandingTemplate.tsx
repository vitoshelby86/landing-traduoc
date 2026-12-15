'use client';

import React, { useState, useEffect } from 'react';
import {
  Phone,
  ShieldCheck,
  QrCode,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  X,
  Truck,
  CreditCard,
  RefreshCw,
  MessageCircle,
  Star,
  Thermometer,
  Clock,
  Scale,
  ArrowLeft,
  ArrowRight,
  Code2,
  MapPin,
  Award,
  Check,
  Upload,
  Activity,
  ExternalLink,
  ShoppingBag,
  Sprout,
  FileCheck2,
  Building2,
  Mail,
  Sparkles,
  Maximize2,
  Images,
} from 'lucide-react';
import TrackingScripts from './TrackingScripts';
import { RealPhotoSlot, SpinningIsoSeal } from './VisualArtwork';
import SectionVisualCard from './SectionVisualCard';
import { LandingPageConfig } from '@/types/landing';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    ttq?: { track: (event: string, data?: Record<string, unknown>) => void };
  }
}

const formatVND = (amount: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);

const getCookie = (name: string) => {
  if (typeof document === 'undefined') return '';
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? decodeURIComponent(match[2]) : '';
};

interface TrackingLogEntry {
  time: string;
  event: string;
  detail: string;
}

interface OrderResultState {
  customerName: string;
  customerPhone: string;
  productSummary: string;
  totalPrice: number;
  payload: Record<string, unknown>;
}

export default function ExperienceLandingTemplate({ config }: { config: LandingPageConfig }) {
  const [selectedVariant, setSelectedVariant] = useState(config.variants[0]);
  const [activePhotoId, setActivePhotoId] = useState(config.heroPhotos[0]?.id || 'tin100g');
  const [quantity, setQuantity] = useState(1);
  const [activeStep, setActiveStep] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [scanning, setScanning] = useState(false);

  // Tải ảnh sản phẩm thật theo từng khung ảnh
  const [customHeroImages, setCustomHeroImages] = useState<Record<string, string>>({});
  // Tải ảnh doanh nghiệp thật cho 4 thẻ gallery
  const [companyImages, setCompanyImages] = useState<Record<string, string>>({});
  // Lightbox phóng to ảnh trải nghiệm
  const [lightboxData, setLightboxData] = useState<{
    title: string;
    caption: string;
    imageUrl?: string;
    visualType?: string;
    companyType?: string;
  } | null>(null);

  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState<OrderResultState | null>(null);
  const [showPayloadPreview, setShowPayloadPreview] = useState(false);

  const [trackingToast, setTrackingToast] = useState<string | null>(null);
  const [showTrackingLog, setShowTrackingLog] = useState(false);
  const [trackingEvents, setTrackingEvents] = useState<TrackingLogEntry[]>([
    {
      time: '--:--:--',
      event: 'PageView',
      detail: `Meta Pixel + TikTok Pixel (/${config.slug})`,
    },
  ]);

  const [utmParams, setUtmParams] = useState({
    utm_source: 'facebook',
    utm_medium: 'cpc',
    utm_campaign: `${config.slug.replace(/-/g, '_')}_exp`,
    utm_content: '',
    utm_term: '',
    fbclid: '',
  });

  useEffect(() => {
    setTrackingEvents([
      {
        time: new Date().toLocaleTimeString('vi-VN'),
        event: 'PageView',
        detail: `Meta Pixel + TikTok Pixel (/${config.slug})`,
      },
    ]);

    try {
      const params = new URLSearchParams(window.location.search);
      const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'];
      const captured: Record<string, string> = {};
      keys.forEach((k) => {
        const val = params.get(k);
        if (val) captured[k] = val;
      });
      if (Object.keys(captured).length > 0) {
        sessionStorage.setItem('tdvn_utm', JSON.stringify(captured));
        setUtmParams((prev) => ({ ...prev, ...captured }));
      } else {
        const saved = sessionStorage.getItem('tdvn_utm');
        if (saved) {
          setUtmParams((prev) => ({ ...prev, ...JSON.parse(saved) }));
        }
      }
    } catch {
      // Bỏ qua nếu môi trường chặn storage
    }
  }, [config.slug]);

  const logEvent = (event: string, detail: string) => {
    setTrackingEvents((prev) => [
      { time: new Date().toLocaleTimeString('vi-VN'), event, detail },
      ...prev.slice(0, 11),
    ]);
  };

  const triggerContactEvent = (channel: string) => {
    window.fbq?.('track', 'Contact', { content_name: `${config.productName} - ${channel}` });
    window.ttq?.track('Contact', { content_name: `${config.productName} - ${channel}` });
    setTrackingToast(`Đã bắn sự kiện Contact (${channel}) → Meta & TikTok Pixel`);
    logEvent('Contact', `${channel} → Meta Pixel + TikTok Pixel`);
    setTimeout(() => setTrackingToast(null), 3000);
  };

  const scrollToSection = (id: string, fireCheckout = false) => {
    if (fireCheckout) {
      const val = selectedVariant.price * quantity;
      window.fbq?.('track', 'InitiateCheckout', { value: val, currency: 'VND' });
      logEvent('InitiateCheckout', `${selectedVariant.label} (${formatVND(val)})`);
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectVariant = (variant: (typeof config.variants)[number]) => {
    setSelectedVariant(variant);
    if (variant.photoId) {
      setActivePhotoId(variant.photoId);
    }
  };

  const handleHeroImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setCustomHeroImages((prev) => ({ ...prev, [activePhotoId]: url }));
  };

  const handleCompanyImageUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setCompanyImages((prev) => ({ ...prev, [id]: url }));
  };

  const handleQrScan = () => {
    setScanning(true);
    setTimeout(() => setScanning(false), 2600);
  };

  const activePhoto =
    config.heroPhotos.find((p) => p.id === activePhotoId) || config.heroPhotos[0];
  const currentHeroImg = customHeroImages[activePhoto.id] || activePhoto.imageUrl;
  const totalPrice = selectedVariant.price * quantity;
  const activeStepData =
    config.traceabilitySteps.find((s) => s.step === activeStep) || config.traceabilitySteps[0];

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\s+/g, '');

    if (!cleanName) {
      setFormError('Vui lòng nhập họ và tên của bạn.');
      return;
    }
    if (!/^(0|\+84)[0-9]{8,10}$/.test(cleanPhone)) {
      setFormError('Số điện thoại chưa đúng định dạng (ví dụ: 0912345678).');
      return;
    }

    setSubmitting(true);
    const eventId = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const fbp = getCookie('_fbp');
    const fbc =
      getCookie('_fbc') ||
      (utmParams.fbclid ? `fb.1.${Date.now()}.${utmParams.fbclid}` : '');

    const orderBody = {
      eventId,
      slug: config.slug,
      productName: config.productName,
      variant: selectedVariant.label,
      quantity,
      totalPrice,
      name: cleanName,
      phone: cleanPhone,
      utm: utmParams,
      fbp,
      fbc,
      sourceUrl: typeof window !== 'undefined' ? window.location.href : '',
      fbPixelId: config.tracking.fbPixelId,
    };

    try {
      await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderBody),
      }).catch(() => null);

      window.fbq?.(
        'track',
        'Lead',
        { content_name: config.productName, value: totalPrice, currency: 'VND' },
        { eventID: eventId }
      );
      window.ttq?.track('SubmitForm', { value: totalPrice, currency: 'VND' });

      setOrderResult({
        customerName: cleanName,
        customerPhone: cleanPhone,
        productSummary: `${config.productName} (${selectedVariant.label} x${quantity})`,
        totalPrice,
        payload: {
          endpoint: '/api/order',
          ...orderBody,
        },
      });
      logEvent('Lead', `Meta CAPI + TikTok SubmitForm (${formatVND(totalPrice)})`);
    } finally {
      setSubmitting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (orderResult) {
    return (
      <div className="min-h-screen bg-[#fbfaf3] px-4 py-14 text-[#15251a]">
        <div className="mx-auto max-w-xl rounded-3xl border border-[#15251a]/10 bg-white p-7 shadow-[0_24px_50px_-30px_rgba(21,37,26,0.3)] sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#eef5e2] text-[#3f8c33]">
            <CheckCircle2 className="h-9 w-9" />
          </div>

          <h1 className="font-serif mt-5 text-center text-3xl font-semibold text-[#15251a] sm:text-4xl">
            Đặt Hàng Thành Công
          </h1>
          <p className="mt-3 text-center text-sm leading-relaxed text-[#4b5b4d]">
            Cảm ơn <strong className="text-[#15251a]">{orderResult.customerName}</strong> đã đặt{' '}
            <strong className="text-[#15251a]">{orderResult.productSummary}</strong>. Nhân viên{' '}
            {config.businessInfo.companyName} sẽ gọi tới số{' '}
            <strong className="text-[#2c6e2a]">{orderResult.customerPhone}</strong> để xác nhận địa chỉ giao hàng.
          </p>

          <div className="mt-6 rounded-2xl border border-[#15251a]/10 bg-[#fbfaf3] p-5 text-sm">
            <div className="flex items-center justify-between border-b border-[#15251a]/10 pb-3">
              <span className="text-[#4b5b4d]">Tổng thanh toán (COD)</span>
              <span className="font-serif text-2xl font-bold text-[#2c6e2a]">
                {formatVND(orderResult.totalPrice)}
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-[#4b5b4d]">
              <span>Cần hỗ trợ gấp hoặc xuất VAT</span>
              <a
                href={`tel:${config.businessInfo.hotline.replace(/\s+/g, '')}`}
                className="font-bold text-[#2c6e2a] underline"
              >
                Hotline {config.businessInfo.hotline}
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setOrderResult(null);
              setName('');
              setPhone('');
              setShowPayloadPreview(false);
            }}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#3f8c33] py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#2c6e2a]"
          >
            <ArrowLeft className="h-4 w-4" />
            Quay lại trang sản phẩm
          </button>

          <div className="mt-6 border-t border-[#15251a]/10 pt-5">
            <button
              type="button"
              onClick={() => setShowPayloadPreview(!showPayloadPreview)}
              className="flex w-full items-center justify-between rounded-2xl border border-[#15251a]/10 bg-[#eef5e2]/70 px-4 py-3 text-xs font-semibold text-[#15251a] transition hover:bg-[#eef5e2]"
            >
              <span className="inline-flex items-center gap-2">
                <Code2 className="h-4 w-4 text-[#2c6e2a]" />
                Payload gửi về /api/order (Google Sheet + Meta CAPI)
              </span>
              {showPayloadPreview ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>

            {showPayloadPreview && (
              <div className="mt-3 overflow-x-auto rounded-2xl bg-[#173e1b] p-4 text-[11px] leading-relaxed text-[#cfe88a]">
                <pre>{JSON.stringify(orderResult.payload, null, 2)}</pre>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  const uspIcons = [ShoppingBag, Sprout, ShieldCheck, FileCheck2];
  const uspStats = [
    { title: '6.893+', desc: 'Đơn hàng giao thành công mỗi tháng trên toàn quốc' },
    { title: 'Hơn 20', desc: 'Vùng trồng liên kết đạt chuẩn VietGAP tại Thái Nguyên' },
    { title: 'ISO 22000:2018', desc: 'Xưởng sản xuất khép kín, kiểm nghiệm định kỳ nghiêm ngặt' },
    { title: 'VAT 0đ & 48h', desc: 'Xuất hóa đơn VAT miễn phí & hỗ trợ đổi trả trong 48 giờ' },
  ];

  return (
    <div className="min-h-screen bg-[#fbfaf3] pb-20 text-[#15251a] md:pb-0">
      <TrackingScripts
        fbPixelId={config.tracking.fbPixelId}
        tiktokPixelId={config.tracking.tiktokPixelId}
      />

      {trackingToast && (
        <div className="fixed left-1/2 top-20 z-50 -translate-x-1/2 rounded-full bg-[#1e4d22] px-5 py-2.5 text-xs font-medium text-[#f3f8ea] shadow-xl">
          {trackingToast}
        </div>
      )}

      {/* 1. HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#15251a]/10 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#d6b86a] bg-[#fbfaf3] font-serif text-sm font-bold text-[#2c6e2a]">
              TD
            </div>
            <div>
              <p className="font-serif text-base font-semibold leading-tight text-[#2c6e2a]">
                Trà Dược Việt Nam
              </p>
              <p className="text-[11px] tracking-wide text-[#4b5b4d]">Trà sạch cho người sành</p>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#15251a] md:flex">
            <button onClick={() => scrollToSection('doanh-nghiep')} className="hover:text-[#3f8c33]">
              Doanh nghiệp
            </button>
            <button onClick={() => scrollToSection('nguon-goc')} className="hover:text-[#3f8c33]">
              Truy xuất 8 bước
            </button>
            <button onClick={() => scrollToSection('huong-vi')} className="hover:text-[#3f8c33]">
              Hương vị &amp; Pha trà
            </button>
            <button onClick={() => scrollToSection('danh-gia')} className="hover:text-[#3f8c33]">
              Đánh giá
            </button>
          </nav>

          <a
            href={`tel:${config.businessInfo.hotline.replace(/\s+/g, '')}`}
            onClick={() => triggerContactEvent('Hotline Header')}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#3f8c33] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#2c6e2a]"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Hotline: {config.businessInfo.hotline}</span>
          </a>
        </div>
      </header>

      {/* 2. HERO TRẢI NGHIỆM ĐA ẢNH */}
      <section
        className="border-b border-[#15251a]/10 py-10 md:py-16"
        style={{
          background: 'radial-gradient(ellipse at 50% 35%, #ffffff 0%, #fbf8f1 55%, #eef5e2 100%)',
        }}
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-12 md:items-center">
          <div className="space-y-5 md:col-span-6">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#2c6e2a]">
              <span className="h-[2px] w-7 rounded-full bg-[#7cbd3d]" />
              <span>{config.eyebrow}</span>
            </div>

            <h1 className="font-serif text-4xl font-semibold leading-[1.08] text-[#15251a] sm:text-5xl">
              {config.productName}
            </h1>

            <p className="text-sm leading-relaxed text-[#4b5b4d] sm:text-base">{config.tagline}</p>

            <div className="flex flex-wrap items-baseline gap-3 pt-1">
              <span className="font-serif text-4xl font-bold text-[#2c6e2a]">
                {formatVND(selectedVariant.price)}
              </span>
              {selectedVariant.originalPrice && (
                <span className="text-sm text-[#4b5b4d]/60 line-through">
                  {formatVND(selectedVariant.originalPrice)}
                </span>
              )}
              <span className="rounded-full bg-[#eef5e2] px-3 py-1 text-xs font-semibold text-[#2c6e2a]">
                {selectedVariant.label}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#15251a]">
                <Star className="h-3.5 w-3.5 fill-[#f2b632] text-[#f2b632]" />
                {config.rating}
              </span>
            </div>

            <ul className="space-y-2.5 rounded-2xl border border-[#15251a]/10 bg-white p-5 text-sm text-[#15251a] shadow-[0_18px_40px_-30px_rgba(21,37,26,0.35)]">
              {config.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#eef5e2] text-[#3f8c33]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('order-form', true)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#3f8c33] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-12px_rgba(63,140,51,0.75)] transition hover:-translate-y-0.5 hover:bg-[#2c6e2a] sm:w-auto"
              >
                <span>Đặt mua ngay — COD toàn quốc</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('nguon-goc')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#3f8c33] bg-transparent px-6 py-3.5 text-sm font-semibold text-[#2c6e2a] transition hover:bg-[#3f8c33] hover:text-white sm:w-auto"
              >
                <QrCode className="h-4 w-4" />
                <span>Xem lý lịch lô {config.lotCode}</span>
              </button>
            </div>
          </div>

          {/* Cột phải: Gallery trải nghiệm sản phẩm nhiều góc chụp + Phóng to */}
          <div className="md:col-span-6">
            <div className="relative rounded-3xl border border-[#15251a]/10 bg-white p-5 shadow-[0_24px_50px_-32px_rgba(21,37,26,0.4)] sm:p-6">
              <div className="absolute -right-2 -top-4 z-20 sm:-right-4 sm:-top-5">
                <SpinningIsoSeal />
              </div>

              <div className="relative flex min-h-[300px] flex-col items-center justify-between rounded-2xl bg-[#f7f2e5] p-5 sm:min-h-[340px]">
                <div className="flex w-full items-center justify-between gap-2 text-[11px] text-[#4b5b4d]">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 font-semibold text-[#2c6e2a]">
                    <Images className="h-3.5 w-3.5" />
                    {activePhoto.label}
                  </span>

                  <div className="flex items-center gap-1.5 pr-20 sm:pr-24">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxData({
                          title: activePhoto.label,
                          caption: activePhoto.caption,
                          imageUrl: currentHeroImg,
                          visualType: activePhoto.visualType,
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-full border border-[#15251a]/15 bg-white/95 px-2.5 py-1 font-semibold text-[#15251a] transition hover:border-[#3f8c33] hover:text-[#2c6e2a]"
                    >
                      <Maximize2 className="h-3 w-3" />
                      <span>Phóng to</span>
                    </button>

                    <label className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#15251a]/15 bg-white/95 px-2.5 py-1 font-semibold text-[#2c6e2a] transition hover:bg-[#3f8c33] hover:text-white">
                      <Upload className="h-3 w-3" />
                      <span>Đổi ảnh</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleHeroImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                <div className="my-3 w-full flex-1">
                  <RealPhotoSlot
                    src={currentHeroImg}
                    alt={activePhoto.label}
                    label={activePhoto.label}
                    aspectClass="aspect-[4/3]"
                  />
                </div>

                <p className="text-center text-xs text-[#4b5b4d]">{activePhoto.caption}</p>
              </div>

              {/* Strip ảnh nhỏ để khách bấm chuyển trải nghiệm */}
              <div className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {config.heroPhotos.map((ph) => {
                  const isSelected = ph.id === activePhoto.id;
                  const thumbUrl = customHeroImages[ph.id] || ph.imageUrl;
                  return (
                    <button
                      key={ph.id}
                      type="button"
                      onClick={() => setActivePhotoId(ph.id)}
                      className={`group flex flex-col items-center rounded-xl border p-2 text-center transition ${
                        isSelected
                          ? 'border-[#3f8c33] bg-[#eef5e2]/80 ring-1 ring-[#3f8c33]'
                          : 'border-[#15251a]/10 bg-[#fbfaf3] hover:border-[#7cbd3d]'
                      }`}
                    >
                      <div className="flex h-12 w-full items-center justify-center overflow-hidden rounded-lg bg-white/80">
                        {thumbUrl ? (
                          <img
                            src={thumbUrl}
                            alt={ph.label}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <span className="font-serif text-[11px] font-bold text-[#2c6e2a]">
                            {ph.label.split(' ')[0]}
                          </span>
                        )}
                      </div>
                      <span className="mt-1 line-clamp-1 text-[10px] font-semibold text-[#15251a]">
                        {ph.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Chuyển quy cách nhanh */}
              <div className="mt-4 flex flex-wrap justify-center gap-2 border-t border-[#15251a]/10 pt-4">
                {config.variants.map((v) => {
                  const active = v.id === selectedVariant.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => handleSelectVariant(v)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                        active
                          ? 'bg-[#3f8c33] text-white shadow-sm'
                          : 'border border-[#15251a]/15 bg-[#fbfaf3] text-[#4b5b4d] hover:border-[#3f8c33] hover:text-[#2c6e2a]'
                      }`}
                    >
                      {v.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DẢI USP (#1e4d22) */}
      <section className="bg-[#1e4d22] py-12 text-[#f3f8ea]">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 sm:grid-cols-2 lg:grid-cols-4">
          {uspStats.map((u, i) => {
            const Icon = uspIcons[i % uspIcons.length];
            return (
              <div
                key={i}
                className="flex flex-col items-center rounded-3xl border border-[#f3f8ea]/15 bg-white/[0.06] p-6 text-center transition hover:-translate-y-1 hover:bg-white/[0.1]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#7cbd3d] text-[#10260f]">
                  <Icon className="h-5 w-5" />
                </div>
                <p
                  className={`font-serif mt-3.5 text-2xl font-semibold ${
                    i % 2 === 0 ? 'text-[#cfe88a]' : 'text-white'
                  }`}
                >
                  {u.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#f3f8ea]/80">{u.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. DOANH NGHIỆP, GALLERY ẢNH & TIMELINE 1990–2025 */}
      <section id="doanh-nghiep" className="scroll-mt-16 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#2c6e2a]">
                <span className="h-[2px] w-7 rounded-full bg-[#7cbd3d]" />
                <span>Về doanh nghiệp • {config.businessInfo.website}</span>
              </div>
              <h2 className="font-serif mt-3 text-4xl font-semibold leading-tight text-[#15251a] sm:text-5xl">
                Hơn 30 năm gìn giữ <em className="italic text-[#3f8c33]">trà sạch Thái Nguyên</em>
              </h2>
            </div>
            <div className="space-y-2 text-sm leading-relaxed text-[#4b5b4d] md:col-span-5">
              <p>
                <strong className="text-[#15251a]">{config.businessInfo.companyName}</strong> vận hành chuỗi giá trị khép kín từ hơn 20 vùng trồng VietGAP đến xưởng đạt chuẩn ISO 22000:2018.
              </p>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2c6e2a]">
                <Sparkles className="h-3.5 w-3.5" />
                Hỗ trợ xuất hóa đơn VAT miễn phí cho cá nhân &amp; doanh nghiệp.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {config.companyGallery.map((card) => {
              const imgSrc = companyImages[card.id] || card.imageUrl;
              return (
                <div
                  key={card.id}
                  className="group flex flex-col overflow-hidden rounded-[22px] border border-[#15251a]/10 bg-white shadow-[0_20px_45px_-32px_rgba(21,37,26,0.38)] transition hover:-translate-y-1"
                >
                  <div className="relative">
                    <RealPhotoSlot
                      src={imgSrc}
                      alt={card.title}
                      label={card.title}
                      aspectClass="aspect-[4/3]"
                      onUpload={(e) => handleCompanyImageUpload(card.id, e)}
                      uploadText="Ảnh thật"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxData({
                          title: card.title,
                          caption: card.caption,
                          imageUrl: imgSrc,
                        })
                      }
                      title="Phóng to ảnh"
                      className="absolute right-2.5 top-2.5 rounded-full bg-white/95 p-1.5 text-[#15251a] shadow-sm transition hover:bg-[#eef5e2]"
                    >
                      <Maximize2 className="h-3 w-3" />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <span className="text-[10px] font-bold tracking-widest text-[#3f8c33]">
                      {card.tag}
                    </span>
                    <h3 className="font-serif mt-1 text-lg font-semibold leading-snug text-[#15251a]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4b5b4d]">{card.caption}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Hành trình 1990 – 2025 */}
          <div className="mt-12 overflow-hidden rounded-3xl bg-[#1e4d22] p-6 text-[#f3f8ea] shadow-lg sm:p-10">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#cfe88a]">
                  <span className="h-[2px] w-7 rounded-full bg-[#cfe88a]" />
                  <span>Hành trình phát triển</span>
                </div>
                <h3 className="font-serif mt-2 text-3xl font-semibold text-white">
                  Dấu mốc <em className="italic text-[#cfe88a]">1990 – 2025</em>
                </h3>
              </div>
              <p className="text-xs text-[#f3f8ea]/75">
                Lướt ngang để xem trọn 7 cột mốc phát triển
              </p>
            </div>

            <div className="mt-8 overflow-x-auto pb-2">
              <div className="grid min-w-[860px] grid-cols-7 gap-4 border-t border-[#f3f8ea]/20 pt-6">
                {config.timeline.map((m, idx) => (
                  <div key={idx} className="relative">
                    <span
                      className={`absolute -top-[33px] left-0 h-3.5 w-3.5 rounded-full border-2 ${
                        m.highlight
                          ? 'border-white bg-[#cfe88a] shadow-[0_0_0_5px_rgba(207,232,138,0.25)]'
                          : 'border-[#7cbd3d] bg-[#1e4d22]'
                      }`}
                    />
                    <p
                      className={`font-serif text-2xl font-bold ${
                        m.highlight ? 'text-[#cfe88a]' : 'text-white'
                      }`}
                    >
                      {m.year}
                    </p>
                    <p className="mt-1.5 text-xs font-bold uppercase tracking-wide text-[#cfe88a]">
                      {m.title}
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#f3f8ea]/80">{m.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2 Chứng nhận VietGAP & ISO 22000:2018 */}
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="flex items-start gap-4 rounded-3xl border border-[#15251a]/10 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eef5e2] text-[#2c6e2a]">
                <Sprout className="h-6 w-6" />
              </div>
              <div>
                <span className="rounded-full bg-[#eef5e2] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#2c6e2a]">
                  Chứng nhận vùng trồng
                </span>
                <h3 className="font-serif mt-2 text-xl font-semibold text-[#15251a]">
                  Tiêu chuẩn VietGAP
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4b5b4d]">
                  Liên kết hơn 20 đơn vị vùng trồng tại Thái Nguyên, kiểm soát nhật ký chăm bón và thời gian cách ly trước thu hái.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-3xl border border-[#15251a]/10 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#eef5e2] text-[#2c6e2a]">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <span className="rounded-full bg-[#eef5e2] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#2c6e2a]">
                  Chứng nhận nhà xưởng
                </span>
                <h3 className="font-serif mt-2 text-xl font-semibold text-[#15251a]">
                  {config.businessInfo.isoText}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4b5b4d]">
                  Hệ thống quản lý An toàn thực phẩm chuẩn quốc tế, khép kín từ sơ chế, sao sấy đến đóng gói từng lô thành phẩm.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TRUY XUẤT NGUỒN GỐC 8 BƯỚC */}
      <section
        id="nguon-goc"
        className="scroll-mt-16 py-16 md:py-24"
        style={{ background: 'linear-gradient(180deg, #f2f6e6 0%, #edf3df 100%)' }}
      >
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-12 grid gap-4 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#2c6e2a]">
                <span className="h-[2px] w-7 rounded-full bg-[#7cbd3d]" />
                <span>Truy xuất nguồn gốc 8 bước</span>
              </div>
              <h2 className="font-serif mt-3 text-4xl font-semibold leading-tight text-[#15251a] sm:text-5xl">
                Mỗi gói trà có một <em className="italic text-[#3f8c33]">lý lịch.</em>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#4b5b4d] md:col-span-5">
              Lật mặt sau bao bì, quét mã QR in trên tem: bạn sẽ thấy rõ nương chè, ngày thu hái, lô sản xuất và chứng nhận an toàn thực phẩm của đúng gói trà đang cầm trên tay.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {config.traceabilitySteps.map((s) => {
                const isActive = s.step === activeStep;
                return (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => setActiveStep(s.step)}
                    className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left transition ${
                      isActive
                        ? 'border-[#3f8c33] bg-white shadow-[0_18px_36px_-24px_rgba(30,77,34,0.45)]'
                        : 'border-[#15251a]/10 bg-white/65 hover:border-[#7cbd3d] hover:bg-white'
                    }`}
                  >
                    <span
                      className={`font-serif flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold transition ${
                        isActive ? 'bg-[#3f8c33] text-white' : 'bg-[#eef5e2] text-[#2c6e2a]'
                      }`}
                    >
                      0{s.step}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-[#15251a]">{s.title}</p>
                        <span className="rounded bg-[#eef5e2] px-1.5 py-0.5 font-mono text-[10px] text-[#2c6e2a]">
                          {s.metaTag}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#4b5b4d]">{s.detail}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="space-y-4 lg:col-span-5">
              <SectionVisualCard
                imageUrl={activeStepData.imageUrl}
                alt={`Bước 0${activeStepData.step} — ${activeStepData.title}`}
                badgeText={`0${activeStepData.step} • ${activeStepData.metaTag}`}
              />
              <div className="relative -rotate-1 rounded-2xl border border-[#15251a]/15 bg-[#fffdf6] p-6 shadow-[0_28px_45px_-28px_rgba(21,37,26,0.38)] transition-transform duration-500 hover:rotate-0">
                <div className="pointer-events-none absolute right-5 top-5 flex h-20 w-20 -rotate-12 flex-col items-center justify-center rounded-full border-[3px] border-double border-[#b3342b]/80 text-center text-[#b3342b]/85">
                  <span className="text-[8px] font-bold uppercase tracking-wider">ĐẠT CHUẨN</span>
                  <span className="font-serif text-base font-bold leading-none">ISO</span>
                  <span className="text-[7px] font-bold uppercase tracking-wider">22000:2018</span>
                </div>

                <div className="border-b-2 border-[#15251a] pb-3.5 pr-20">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#2c6e2a]">
                    Phiếu Lý Lịch Lô Trà
                  </p>
                  <p className="font-serif mt-0.5 text-xl font-semibold text-[#15251a]">
                    {config.productName}
                  </p>
                </div>

                <dl className="mt-3 divide-y divide-dotted divide-[#15251a]/25 text-xs">
                  <div className="flex justify-between py-2.5">
                    <dt className="font-semibold uppercase tracking-wider text-[#4b5b4d]">Lô thành phẩm</dt>
                    <dd className="font-mono font-bold text-[#15251a]">{config.lotCode}</dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt className="font-semibold uppercase tracking-wider text-[#4b5b4d]">Vùng nguyên liệu</dt>
                    <dd className="text-right font-semibold text-[#15251a]">{config.originShort}</dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt className="font-semibold uppercase tracking-wider text-[#4b5b4d]">Thu hái</dt>
                    <dd className="font-semibold text-[#15251a]">{config.harvestSummary}</dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt className="font-semibold uppercase tracking-wider text-[#4b5b4d]">Kiểm định lô</dt>
                    <dd className="font-semibold text-[#2c6e2a]">ISO • Tự kiểm 6/6</dd>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <dt className="font-semibold uppercase tracking-wider text-[#4b5b4d]">Bước đang xem</dt>
                    <dd className="font-bold text-[#3f8c33]">
                      0{activeStepData.step}. {activeStepData.title}
                    </dd>
                  </div>
                </dl>

                <div className="my-5 border-t-2 border-dashed border-[#15251a]/20" />

                <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
                  <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl border border-[#15251a]/15 bg-white p-2">
                    <svg viewBox="0 0 100 100" className="h-full w-full" aria-label="Mã QR mẫu">
                      <rect x="4" y="4" width="28" height="28" fill="none" stroke="#15251a" strokeWidth="6" />
                      <rect x="12" y="12" width="12" height="12" fill="#15251a" />
                      <rect x="68" y="4" width="28" height="28" fill="none" stroke="#15251a" strokeWidth="6" />
                      <rect x="76" y="12" width="12" height="12" fill="#15251a" />
                      <rect x="4" y="68" width="28" height="28" fill="none" stroke="#15251a" strokeWidth="6" />
                      <rect x="12" y="76" width="12" height="12" fill="#15251a" />
                      <rect x="42" y="8" width="8" height="8" fill="#15251a" />
                      <rect x="54" y="16" width="8" height="16" fill="#15251a" />
                      <rect x="42" y="38" width="16" height="16" fill="#3f8c33" />
                      <rect x="12" y="44" width="18" height="8" fill="#15251a" />
                      <rect x="68" y="44" width="24" height="8" fill="#15251a" />
                      <rect x="44" y="66" width="12" height="12" fill="#15251a" />
                      <rect x="66" y="66" width="10" height="26" fill="#15251a" />
                      <rect x="82" y="74" width="12" height="18" fill="#15251a" />
                    </svg>
                    {scanning && (
                      <div className="animate-scan absolute inset-x-0 h-[3px] bg-[#7cbd3d] shadow-[0_0_14px_4px_rgba(124,189,61,0.75)]" />
                    )}
                  </div>

                  <div className="flex flex-col items-center gap-2.5 sm:items-start">
                    <button
                      type="button"
                      onClick={handleQrScan}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#3f8c33] px-4 py-2 text-xs font-semibold text-[#2c6e2a] transition hover:bg-[#3f8c33] hover:text-white"
                    >
                      <QrCode className="h-3.5 w-3.5" />
                      <span>{scanning ? 'Đang quét mã...' : 'Quét thử mã QR'}</span>
                    </button>

                    <a
                      href={config.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2c6e2a] underline underline-offset-4 hover:text-[#3f8c33]"
                    >
                      <span>Xem lô thật</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HƯƠNG VỊ & CÁCH PHA TRÀ */}
      <section id="huong-vi" className="scroll-mt-16 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#2c6e2a]">
              <span className="h-[2px] w-7 rounded-full bg-[#7cbd3d]" />
              <span>Hương vị nguyên bản</span>
            </div>
            <h2 className="font-serif mt-3 text-4xl font-semibold text-[#15251a]">
              Trọn vị <em className="italic text-[#3f8c33]">Tân Cương</em> trong từng tuần trà
            </h2>
            <div className="mt-4 flex items-center justify-center gap-3 text-xs text-[#d6b86a]">
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#d6b86a]" />
              <span>❦</span>
              <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#d6b86a]" />
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {config.flavorOrigin.map((item, idx) => {
              const linkedPhoto = config.heroPhotos.find((p) => p.id === item.photoId);
              const imgUrl = linkedPhoto
                ? customHeroImages[linkedPhoto.id] || linkedPhoto.imageUrl
                : undefined;
              return (
                <div
                  key={idx}
                  className="overflow-hidden rounded-3xl border border-[#15251a]/10 bg-white shadow-[0_18px_40px_-30px_rgba(21,37,26,0.3)]"
                >
                  <div className="p-3 pb-0">
                    <SectionVisualCard
                      imageUrl={imgUrl}
                      alt={item.title}
                      badgeText={item.label}
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-[11px] font-bold tracking-widest text-[#3f8c33]">
                      {item.label}
                    </span>
                    <h3 className="font-serif mt-2 text-2xl font-semibold text-[#15251a]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4b5b4d]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-14 rounded-3xl border border-[#15251a]/10 bg-white p-6 shadow-[0_20px_45px_-32px_rgba(21,37,26,0.35)] sm:p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#2c6e2a]">
                  <span className="h-[2px] w-7 rounded-full bg-[#7cbd3d]" />
                  <span>Nghệ thuật thưởng trà</span>
                </div>
                <h3 className="font-serif mt-2 text-3xl font-semibold text-[#15251a]">
                  Cách pha chuẩn để giữ trọn <em className="italic text-[#3f8c33]">hương cốm</em>
                </h3>
              </div>
              <p className="text-xs text-[#4b5b4d]">3 thông số giúp nước xanh trong, không nồng</p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {config.brewingGuide.map((b, i) => {
                const Icon =
                  b.iconName === 'thermometer'
                    ? Thermometer
                    : b.iconName === 'clock'
                      ? Clock
                      : Scale;
                return (
                  <div key={i} className="overflow-hidden rounded-2xl border border-[#15251a]/10 bg-[#eef5e2]/65 p-4">
                    <SectionVisualCard
                      imageUrl={b.imageUrl}
                      alt={`${b.label}: ${b.value}`}
                      badgeText={b.value}
                    />
                    <div className="mt-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#3f8c33] text-white">
                      <Icon className="h-4 w-4" />
                    </div>
                    <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#2c6e2a]">
                      {b.label}
                    </p>
                    <p className="font-serif mt-1 text-2xl font-bold text-[#15251a]">{b.value}</p>
                    <p className="mt-1 text-xs text-[#4b5b4d]">{b.note}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FORM ĐẶT HÀNG RÚT GỌN 2 TRƯỜNG */}
      <section id="order-form" className="scroll-mt-20 bg-[#eef5e2] py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4">
          <div className="rounded-3xl border border-[#15251a]/10 bg-white p-6 shadow-[0_28px_60px_-34px_rgba(21,37,26,0.4)] sm:p-10">
            <div className="text-center">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#2c6e2a]">
                <span className="h-[2px] w-7 rounded-full bg-[#7cbd3d]" />
                <span>Đặt hàng trực tiếp từ {config.businessInfo.companyName}</span>
              </div>
              <h2 className="font-serif mt-2 text-3xl font-semibold text-[#15251a] sm:text-4xl">
                Chọn Quy Cách &amp; <em className="italic text-[#3f8c33]">Đặt Hàng Nhanh</em>
              </h2>
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#4b5b4d]">
                  1. Chọn quy cách đóng gói
                </p>

                {config.variants.map((v) => {
                  const active = v.id === selectedVariant.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => handleSelectVariant(v)}
                      className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
                        active
                          ? 'border-[#3f8c33] bg-[#eef5e2]/65 ring-1 ring-[#3f8c33]'
                          : 'border-[#15251a]/15 bg-[#fbfaf3] hover:border-[#7cbd3d]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-[#15251a]">{v.label}</span>
                          {v.badge && (
                            <span className="rounded-full bg-[#3f8c33] px-2.5 py-0.5 text-[10px] font-bold text-white">
                              {v.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-[#4b5b4d]">{v.sublabel}</p>
                      </div>
                      <span className="font-serif text-lg font-bold text-[#2c6e2a]">
                        {formatVND(v.price)}
                      </span>
                    </button>
                  );
                })}

                <div className="flex items-center justify-between rounded-2xl border border-[#15251a]/10 bg-[#fbfaf3] px-4 py-3">
                  <span className="text-sm font-semibold text-[#15251a]">Số lượng</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#15251a]/20 bg-white font-bold hover:border-[#3f8c33]"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm font-bold">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#15251a]/20 bg-white font-bold hover:border-[#3f8c33]"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <form onSubmit={handleOrderSubmit} className="flex flex-col justify-between space-y-4">
                <div className="space-y-3.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#4b5b4d]">
                    2. Thông tin nhận hàng (rút gọn)
                  </p>
                  <p className="text-xs text-[#4b5b4d]">
                    Chỉ cần để lại tên và số điện thoại, nhân viên sẽ gọi xác nhận địa chỉ giao hàng &amp; hỗ trợ xuất VAT nếu cần.
                  </p>

                  <div>
                    <label htmlFor="order-name" className="mb-1 block text-xs font-semibold text-[#15251a]">
                      Họ và tên *
                    </label>
                    <input
                      id="order-name"
                      type="text"
                      required
                      placeholder="Ví dụ: Nguyễn Văn An"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-[#15251a]/20 bg-[#fbfaf3] px-4 py-3.5 text-sm focus:border-[#3f8c33] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="order-phone" className="mb-1 block text-xs font-semibold text-[#15251a]">
                      Số điện thoại *
                    </label>
                    <input
                      id="order-phone"
                      type="tel"
                      required
                      placeholder="Ví dụ: 0912 345 678"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-[#15251a]/20 bg-[#fbfaf3] px-4 py-3.5 text-sm focus:border-[#3f8c33] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {formError && (
                    <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                      {formError}
                    </p>
                  )}
                </div>

                <div className="space-y-3 border-t border-[#15251a]/10 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-[#4b5b4d]">Tạm tính (COD)</span>
                    <span className="font-serif text-3xl font-bold text-[#2c6e2a]">
                      {formatVND(totalPrice)}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#3f8c33] py-4 text-sm font-semibold text-white shadow-[0_14px_30px_-12px_rgba(63,140,51,0.75)] transition hover:bg-[#2c6e2a] disabled:opacity-60"
                  >
                    <span>
                      {submitting ? 'Đang gửi đơn hàng...' : `Hoàn Tất Đặt Hàng (${formatVND(totalPrice)})`}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 8. ĐÁNH GIÁ, CHÍNH SÁCH & FAQ */}
      <section id="danh-gia" className="scroll-mt-16 py-16 md:py-24">
        <div className="mx-auto max-w-6xl space-y-14 px-4">
          {config.reviews.length > 0 && (
            <div>
              <div className="text-center">
                <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#2c6e2a]">
                  <span className="h-[2px] w-7 rounded-full bg-[#7cbd3d]" />
                  <span>Khách hàng tin dùng</span>
                </div>
                <h2 className="font-serif mt-2 text-3xl font-semibold text-[#15251a] sm:text-4xl">
                  Người sành trà <em className="italic text-[#3f8c33]">nói gì?</em>
                </h2>
              </div>

              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {config.reviews.map((r, i) => (
                  <div
                    key={i}
                    className="flex flex-col justify-between rounded-3xl border border-[#15251a]/10 bg-white p-6 shadow-[0_18px_40px_-30px_rgba(21,37,26,0.3)]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex gap-0.5 text-[#f2b632]">
                          {Array.from({ length: r.rating }).map((_, idx) => (
                            <Star key={idx} className="h-4 w-4 fill-current" />
                          ))}
                        </div>
                        <span className="rounded-full bg-[#eef5e2] px-2.5 py-0.5 text-[10px] font-semibold text-[#2c6e2a]">
                          {r.tag}
                        </span>
                      </div>
                      {r.photoUrl && (
                        <div className="mt-3 overflow-hidden rounded-2xl bg-[#eef5e2]">
                          <img
                            src={r.photoUrl}
                            alt={r.name}
                            className="h-36 w-full object-cover"
                          />
                        </div>
                      )}
                      <p className="mt-4 text-sm leading-relaxed text-[#4b5b4d]">“{r.comment}”</p>
                    </div>
                    <div className="mt-5 flex items-center gap-3 border-t border-[#15251a]/10 pt-3 text-xs">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eef5e2] font-serif text-sm font-bold text-[#2c6e2a]">
                        {r.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-[#15251a]">{r.name}</p>
                        <p className="text-[#4b5b4d]">{r.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid gap-4 rounded-3xl border border-[#15251a]/10 bg-white p-6 shadow-sm md:grid-cols-3 md:p-8">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eef5e2] text-[#2c6e2a]">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#15251a]">Giao hàng toàn quốc</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4b5b4d]">
                  Đóng gói chống sốc kỹ lưỡng, giao nhanh 2–4 ngày làm việc trên toàn quốc.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eef5e2] text-[#2c6e2a]">
                <CreditCard className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#15251a]">Thanh toán COD kiểm hàng</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4b5b4d]">
                  Mở kiểm tra bao bì và quét mã QR truy xuất trước khi thanh toán.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eef5e2] text-[#2c6e2a]">
                <RefreshCw className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#15251a]">Đổi trả 48 giờ &amp; VAT 0đ</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4b5b4d]">
                  Đổi trả trong 48h bất kể lý do &amp; xuất hóa đơn VAT miễn phí.
                </p>
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-4xl rounded-3xl border border-[#15251a]/10 bg-white p-6 sm:p-8">
            <h3 className="font-serif mb-4 text-2xl font-semibold text-[#15251a]">
              Câu hỏi thường gặp
            </h3>
            <div className="divide-y divide-[#15251a]/10">
              {config.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="py-3.5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 text-left text-sm font-semibold text-[#15251a]"
                    >
                      <span>{faq.question}</span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 shrink-0 text-[#3f8c33]" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0 text-[#4b5b4d]" />
                      )}
                    </button>
                    {isOpen && (
                      <p className="mt-2 text-xs leading-relaxed text-[#4b5b4d] sm:text-sm">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="overflow-hidden bg-[#173e1b] pt-14 text-xs text-[#f3f8ea]/80">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-2">
          <div className="space-y-2.5">
            <p className="font-serif flex items-center gap-2 text-lg font-semibold text-white">
              <Building2 className="h-4 w-4 text-[#cfe88a]" />
              <span>{config.businessInfo.companyName}</span>
            </p>
            <p className="flex items-start gap-1.5">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#cfe88a]" />
              <span>{config.businessInfo.address}</span>
            </p>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>
                Hotline:{' '}
                <a
                  href={`tel:${config.businessInfo.hotline.replace(/\s+/g, '')}`}
                  onClick={() => triggerContactEvent('Hotline Footer')}
                  className="font-bold text-white underline"
                >
                  {config.businessInfo.hotline}
                </a>
              </span>
              <span className="inline-flex items-center gap-1">
                <Mail className="h-3.5 w-3.5 text-[#cfe88a]" />
                <a href={`mailto:${config.businessInfo.email}`} className="text-white underline">
                  {config.businessInfo.email}
                </a>
              </span>
              <span>
                Website:{' '}
                <a
                  href={`https://${config.businessInfo.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-white underline"
                >
                  {config.businessInfo.website}
                </a>
              </span>
            </p>
          </div>

          <div className="flex flex-col justify-between space-y-3 md:items-end md:text-right">
            <p className="inline-flex items-center gap-1.5 text-[#cfe88a]">
              <Award className="h-4 w-4" />
              {config.businessInfo.isoText}
            </p>
            <button
              type="button"
              onClick={() => setShowPrivacyModal(true)}
              className="w-fit font-semibold text-white underline underline-offset-4 hover:text-[#cfe88a]"
            >
              Chính sách bảo mật thông tin
            </button>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="font-serif pointer-events-none mt-8 select-none whitespace-nowrap text-center text-5xl font-semibold leading-none tracking-tight sm:text-7xl md:text-8xl"
          style={{
            background: 'linear-gradient(180deg, rgba(207,232,138,0.28), rgba(207,232,138,0))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Trà Dược Việt Nam
        </p>

        <div className="border-t border-[#f3f8ea]/15 py-4 text-center text-[11px] text-[#f3f8ea]/60">
          © 2026 {config.businessInfo.companyName} • /{config.slug}
        </div>
      </footer>

      {/* 10. NÚT NỔI DESKTOP & THANH ĐÁY MOBILE */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex">
        <a
          href={config.businessInfo.zaloUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() => triggerContactEvent('Zalo Desktop')}
          className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-lg transition hover:bg-blue-700"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Chat Zalo</span>
        </a>
      </div>

      <div className="fixed bottom-6 left-6 z-40 hidden md:block">
        {showTrackingLog && (
          <div className="mb-2 w-80 rounded-2xl border border-[#15251a]/15 bg-white p-3.5 text-[11px] text-[#15251a] shadow-2xl">
            <div className="mb-2 flex items-center justify-between border-b border-[#15251a]/10 pb-2">
              <span className="font-bold text-[#2c6e2a]">Tracking Log (Meta + TikTok)</span>
              <button
                type="button"
                onClick={() => setShowTrackingLog(false)}
                className="text-[#4b5b4d] hover:text-[#15251a]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="max-h-40 space-y-1.5 overflow-y-auto">
              {trackingEvents.map((ev, i) => (
                <div key={i} className="rounded-lg bg-[#eef5e2]/70 p-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#2c6e2a]">{ev.event}</span>
                    <span className="text-[10px] text-[#4b5b4d]">{ev.time}</span>
                  </div>
                  <p className="mt-0.5 text-[10px] text-[#15251a]/80">{ev.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={() => setShowTrackingLog(!showTrackingLog)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#15251a]/15 bg-white/95 px-3.5 py-2 text-[11px] font-semibold text-[#2c6e2a] shadow-md backdrop-blur transition hover:border-[#3f8c33]"
        >
          <Activity className="h-3.5 w-3.5" />
          <span>Tracking Log ({trackingEvents.length})</span>
        </button>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-50 flex items-center gap-2 border-t border-[#15251a]/10 bg-white p-2.5 shadow-xl md:hidden">
        <a
          href={`tel:${config.businessInfo.hotline.replace(/\s+/g, '')}`}
          onClick={() => triggerContactEvent('Gọi ngay Mobile')}
          className="flex flex-1 items-center justify-center gap-1 rounded-full border border-[#3f8c33] py-2.5 text-xs font-bold text-[#2c6e2a]"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>Gọi ngay</span>
        </a>
        <a
          href={config.businessInfo.zaloUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() => triggerContactEvent('Zalo Mobile')}
          className="flex flex-1 items-center justify-center rounded-full bg-blue-600 py-2.5 text-xs font-bold text-white"
        >
          Zalo
        </a>
        <button
          type="button"
          onClick={() => scrollToSection('order-form', true)}
          className="flex-[2] rounded-full bg-[#3f8c33] py-2.5 text-center text-xs font-bold text-white"
        >
          Đặt ngay ({formatVND(selectedVariant.price)})
        </button>
      </div>

      {/* LIGHTBOX PHÓNG TO ẢNH */}
      {lightboxData && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={() => setLightboxData(null)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl bg-white p-5 text-[#15251a] shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#15251a]/10 pb-3">
              <h3 className="font-serif text-xl font-semibold">{lightboxData.title}</h3>
              <button
                type="button"
                onClick={() => setLightboxData(null)}
                className="rounded-full p-1 hover:bg-[#eef5e2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 flex min-h-[260px] items-center justify-center overflow-hidden rounded-2xl bg-[#f7f2e5] p-4">
              {lightboxData.imageUrl ? (
                <img
                  src={lightboxData.imageUrl}
                  alt={lightboxData.title}
                  className="max-h-96 w-auto rounded-xl object-contain"
                />
              ) : (
                <p className="text-xs text-[#4b5b4d]">Chưa có ảnh thật cho mục này.</p>
              )}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#4b5b4d] sm:text-sm">
              {lightboxData.caption}
            </p>
          </div>
        </div>
      )}

      {/* MODAL CHÍNH SÁCH BẢO MẬT */}
      {showPrivacyModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          onClick={() => setShowPrivacyModal(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white p-6 text-[#15251a] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#15251a]/10 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#3f8c33]" />
                <h3 className="font-serif text-lg font-semibold">Chính Sách Bảo Mật Thông Tin</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowPrivacyModal(false)}
                className="rounded-full p-1 hover:bg-[#eef5e2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#4b5b4d]">
              <p>
                <strong>1. Mục đích thu thập:</strong> {config.businessInfo.companyName} chỉ thu thập Họ tên và Số điện thoại để gọi xác nhận đơn hàng, xuất hóa đơn VAT (nếu có yêu cầu) và giao hàng toàn quốc.
              </p>
              <p>
                <strong>2. Cam kết bảo mật:</strong> Thông tin khách hàng chỉ dùng nội bộ cho bộ phận CSKH và giao nhận, tuyệt đối không bán hoặc chia sẻ cho bên thứ ba.
              </p>
              <p>
                <strong>3. Liên hệ hỗ trợ:</strong> Quý khách có thể yêu cầu chỉnh sửa hoặc xóa thông tin bất cứ lúc nào qua Hotline <strong>{config.businessInfo.hotline}</strong> hoặc email <strong>{config.businessInfo.email}</strong>.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowPrivacyModal(false)}
              className="mt-5 w-full rounded-full bg-[#3f8c33] py-3 text-sm font-semibold text-white hover:bg-[#2c6e2a]"
            >
              Đã hiểu
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
