import { useState } from 'react';
import { Flame } from 'lucide-react';
import { businessConfig } from '@/config/business';
import type { BusinessLogoConfig } from '@/types/business';

interface LogoImageProps {
  logo: BusinessLogoConfig;
  className?: string;
}

/**
 * Renders any brand logo image, applying optional non-destructive CSS cropping
 * when a source PNG contains uneven transparent margins.
 */
export function LogoImage({ logo, className = '' }: LogoImageProps) {
  const [failed, setFailed] = useState(false);

  if (!logo.enabled || failed) {
    return (
      <span className="inline-flex items-center gap-2 font-display font-bold text-white">
        <Flame className="h-5 w-5 text-brand-flame" aria-hidden="true" />
        {logo.alt}
      </span>
    );
  }

  if (logo.crop) {
    const { widthPercent, offsetXPercent, offsetYPercent, frameAspectRatio, rounded } = logo.crop;
    return (
      <div
        className={`relative overflow-hidden ${rounded === 'full' ? 'rounded-full' : ''} ${className}`}
        style={{ aspectRatio: frameAspectRatio }}
      >
        <img
          src={logo.src}
          alt={logo.alt}
          onError={() => setFailed(true)}
          className="pointer-events-none absolute left-1/2 top-1/2 h-auto max-w-none select-none"
          style={{
            width: widthPercent,
            transform: `translate(${offsetXPercent}, ${offsetYPercent})`,
          }}
        />
      </div>
    );
  }

  return (
    <img
      src={logo.src}
      alt={logo.alt}
      onError={() => setFailed(true)}
      className={`object-contain ${className}`}
    />
  );
}

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandLogo({ size = 'lg', className = '' }: BrandLogoProps) {
  const { logo } = businessConfig;

  const sizeClass =
    size === 'sm'
      ? 'w-24 sm:w-28'
      : size === 'md'
        ? 'w-36'
        : 'mx-auto w-full max-w-[300px] sm:max-w-[420px] md:max-w-[500px]';

  return <LogoImage logo={logo} className={`${sizeClass} ${className}`} />;
}
