import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import registryJson from '@/data/landingRegistry.json';
import PreviewSwitcher from '@/components/sections/PreviewSwitcher';
import {
  SECTION_COMPONENTS,
  backgroundConflicts,
  groupVariants,
  renderableSections,
  styleConflicts,
  variantLetter,
} from '@/components/sections/registry';
import type { LandingRegistryEntry } from '@/components/sections/types';
import { SiteFooter, SiteHeader, anchorFor, siteChrome } from '@/components/site/SiteChrome';

// Route render động tối thiểu: đọc data/landingRegistry.json, chỉ dựng section ĐÃ DUYỆT và có component.
// Khi chạy dev (không phải production) section 'draft' cũng hiện để người dùng xem thử và duyệt.
// Trang xem thử (draftOnly) chỉ tồn tại ở dev: có thanh chọn mã và biến thể A/B/C. Production luôn 404.
// Trang không dựng được section nào, hoặc ghép sai luật nền liền kề, thì trả 404.
export const dynamicParams = false;

const includeDrafts = process.env.NODE_ENV !== 'production';
const pages = (registryJson.pages as unknown as LandingRegistryEntry[]) ?? [];

function plan(page: LandingRegistryEntry) {
  const sections = renderableSections(page.sections, includeDrafts);
  const groups = groupVariants(sections);
  // Trang thường: ghép đúng thứ tự khai báo. Trang xem thử: ghép biến thể đầu tiên của mỗi mã
  // (các biến thể cùng mã luôn cùng vai trò nền nên đổi biến thể không làm phát sinh trùng nền).
  const composition = page.draftOnly ? groups.map((g) => g.metas[0]) : sections;
  const conflicts = backgroundConflicts(composition);
  // 1 URL = 1 Style: trang thật không được trộn A/B/C (trang xem thử dùng biến thể đầu tiên của mỗi mã nên luôn đồng nhất).
  const styleMix = styleConflicts(composition);
  if (styleMix.length > 0 && includeDrafts) {
    const byStyle = styleMix.map((l) => `${l}: ${composition.filter((m) => variantLetter(m.code) === l).map((m) => m.code).join(', ')}`).join(' | ');
    console.error(`[styleConflicts] Trang "${page.slug}" trộn Style (${styleMix.join('/')}) nên bị trả 404. Section theo style -> ${byStyle}`);
  }
  return { sections, groups, conflicts, ok: sections.length > 0 && conflicts.length === 0 && styleMix.length === 0 && (!page.draftOnly || includeDrafts) };
}

export function generateStaticParams() {
  return pages.filter((p) => plan(p).ok).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = pages.find((p) => p.slug === slug);
  return page ? { title: `${page.title} | Trà Dược Việt Nam`, ...(includeDrafts ? { robots: { index: false } } : {}) } : {};
}

export default async function LandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages.find((p) => p.slug === slug);
  if (!page) notFound();

  const { sections, groups, ok } = plan(page);
  if (!ok) notFound();

  if (page.draftOnly) {
    return (
      <main className="w-full overflow-x-hidden">
        <PreviewSwitcher
          title={page.title}
          groups={groups.map((g) => ({
            base: g.base,
            variants: g.metas.map((m) => {
              const Section = SECTION_COMPONENTS[m.code]!;
              return { code: m.code, letter: variantLetter(m.code), name: m.name, node: <Section page={page} logoVariant={m.logoVariant} /> };
            }),
          }))}
        />
      </main>
    );
  }

  const chrome = siteChrome(sections.map((s) => s.code));
  return (
    <>
      <SiteHeader chrome={chrome} product={page.product ? { name: page.product.name, image: page.product.heroImage } : undefined} />
      <main className="w-full overflow-x-hidden">
        {sections.map((s) => {
          const Section = SECTION_COMPONENTS[s.code]!;
          return (
            <div key={s.code} id={anchorFor(s.code)}>
              <Section page={page} logoVariant={s.logoVariant} />
            </div>
          );
        })}
      </main>
      <SiteFooter />
    </>
  );
}
