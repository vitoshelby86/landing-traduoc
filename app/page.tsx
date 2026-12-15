import type { Metadata } from 'next';
import LandingManager from '@/components/LandingManager';
import { getLandingPages, getRegistryGeneratedAt } from '@/lib/getLandingPages';
import { getDeleteMode, needsAdminPassword } from '@/lib/deleteMode';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Quản lý Landing Page — Trà Dược Việt Nam',
  robots: { index: false, follow: false },
};

export default function HomePage() {
  const envStatus = {
    hasFbPixel: Boolean(process.env.NEXT_PUBLIC_FB_PIXEL_ID),
    hasTikTokPixel: Boolean(process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID),
    hasSheetWebhook: Boolean(process.env.SHEET_WEBHOOK_URL),
  };

  return (
    <LandingManager
      pages={getLandingPages()}
      generatedAt={getRegistryGeneratedAt()}
      envStatus={envStatus}
      deleteMode={getDeleteMode()}
      needsPassword={needsAdminPassword()}
    />
  );
}
