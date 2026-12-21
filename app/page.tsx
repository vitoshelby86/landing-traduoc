import LandingManager from '@/components/LandingManager';
import { getLandingPages } from '@/lib/getLandingPages';
import { getDeleteMode, needsAdminPassword } from '@/lib/deleteMode';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const pages = getLandingPages();
  return (
    <LandingManager pages={pages} deleteMode={getDeleteMode()} needsPassword={needsAdminPassword()} />
  );
}
