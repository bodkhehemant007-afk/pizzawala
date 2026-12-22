import { BrandHero } from '@/features/home/components/BrandHero';
import { BusinessDetailsSection } from '@/features/home/components/BusinessDetailsSection';
import { PlatformsSection } from '@/features/home/components/PlatformsSection';

export function HomePage() {
  return (
    <>
      <BrandHero />
      <BusinessDetailsSection />
      <PlatformsSection />
    </>
  );
}
