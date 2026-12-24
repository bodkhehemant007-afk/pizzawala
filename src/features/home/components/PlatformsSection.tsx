import { ExternalLink, Star } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';

export function PlatformsSection() {
  const { ratings, platforms } = businessConfig;

  return (
    <section
      id="reservations"
      className="border-t border-white/[0.06] bg-obsidian-soft py-20 text-ivory sm:py-26"
    >
      <Container>
        <div className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-obsidian-card px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
            <span>Ratings &amp; Reservations</span>
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight text-ivory sm:text-5xl">
            Trusted by <em className="italic text-ember">Diners</em>
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {ratings.map((rating) => (
            <a
              key={rating.platform}
              href={rating.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/10 bg-obsidian-card p-7 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/50"
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-stone-muted group-hover:text-ivory">
                {rating.platform}
              </p>
              <p className="mt-3 inline-flex items-center gap-2 font-display text-4xl font-bold text-gold">
                <Star className="h-4 w-4 fill-gold text-gold" aria-hidden="true" />
                {rating.score}
              </p>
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
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-obsidian-card px-6 py-3 text-xs font-semibold text-ivory transition-all hover:border-ember hover:bg-ember hover:text-white"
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
