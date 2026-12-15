'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LandingPageProps, ProductVariant } from '@/types/landingLegacy';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    ttq?: { track: (event: string, data?: Record<string, unknown>) => void };
  }
}

export const formatVND = (n: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(n);

const getCookie = (name: string) => {
  if (typeof document === 'undefined') return '';
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? decodeURIComponent(match[2]) : '';
};

export function useLandingController(props: LandingPageProps) {
  const { slug, productName, heroMedia, variants, businessInfo, tracking } = props;
  const router = useRouter();

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(variants[0]);
  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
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

  const scrollToOrder = (prefillNote?: string) => {
    if (prefillNote) setNote(prefillNote);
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
          note: note.trim(),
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

  return {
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
  };
}
