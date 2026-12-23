import { BrandHero } from '@/features/home/components/BrandHero';
import { OurBrandsSection } from '@/features/home/components/OurBrandsSection';
import { GallerySection } from '@/features/home/components/GallerySection';
import { RecognitionSection } from '@/features/home/components/RecognitionSection';
import { BusinessDetailsSection } from '@/features/home/components/BusinessDetailsSection';
import { PlatformsSection } from '@/features/home/components/PlatformsSection';

export function HomePage() {
  return (
    <>
      <BrandHero />
      <OurBrandsSection />
      <GallerySection />
      <RecognitionSection />
      <BusinessDetailsSection />
      <PlatformsSection />
    </>
  );
}
