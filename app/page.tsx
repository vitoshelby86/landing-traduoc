import LandingManager from '@/components/LandingManager';
import { getLandingPages } from '@/lib/getLandingPages';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const pages = getLandingPages();

  const envStatus = {
    hasFbPixel: Boolean(process.env.NEXT_PUBLIC_FB_PIXEL_ID),
    hasTikTokPixel: Boolean(process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID),
    hasSheetWebhook: Boolean(process.env.SHEET_WEBHOOK_URL),
  };

  return <LandingManager pages={pages} envStatus={envStatus} />;
}
