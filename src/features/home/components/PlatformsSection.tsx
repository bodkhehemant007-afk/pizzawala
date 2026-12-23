import { ExternalLink, Star } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';

export function PlatformsSection() {
  const { ratings, platforms } = businessConfig;

  return (
    <section
      id="reservations"
      className="border-t border-gold/12 bg-obsidian-soft py-20 text-ivory sm:py-26"
    >
      <Container>
        <div className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-gold">
            <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
            <span>Ratings &amp; Reservations</span>
            <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
          </div>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-ivory sm:text-5xl">
            Trusted by <em className="italic text-gold">Diners</em>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {ratings.map((rating) => (
            <a
              key={rating.platform}
              href={rating.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-none border border-gold/18 bg-obsidian-card p-7 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/55"
            >
              <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-stone-muted group-hover:text-gold">
                {rating.platform}
              </p>
              <p className="mt-3 inline-flex items-center gap-2 font-display text-4xl font-semibold text-gold">
                <Star className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
                {rating.score}
              </p>
              <p className="mt-1.5 text-xs font-light text-stone-muted">{rating.countLabel}</p>
            </a>
          ))}
        </div>

        <div className="mt-11 flex flex-wrap items-center justify-center gap-3.5">
          {platforms.map((platform) => (
            <a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-none border border-gold/35 bg-transparent px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory transition-all hover:border-gold hover:bg-gold hover:text-obsidian"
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
