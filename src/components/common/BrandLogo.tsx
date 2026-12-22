import { useState } from 'react';
import { Flame } from 'lucide-react';
import { businessConfig } from '@/config/business';

interface BrandLogoProps {
  size?: 'sm' | 'lg';
  className?: string;
}

export function BrandLogo({ size = 'lg', className = '' }: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);
  const { logo, brandName } = businessConfig;
  const shouldRenderImage = logo.enabled && !imageError;

  if (shouldRenderImage) {
    return (
      <img
        src={logo.src}
        alt={logo.alt || brandName}
        onError={() => setImageError(true)}
        className={
          size === 'lg'
            ? `mx-auto h-44 w-auto object-contain sm:h-56 md:h-64 ${className}`
            : `h-9 w-auto object-contain ${className}`
        }
      />
    );
  }

  if (size === 'sm') {
    return (
      <span className={`inline-flex items-center gap-2.5 ${className}`}>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-crimson text-white shadow-sm">
          <Flame className="h-4.5 w-4.5" aria-hidden="true" />
        </span>
        <span className="font-display text-lg font-bold tracking-tight text-neutral-900">
          {brandName}
        </span>
      </span>
    );
  }

  return (
    <div
      className={`mx-auto flex w-full max-w-sm flex-col items-center justify-center rounded-3xl border border-neutral-200 bg-brand-cream px-8 py-12 shadow-[0_8px_30px_rgba(0,0,0,0.04)] sm:py-14 ${className}`}
      aria-label={`${brandName} brand mark`}
    >
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border-2 border-brand-gold/40 bg-brand-crimson text-white shadow-md">
        <Flame className="h-8 w-8" aria-hidden="true" />
      </div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-brand-gold">
        Wood-Fired Kitchen
      </p>
      <p className="mt-2 font-display text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl">
        Bistro
      </p>
      <div className="my-3 flex w-36 items-center gap-3">
        <span className="h-px flex-1 bg-brand-gold/50" />
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">by</span>
        <span className="h-px flex-1 bg-brand-gold/50" />
      </div>
      <p className="text-lg font-bold uppercase tracking-[0.24em] text-brand-crimson">
        Pizzawala
      </p>
      <p className="mt-4 text-[11px] text-neutral-400">
        Chhatrapati Sambhajinagar
      </p>
    </div>
  );
}
