import LandingManager from '@/components/LandingManager';
import { getLandingPages } from '@/lib/getLandingPages';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const pages = getLandingPages();
  return <LandingManager pages={pages} />;
}
