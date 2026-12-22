import { ExternalLink, Star } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';

export function PlatformsSection() {
  const { ratings, platforms } = businessConfig;

  return (
    <section className="border-t border-neutral-100 bg-white py-14 sm:py-16">
      <Container>
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-crimson">
            Ratings &amp; Reservations
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-neutral-900 sm:text-3xl">
            Trusted by Diners
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {ratings.map((rating) => (
            <a
              key={rating.platform}
              href={rating.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-neutral-200 bg-white p-5 text-center transition-colors hover:border-brand-crimson/40 hover:bg-brand-cream/40"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                {rating.platform}
              </p>
              <p className="mt-2 inline-flex items-center gap-1 text-2xl font-bold text-neutral-900">
                <Star
                  className="h-4 w-4 fill-amber-400 text-amber-400"
                  aria-hidden="true"
                />
                {rating.score}
              </p>
              <p className="mt-1 text-xs text-neutral-500">{rating.countLabel}</p>
            </a>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {platforms.map((platform) => (
            <a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-5 py-2.5 text-sm font-medium text-neutral-800 transition-colors hover:border-brand-crimson hover:bg-white hover:text-brand-crimson"
            >
              Order / Reserve on {platform.name}
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
