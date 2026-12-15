import registry from '@/data/landingRegistry.json';

export interface LandingPageSummary {
  slug: string;
  title: string;
  template: 'editorial' | 'festive';
  filePath: string;
  heroImage: string;
  minPrice: number | null;
  variantCount: number;
  warnings: string[];
  createdAt: string;
  updatedAt: string;
}

// Danh sách được sinh bởi scripts/generate-registry.mjs (predev / prebuild).
export function getLandingPages(): LandingPageSummary[] {
  return registry.pages as LandingPageSummary[];
}

export function getRegistryGeneratedAt(): string {
  return registry.generatedAt;
}
