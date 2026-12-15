'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import TrackingScripts from '../TrackingScripts';
import { LandingPageProps } from '@/types/landing';
import { formatVND, useLandingController } from '@/hooks/useLandingController';

export default function FestiveTemplate(props: LandingPageProps) {
  const {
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

  const {
    selectedVariant,
    setSelectedVariant,
    quantity,
    setQuantity,
    name,
    setName,
    phone,
    setPhone,
    note,
    setNote,
    submitting,
    errorMsg,
    openFaq,
    setOpenFaq,
    activeStep,
    setActiveStep,
    scanning,
    totalPrice,
    activeProductImage,
    trackContact,
    scrollToOrder,
    triggerScan,
    handleSubmit,
  } = useLandingController(props);

  return (
    <div className="min-h-screen bg-fest-silk pb-20 text-fest-ink md:pb-0">
      <TrackingScripts fbPixelId={tracking.fbPixelId} tiktokPixelId={tracking.tiktokPixelId} />

      {/* ==================== 1. HEADER SÁNG SANG TRỌNG ==================== */}
      <header className="sticky top-0 z-50 border-b border-fest-gold-l/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-fest-gold bg-fest-champagne font-serif text-sm font-bold text-fest-emerald">
              TD
            </div>
            <div>
              <span className="block font-serif text-base font-bold leading-none text-fest-emerald md:text-lg">
                TRÀ DƯỢC VIỆT NAM
              </span>
              <span className="hidden text-[10px] font-semibold tracking-[0.14em] text-fest-gold uppercase sm:block">
                Quà Tặng Tinh Hoa Việt • ISO 22000:2018
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-xs font-semibold text-fest-muted lg:flex">
            <a href="#chung-thu" className="transition hover:text-fest-emerald">Truy Xuất 8 Bước</a>
            <a href="#doanh-nghiep" className="transition hover:text-fest-emerald">Năng Lực Xưởng</a>
            <a href="#huong-vi" className="transition hover:text-fest-emerald">Hương Vị & Pha Trà</a>
            <a href="#order-form" className="transition hover:text-fest-emerald">Quà Tặng Doanh Nghiệp</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={`tel:${businessInfo.hotline.replace(/\s/g, '')}`}
              onClick={() => trackContact('Header Phone')}
              className="hidden text-xs font-bold text-fest-emerald hover:underline sm:inline-block"
            >
              Hotline: {businessInfo.hotline}
            </a>
            <button
              type="button"
              onClick={() => scrollToOrder()}
              className="rounded-full bg-fest-crimson px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-fest-crimson-d"
            >
              Đặt Quà Biếu
            </button>
          </div>
        </div>
      </header>

      {/* ==================== 2. HERO QUÀ BIẾU LIGHT-FIRST ==================== */}
      <section
        className="relative overflow-hidden border-b border-fest-gold-l/70 py-10 md:py-16"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, #FFFFFF 0%, #FAF4E8 58%, #F2F7F3 100%)',
        }}
      >
        {/* Viền họa tiết nhẹ phía trên */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-fest-emerald via-fest-gold to-fest-crimson" />

        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-fest-gold/60 bg-white/90 px-4 py-1 text-[11px] font-bold tracking-[0.14em] text-fest-emerald uppercase shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-fest-crimson" />
              Tinh Hoa Quà Tặng Thái Nguyên • Đạt Chuẩn ISO 22000:2018
            </span>

            <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-fest-ink sm:text-4xl md:text-5xl">
              {productName}{' '}
              <span className="block text-fest-crimson sm:inline">— Món Quà Hỷ Sự & Tri Ân</span>
            </h1>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-fest-muted md:text-base">
              {tagline}
            </p>
          </div>

          <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
            {/* Cột trái: Khung ảnh hộp quà sáng */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-3xl border-2 border-fest-gold-l bg-white p-5 shadow-festive md:p-7">
                {/* Dải lụa đỏ son nền dưới */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-fest-crimson/10 to-transparent" />

                <div className="relative mx-auto aspect-[4/3] max-w-lg overflow-hidden rounded-2xl bg-gradient-to-b from-fest-champagne/60 to-white">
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
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-contain p-4 drop-shadow-[0_20px_28px_rgba(31,42,36,0.18)] transition-transform duration-500 hover:scale-105"
                    />
                  )}
                </div>

                {/* Chọn nhanh quy cách */}
                <div className="relative z-10 mt-5 flex flex-wrap justify-center gap-2">
                  {variants.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariant(v)}
                      className={`rounded-full border px-4 py-1.5 text-xs font-bold transition ${
                        v.id === selectedVariant.id
                          ? 'border-fest-crimson bg-fest-crimson text-white shadow-sm'
                          : 'border-fest-gold-l bg-fest-silk text-fest-ink hover:border-fest-gold'
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Cột phải: Thẻ Bảng Giá Kem Lụa & Đặt Quà Doanh Nghiệp */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border-2 border-fest-gold-l bg-white p-6 shadow-festive md:p-7">
                <div className="flex items-center justify-between border-b border-fest-gold-l/60 pb-4">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.16em] text-fest-gold uppercase">
                      Bảng Giá Niêm Yết
                    </p>
                    <p className="mt-1 font-serif text-3xl font-bold text-fest-crimson">
                      {formatVND(selectedVariant.price)}
                    </p>
                  </div>
                  <span className="rounded-full bg-fest-jade px-3 py-1 text-[11px] font-bold text-fest-emerald">
                    {selectedVariant.badge || 'Hàng mới sao'}
                  </span>
                </div>

                {/* Danh sách 3 quy cách bấm chọn */}
                <div className="mt-4 space-y-2">
                  {variants.map((v) => {
                    const active = v.id === selectedVariant.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVariant(v)}
                        className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                          active
                            ? 'border-fest-crimson bg-fest-champagne/80 font-bold text-fest-ink'
                            : 'border-fest-gold-l/60 bg-fest-silk text-fest-muted hover:border-fest-gold'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className={`h-2 w-2 rounded-full ${
                              active ? 'bg-fest-crimson' : 'bg-fest-gold-l'
                            }`}
                          />
                          {v.label}
                        </span>
                        <span className="font-bold text-fest-crimson">{formatVND(v.price)}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Điểm nổi bật */}
                <ul className="mt-4 space-y-1.5 border-t border-fest-gold-l/50 pt-4 text-xs text-fest-muted">
                  {highlights.slice(0, 3).map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-bold text-fest-emerald">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => scrollToOrder()}
                    className="w-full rounded-full bg-fest-crimson py-3.5 text-xs font-bold tracking-wider text-white uppercase shadow-md transition hover:bg-fest-crimson-d"
                  >
                    Đặt Mua Quà Biếu — Giao Toàn Quốc
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      scrollToOrder('Đặt quà tặng doanh nghiệp — cần tư vấn chiết khấu & xuất hóa đơn VAT')
                    }
                    className="w-full rounded-full border-2 border-fest-emerald bg-fest-jade/60 py-3 text-xs font-bold text-fest-emerald transition hover:bg-fest-emerald hover:text-white"
                  >
                    Đơn Hàng Doanh Nghiệp (Hỗ Trợ VAT 0đ)
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Thanh 4 chỉ số uy tín */}
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { k: 'Hơn 30 năm', v: 'Nghề làm trà Tân Cương (từ 1990)' },
              { k: '6.893+ đơn/tháng', v: 'Khách hàng cá nhân & doanh nghiệp' },
              { k: 'ISO 22000:2018', v: 'Xưởng sạch & 20+ vùng trồng VietGAP' },
              { k: 'Đổi trả 48h', v: 'Kiểm tra hàng & quét QR trước khi trả tiền' },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-fest-gold-l/70 bg-white/90 px-5 py-4 text-center shadow-sm"
              >
                <b className="block font-serif text-xl font-bold text-fest-emerald">{stat.k}</b>
                <span className="mt-1 block text-xs text-fest-muted">{stat.v}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 3. CHỨNG THƯ TRUY XUẤT 8 BƯỚC ==================== */}
      {traceabilitySteps && traceabilitySteps.length > 0 && (
        <section id="chung-thu" className="bg-fest-jade py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-4 md:px-6">
            <div className="rounded-3xl border-2 border-fest-gold/60 bg-white p-2 shadow-festive">
              <div className="rounded-[20px] border border-fest-gold-l/80 bg-fest-silk p-5 md:p-9">
                <div className="mb-7 flex flex-col items-center justify-between gap-4 border-b border-fest-gold-l/70 pb-6 md:flex-row">
                  <div className="text-center md:text-left">
                    <span className="text-[11px] font-bold tracking-[0.18em] text-fest-gold uppercase">
                      Minh bạch nguồn gốc quà tặng
                    </span>
                    <h2 className="mt-1 font-serif text-2xl font-bold text-fest-emerald md:text-3xl">
                      Chứng Thư Truy Xuất 8 Bước • Lô {traceabilityTicket?.lotCode || 'TP-181126-01'}
                    </h2>
                    <p className="mt-1 text-xs text-fest-muted">
                      {traceabilityTicket?.originShort || 'Hộ Phạm Văn Phong • Xóm Hồng Thái, Tân Cương'} •{' '}
                      {traceabilityTicket?.harvestDate || 'Thu hái 25/10/2026'}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 -rotate-12 flex-col items-center justify-center rounded-full border-2 border-double border-fest-crimson/80 text-center text-fest-crimson">
                      <span className="text-[7px] font-bold uppercase">Đạt chuẩn</span>
                      <b className="font-serif text-[11px] leading-tight">ISO 22000</b>
                      <span className="text-[7px] font-semibold uppercase">VietGAP</span>
                    </div>

                    <button
                      type="button"
                      onClick={triggerScan}
                      title="Bấm để quét thử mã QR"
                      className="relative h-16 w-16 overflow-hidden rounded-lg border border-fest-gold bg-white p-1"
                    >
                      <svg viewBox="0 0 100 100" className="h-full w-full fill-fest-ink">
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
                        <div className="animate-scan absolute inset-x-0 top-0 h-1 bg-fest-crimson" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                  {traceabilitySteps.map((s) => {
                    const isOn = activeStep === s.step;
                    return (
                      <button
                        key={s.step}
                        type="button"
                        onClick={() => setActiveStep(s.step)}
                        className={`rounded-2xl border p-4 text-left transition ${
                          isOn
                            ? 'border-fest-crimson bg-white shadow-sm ring-1 ring-fest-crimson/20'
                            : 'border-fest-gold-l/70 bg-white/70 hover:border-fest-gold hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                              isOn ? 'bg-fest-crimson text-white' : 'bg-fest-champagne text-fest-emerald'
                            }`}
                          >
                            0{s.step}
                          </span>
                          <b className="text-xs font-bold text-fest-ink">{s.title}</b>
                        </div>
                        <p className="mt-2 text-[11px] leading-relaxed text-fest-muted">
                          {s.description}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-fest-gold-l/60 pt-4 text-xs">
                  <span className="text-fest-muted">
                    Mỗi hộp quà đều dán tem QR định danh từng lô xuất xưởng.
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={triggerScan}
                      className="rounded-full border border-fest-emerald px-4 py-1.5 font-semibold text-fest-emerald transition hover:bg-fest-emerald hover:text-white"
                    >
                      {scanning ? 'Đang quét mã...' : 'Quét thử mã QR'}
                    </button>
                    {traceabilityTicket?.verifyUrl && (
                      <a
                        href={traceabilityTicket.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full bg-fest-champagne px-4 py-1.5 font-semibold text-fest-crimson hover:bg-fest-gold-l/50"
                      >
                        Xem hồ sơ lô thật ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ==================== 4. NĂNG LỰC DOANH NGHIỆP & TIMELINE ==================== */}
      {companyProfile && (
        <section id="doanh-nghiep" className="bg-fest-silk py-14 md:py-20">
          <div className="mx-auto max-w-6xl space-y-10 px-4 md:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-[11px] font-bold tracking-[0.18em] text-fest-gold uppercase">
                Chuẩn mực quà tặng cao cấp
              </span>
              <h2 className="mt-1.5 font-serif text-3xl font-bold text-fest-emerald md:text-4xl">
                Năng Lực Doanh Nghiệp & Xưởng Sản Xuất
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-fest-muted">
                {companyProfile.summary}
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {companyProfile.gallery.map((g, i) => (
                <figure
                  key={i}
                  className="group overflow-hidden rounded-2xl border border-fest-gold-l bg-white shadow-sm transition hover:-translate-y-1"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-fest-champagne">
                    {g.image ? (
                      <Image
                        src={g.image}
                        alt={g.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-4 text-center">
                        <span className="font-serif text-sm italic text-fest-emerald">
                          Ảnh thực tế: {g.title}
                        </span>
                      </div>
                    )}
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-fest-emerald shadow-sm">
                      {g.tag}
                    </span>
                  </div>
                  <figcaption className="p-4">
                    <b className="block font-serif text-base font-bold text-fest-ink">{g.title}</b>
                    <p className="mt-1 text-xs leading-relaxed text-fest-muted">{g.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>

            {/* Timeline vàng đồng sáng */}
            <div className="rounded-3xl border border-fest-gold-l/80 bg-fest-champagne/70 p-6 md:p-8">
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {companyProfile.milestones.map((m, i) => (
                  <div
                    key={i}
                    className={`rounded-2xl border p-4 ${
                      m.highlight
                        ? 'border-fest-crimson/40 bg-white shadow-sm'
                        : 'border-fest-gold-l/70 bg-white/80'
                    }`}
                  >
                    <span className="font-serif text-2xl font-bold text-fest-crimson">{m.year}</span>
                    <b className="mt-1 block text-xs font-bold text-fest-emerald uppercase">
                      {m.title}
                    </b>
                    <p className="mt-1.5 text-xs leading-relaxed text-fest-muted">{m.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ==================== 5. HƯƠNG VỊ & CÁCH PHA ==================== */}
      <section id="huong-vi" className="border-t border-fest-gold-l/60 bg-white py-14 md:py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-4 md:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-fest-gold-l/70 bg-fest-silk p-6 md:p-8">
              <span className="text-[11px] font-bold tracking-[0.16em] text-fest-gold uppercase">
                Tinh hoa vị trà
              </span>
              <h3 className="mt-1 font-serif text-2xl font-bold text-fest-emerald">
                Hương Vị & Nguồn Gốc
              </h3>
              <dl className="mt-4 space-y-3.5 text-xs leading-relaxed">
                <div className="rounded-xl bg-white p-3.5 shadow-sm">
                  <dt className="font-bold text-fest-crimson uppercase">Vùng nguyên liệu</dt>
                  <dd className="mt-1 text-fest-muted">{flavorOrigin.origin}</dd>
                </div>
                <div className="rounded-xl bg-white p-3.5 shadow-sm">
                  <dt className="font-bold text-fest-crimson uppercase">Hương & Vị trà</dt>
                  <dd className="mt-1 text-fest-muted">{flavorOrigin.tasteNotes}</dd>
                </div>
                <div className="rounded-xl bg-white p-3.5 shadow-sm">
                  <dt className="font-bold text-fest-crimson uppercase">Thu hái & Sao sấy</dt>
                  <dd className="mt-1 text-fest-muted">{flavorOrigin.harvestInfo}</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-3xl border border-fest-gold-l/70 bg-fest-jade/70 p-6 md:p-8">
              <span className="text-[11px] font-bold tracking-[0.16em] text-fest-emerald uppercase">
                Nghệ thuật thưởng trà
              </span>
              <h3 className="mt-1 font-serif text-2xl font-bold text-fest-emerald">
                Cách Pha Trọn Hương Cốm
              </h3>
              <div className="mt-4 space-y-3">
                {brewingGuide.map((b, i) => (
                  <div key={i} className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-fest-champagne font-serif text-sm font-bold text-fest-crimson">
                      {i + 1}
                    </span>
                    <div className="text-xs">
                      <b className="block text-fest-emerald uppercase">{b.label}</b>
                      <span className="mt-0.5 block text-fest-muted">{b.value}</span>
                    </div>
                  </div>
                ))}
              </div>
              {mascot && (
                <blockquote className="mt-4 rounded-xl border-l-4 border-fest-gold bg-white px-4 py-3 font-serif text-sm italic text-fest-ink">
                  “{mascot.quote}”
                </blockquote>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 6. ĐẶT QUÀ TẶNG & ĐƠN HÀNG DOANH NGHIỆP ==================== */}
      <section id="order-form" className="bg-fest-champagne py-14 md:py-20">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <div className="rounded-3xl border-2 border-fest-gold bg-white p-6 shadow-festive md:p-10">
            <div className="text-center">
              <span className="text-[11px] font-bold tracking-[0.18em] text-fest-gold uppercase">
                Giao hỏa tốc • Xuất VAT miễn phí
              </span>
              <h2 className="mt-1 font-serif text-2xl font-bold text-fest-emerald md:text-3xl">
                Đặt Quà Tặng & Đơn Hàng Doanh Nghiệp
              </h2>
            </div>

            {realOffers && realOffers.length > 0 && (
              <div className="mt-5 rounded-2xl border border-fest-gold-l bg-fest-champagne/60 p-4 text-xs text-fest-ink">
                {realOffers.map((o, i) => (
                  <p key={i}>
                    • <strong>{o.title}:</strong> {o.detail}
                  </p>
                ))}
              </div>
            )}

            {/* Chọn quy cách */}
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {variants.map((v) => {
                const active = v.id === selectedVariant.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariant(v)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      active
                        ? 'border-fest-crimson bg-fest-champagne/70 ring-1 ring-fest-crimson'
                        : 'border-fest-gold-l bg-fest-silk hover:border-fest-gold'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-fest-ink">{v.label}</span>
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          active ? 'border-fest-crimson' : 'border-fest-gold'
                        }`}
                      >
                        {active && <span className="h-2 w-2 rounded-full bg-fest-crimson" />}
                      </span>
                    </div>
                    <p className="mt-2 font-serif text-lg font-bold text-fest-crimson">
                      {formatVND(v.price)}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Số lượng */}
            <div className="mt-4 flex items-center justify-between rounded-xl bg-fest-jade/70 px-4 py-3 text-xs">
              <span className="font-semibold text-fest-emerald">Số lượng hộp/set:</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="h-8 w-8 rounded-full border border-fest-gold-l bg-white font-bold text-fest-ink hover:border-fest-crimson"
                >
                  −
                </button>
                <span className="w-6 text-center text-sm font-bold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="h-8 w-8 rounded-full border border-fest-gold-l bg-white font-bold text-fest-ink hover:border-fest-crimson"
                >
                  +
                </button>
              </div>
            </div>

            {/* Form đặt hàng */}
            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div className="grid gap-3.5 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Họ và tên *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-fest-gold-l bg-fest-silk px-4 py-3.5 text-sm focus:border-fest-emerald focus:bg-white focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  placeholder="Số điện thoại *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-fest-gold-l bg-fest-silk px-4 py-3.5 text-sm focus:border-fest-emerald focus:bg-white focus:outline-none"
                />
              </div>

              <input
                type="text"
                placeholder="Ghi chú / Yêu cầu thiệp chúc mừng hoặc xuất hóa đơn VAT (không bắt buộc)"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full rounded-xl border border-fest-gold-l bg-fest-silk px-4 py-3 text-xs focus:border-fest-emerald focus:bg-white focus:outline-none"
              />

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-fest-crimson py-4 text-xs font-bold tracking-[0.12em] text-white uppercase shadow-md transition hover:bg-fest-crimson-d disabled:opacity-60"
              >
                {submitting
                  ? 'Đang gửi đơn hàng...'
                  : `Hoàn tất đặt quà (${formatVND(totalPrice)}) — Kiểm tra COD trước khi nhận`}
              </button>
              {errorMsg && <p className="text-center text-xs font-medium text-red-700">{errorMsg}</p>}
            </form>

            {/* 3 Đánh giá khách hàng ngay trong thẻ */}
            <div className="mt-8 grid gap-4 border-t border-fest-gold-l/70 pt-6 md:grid-cols-3">
              {reviews.map((r, i) => (
                <div key={i} className="rounded-2xl bg-fest-silk p-4 text-xs">
                  <p className="tracking-widest text-td-star">{'★'.repeat(r.rating)}</p>
                  <p className="mt-2 leading-relaxed text-fest-muted">“{r.comment}”</p>
                  <p className="mt-2.5 font-bold text-fest-emerald">
                    {r.name} {r.location ? `• ${r.location}` : ''}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 7. CHÍNH SÁCH & FAQ ==================== */}
      <section className="bg-fest-silk py-14">
        <div className="mx-auto max-w-5xl space-y-10 px-4 md:px-6">
          <div className="grid gap-4 rounded-3xl border border-fest-gold-l/80 bg-white p-6 md:grid-cols-3">
            <div>
              <h3 className="font-serif text-base font-bold text-fest-emerald">Giao hàng hỏa tốc</h3>
              <p className="mt-1 text-xs leading-relaxed text-fest-muted">{policySummary.shipping}</p>
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-fest-emerald">COD & Xuất VAT 0đ</h3>
              <p className="mt-1 text-xs leading-relaxed text-fest-muted">{policySummary.payment}</p>
            </div>
            <div>
              <h3 className="font-serif text-base font-bold text-fest-emerald">Đổi trả 48h</h3>
              <p className="mt-1 text-xs leading-relaxed text-fest-muted">{policySummary.returns}</p>
            </div>
          </div>

          <div className="rounded-3xl border border-fest-gold-l/80 bg-white p-6 md:p-8">
            <h2 className="mb-4 font-serif text-2xl font-bold text-fest-emerald">Câu Hỏi Thường Gặp</h2>
            <div className="divide-y divide-fest-gold-l/60">
              {faqs.map((faq, i) => (
                <div key={i} className="py-3.5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="flex w-full items-center justify-between text-left text-sm font-bold text-fest-ink hover:text-fest-crimson"
                  >
                    <span>{faq.question}</span>
                    <span className="ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-fest-champagne text-fest-crimson">
                      {openFaq === i ? '−' : '+'}
                    </span>
                  </button>
                  {openFaq === i && (
                    <p className="mt-2 text-xs leading-relaxed text-fest-muted md:text-sm">
                      {faq.answer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 8. FOOTER ==================== */}
      <footer className="border-t-2 border-fest-gold bg-fest-emerald py-10 text-xs text-white/85">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center md:flex-row md:px-6 md:text-left">
          <div className="space-y-1">
            <p className="font-serif text-lg font-bold text-white">{businessInfo.companyName}</p>
            <p>
              MST: {businessInfo.taxId} • {businessInfo.address}
            </p>
            <p>
              Hotline:{' '}
              <a
                href={`tel:${businessInfo.hotline.replace(/\s/g, '')}`}
                onClick={() => trackContact('Footer Phone')}
                className="font-bold text-fest-gold-l underline"
              >
                {businessInfo.hotline}
              </a>{' '}
              • Website: {businessInfo.website}
            </p>
          </div>
          <div className="space-y-1 md:text-right">
            <p className="font-semibold text-fest-gold-l">Quà Tặng Tinh Hoa Việt • ISO 22000:2018</p>
            <Link href="/chinh-sach-bao-mat" className="inline-block underline hover:text-white">
              Chính sách bảo mật thông tin
            </Link>
          </div>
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

      {/* THANH ĐẶT HÀNG CỐ ĐỊNH MOBILE */}
      <div className="fixed inset-x-0 bottom-0 z-50 flex items-center gap-2 border-t border-fest-gold-l bg-white/95 p-2.5 backdrop-blur-md shadow-lg md:hidden">
        <a
          href={`tel:${businessInfo.hotline.replace(/\s/g, '')}`}
          onClick={() => trackContact('Mobile Sticky Phone')}
          className="flex-1 rounded-full border border-fest-emerald py-3 text-center text-xs font-bold text-fest-emerald"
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
          onClick={() => scrollToOrder()}
          className="flex-[2] rounded-full bg-fest-crimson py-3 text-center text-xs font-bold text-white"
        >
          Đặt quà ({formatVND(selectedVariant.price)})
        </button>
      </div>
    </div>
  );
}
