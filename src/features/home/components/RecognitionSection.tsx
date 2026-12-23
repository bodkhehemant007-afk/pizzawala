import { useEffect, useState } from 'react';
import { Award, Expand, Flame, Trophy, X } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';

export function RecognitionSection() {
  const { recognitions, awardsImageSrc, heroMotto, brandName } = businessConfig;
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  return (
    <section
      id="recognition"
      className="relative border-t border-gold/12 bg-obsidian-soft py-20 text-ivory sm:py-26"
    >
      <Container>
        <div className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-gold">
            <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
            <span>Our Recognition</span>
            <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
          </div>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-ivory sm:text-5xl">
            Awards &amp; <em className="italic text-gold">Honours</em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm font-light leading-relaxed text-stone-muted sm:text-base">
            Celebrated by diners and leading dining platforms for craft, consistency, and
            hospitality.
          </p>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Framed awards wall photograph with click-to-zoom lightbox */}
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Enlarge awards wall photograph"
              className="group relative block w-full overflow-hidden rounded-none border border-gold/30 bg-obsidian-card p-2 text-left transition-colors hover:border-gold/70 focus:outline-none focus:ring-1 focus:ring-gold"
            >
              <div className="relative overflow-hidden">
                <img
                  src={awardsImageSrc}
                  alt={`Framed awards and certificates won by ${brandName} including Zomato Restaurant Awards 2026, Swiggy Restaurant Awards 2025, Swiggy Green Dot Veg Awards 2024, and Divya Marathi Business Excellence Award 2022`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0a08]/70 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center border border-gold/40 bg-[#0b0a08]/70 text-gold opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  <Expand className="h-3.5 w-3.5" />
                </span>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-gold">
                    Wall of Excellence
                  </p>
                  <p className="mt-0.5 font-display text-xl font-semibold text-ivory">
                    Bistro by Pizzawala &amp; {brandName}
                  </p>
                </div>
              </div>
            </button>
          </div>

          {/* Structured awards list */}
          <div className="lg:col-span-6">
            <ul className="divide-y divide-gold/15 border-y border-gold/15">
              {recognitions.map((item) => (
                <li
                  key={item.id}
                  className="group flex items-start gap-4 py-4.5 transition-colors first:pt-5 last:pb-5"
                >
                  <div
                    className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border ${
                      item.featured
                        ? 'border-gold bg-gold/15 text-gold'
                        : 'border-gold/25 bg-obsidian-card text-gold/85'
                    }`}
                  >
                    {item.featured ? (
                      <Trophy className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Award className="h-4 w-4" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-gold">
                      {item.years}
                    </p>
                    <h3 className="mt-0.5 font-display text-2xl font-semibold leading-snug text-ivory group-hover:text-gold transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-light text-stone-muted">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-12 flex items-center justify-center gap-2 text-center font-display text-xl italic text-gold sm:text-2xl">
          <Flame className="h-4.5 w-4.5 shrink-0 text-brand-flame" aria-hidden="true" />
          <span>{heroMotto}</span>
        </p>
      </Container>

      {/* Full awards photo lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Awards and certificates"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080706]/95 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close awards preview"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-gold/35 bg-obsidian text-ivory transition-colors hover:border-gold hover:text-gold sm:right-6 sm:top-6"
          >
            <X className="h-5 w-5" />
          </button>
          <figure
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] max-w-4xl flex-col items-center"
          >
            <img
              src={awardsImageSrc}
              alt="Framed awards and certificates won by Bistro by Pizzawala"
              className="max-h-[80vh] w-auto border border-gold/25 object-contain shadow-2xl"
            />
            <figcaption className="mt-4 text-center">
              <p className="font-display text-2xl font-semibold text-ivory">Our Recognition</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.24em] text-gold">
                Best in Pizza · 2024, 2025 &amp; 2026 &nbsp;·&nbsp; Restaurant Guru · 2025 &amp; 2026
              </p>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
