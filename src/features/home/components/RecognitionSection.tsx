import { Award, Flame, Trophy } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';

export function RecognitionSection() {
  const { recognitions, heroMotto } = businessConfig;

  return (
    <section
      id="recognition"
      className="relative border-t border-white/[0.06] bg-obsidian-soft py-20 text-ivory sm:py-26"
    >
      <Container>
        <div className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-obsidian-card px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
            <span>Our Recognition</span>
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight text-ivory sm:text-5xl">
            Awards &amp; <em className="italic text-ember">Honours</em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm font-normal leading-relaxed text-stone-muted sm:text-base">
            Celebrated by diners and leading dining platforms for craft, consistency, and
            hospitality.
          </p>
        </div>

        {/* Clean image-free balanced grid of recognition cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {recognitions.map((item) => (
            <article
              key={item.id}
              className={`flex flex-col rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-0.5 ${
                item.featured
                  ? 'border-gold/35 bg-[#1b140e] hover:border-gold/70'
                  : 'border-white/10 bg-obsidian-card hover:border-ember/45'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                {item.logoSrc ? (
                  <img
                    src={item.logoSrc}
                    alt={item.logoAlt || item.title}
                    className="h-11 w-11 rounded-xl object-cover shadow-sm"
                  />
                ) : (
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full border ${
                      item.featured
                        ? 'border-ember/50 bg-ember/15 text-ember'
                        : 'border-gold/25 bg-obsidian text-gold'
                    }`}
                  >
                    {item.featured ? (
                      <Trophy className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Award className="h-4 w-4" aria-hidden="true" />
                    )}
                  </div>
                )}
                <span className="rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-gold">
                  {item.years}
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-ivory">
                {item.title}
              </h3>
              <p className="mt-2 text-sm font-normal leading-relaxed text-stone-muted">
                {item.detail}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-12 flex items-center justify-center gap-2 text-center font-display text-xl italic text-gold sm:text-2xl">
          <Flame className="h-4.5 w-4.5 shrink-0 text-ember" aria-hidden="true" />
          <span>{heroMotto}</span>
        </p>
      </Container>
    </section>
  );
}
