import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';
import type { GalleryPhoto } from '@/types/business';

export function GallerySection() {
  const { gallery, brandName } = businessConfig;
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);

  useEffect(() => {
    if (!activePhoto) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActivePhoto(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhoto]);

  const [featured, topLeft, topRight, bottomLeft, bottomRight] = gallery;

  const renderTile = (photo: GalleryPhoto | undefined, className: string, priority = false) => {
    if (!photo) return null;
    return (
      <button
        type="button"
        onClick={() => setActivePhoto(photo)}
        aria-label={`View ${photo.caption}`}
        className={`group relative overflow-hidden rounded-none border border-gold/18 bg-obsidian-card text-left transition-colors duration-300 hover:border-gold/60 focus:outline-none focus:ring-1 focus:ring-gold ${className}`}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          loading={priority ? 'eager' : 'lazy'}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0a08]/90 via-[#0b0a08]/18 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-none border border-gold/40 bg-[#0b0a08]/60 text-gold opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100"
          aria-hidden="true"
        >
          <Expand className="h-3.5 w-3.5" />
        </span>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
          <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-gold">
            {photo.subtitle}
          </p>
          <p className="mt-1 font-display text-2xl font-semibold text-ivory">{photo.caption}</p>
        </div>
      </button>
    );
  };

  return (
    <section
      id="gallery"
      className="relative border-t border-gold/12 bg-obsidian py-20 text-ivory sm:py-26"
    >
      <Container>
        <div className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-gold">
            <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
            <span>{brandName} Gallery</span>
            <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
          </div>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-ivory sm:text-5xl">
            Crafted in <em className="italic text-gold">Wood Fire</em>
          </h2>
        </div>

        {/* Architectural editorial bento grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-12 md:grid-rows-2">
          {renderTile(
            featured,
            'aspect-[4/5] sm:col-span-2 md:col-span-5 md:row-span-2 md:aspect-auto md:min-h-[500px]',
            true,
          )}
          {renderTile(topLeft, 'aspect-[4/3] md:col-span-4 md:aspect-auto md:min-h-[242px]')}
          {renderTile(topRight, 'aspect-[4/3] md:col-span-3 md:aspect-auto md:min-h-[242px]')}
          {renderTile(bottomLeft, 'aspect-[4/3] md:col-span-3 md:aspect-auto md:min-h-[242px]')}
          {renderTile(bottomRight, 'aspect-[4/3] md:col-span-4 md:aspect-auto md:min-h-[242px]')}
        </div>
      </Container>

      {/* Luxury dark lightbox */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080706]/95 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            onClick={() => setActivePhoto(null)}
            aria-label="Close image preview"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-none border border-gold/35 bg-obsidian text-ivory transition-colors hover:border-gold hover:text-gold sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>

          <figure
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] max-w-4xl flex-col items-center"
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[78vh] w-auto border border-gold/25 object-contain shadow-2xl"
            />
            <figcaption className="mt-5 text-center">
              <p className="font-display text-2xl font-semibold text-ivory">
                {activePhoto.caption}
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.26em] text-gold">
                {activePhoto.subtitle}
              </p>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
