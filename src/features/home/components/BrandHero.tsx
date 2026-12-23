import { Flame, MessageCircle, Phone, Trophy } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';
import { buildWhatsAppUrl } from '@/utils/formatters';

export function BrandHero() {
  const {
    brandName,
    flagshipBrandName,
    tagline,
    heroHeadline,
    heroDescription,
    heroMotto,
    contact,
    address,
    heroBackgroundSrc,
    recognitions,
  } = businessConfig;

  const featuredRecognitions = recognitions.filter((item) => item.featured);
  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    `Hello ${brandName}, I would like to inquire about ${flagshipBrandName} and your hospitality brands.`,
  );

  return (
    <section className="relative flex min-h-[calc(100vh-74px)] flex-col justify-center overflow-hidden bg-obsidian py-14 text-ivory sm:py-18">
      {/* Full-bleed compressed wood-fired oven & pizza photography */}
      <img
        src={heroBackgroundSrc}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.03] object-cover object-center brightness-[0.82] contrast-[1.08]"
      />

      {/* Editorial dark obsidian gradients for crisp legibility over glowing flames */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b0a08]/80 via-[#0b0a08]/40 to-[#0b0a08]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b0a08]/94 via-[#0b0a08]/64 to-[#0b0a08]/25 lg:to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          {/* Thin gold line + tracked uppercase location eyebrow */}
          <div className="mb-6 inline-flex items-center gap-3.5 text-[11px] font-medium uppercase tracking-[0.3em] text-gold drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] sm:text-xs">
            <span className="h-px w-10 bg-gold/80" aria-hidden="true" />
            <span>{address.city}</span>
          </div>

          {/* Crisp main Pizzawala logo */}
          <div className="mx-auto max-w-[270px] drop-shadow-[0_14px_34px_rgba(0,0,0,0.92)] sm:max-w-[330px] lg:mx-0">
            <BrandLogo size="lg" className="!mx-0 !max-w-full" />
          </div>

          {/* Hero editorial copy */}
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ivory drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] sm:text-5xl lg:text-[3.4rem]">
            {heroHeadline}
          </h1>
          <p className="mt-2.5 font-display text-xl font-medium italic text-gold drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] sm:text-2xl">
            {tagline}
          </p>
          <p className="mx-auto mt-3.5 max-w-xl text-sm font-light leading-relaxed text-ivory/88 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] sm:text-base lg:mx-0">
            {heroDescription}
          </p>

          {/* Featured recognition badges */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
            {featuredRecognitions.map((item) => (
              <a
                key={item.id}
                href="#recognition"
                className="inline-flex items-center gap-2 rounded-none border border-gold/35 bg-[#0b0a08]/55 px-3.5 py-2 text-[11px] font-medium tracking-[0.06em] text-ivory backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
              >
                <Trophy className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  {item.title} &ndash;{' '}
                  <span className="text-gold">{item.years.replace(/ · /g, ', ')}</span>
                </span>
              </a>
            ))}
          </div>

          {/* Signature motto line */}
          <p className="mt-5 inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-gold/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] sm:text-[13px]">
            <Flame className="h-3.5 w-3.5 shrink-0 text-brand-flame" aria-hidden="true" />
            <span>{heroMotto}</span>
          </p>

          {/* Primary & secondary CTAs: ORDER NOW | EXPLORE MENU */}
          <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#reservations"
              className="inline-flex w-full items-center justify-center gap-2 rounded-none bg-gold px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#0b0a08] shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all hover:bg-gold-soft sm:w-auto"
            >
              Order Now
            </a>
            <a
              href="#gallery"
              className="inline-flex w-full items-center justify-center gap-2 rounded-none border border-ivory/40 bg-[#0b0a08]/35 px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-ivory backdrop-blur-sm transition-all hover:border-gold hover:bg-[#0b0a08]/60 hover:text-gold sm:w-auto"
            >
              Explore Menu
            </a>
          </div>

          {/* Direct Call & WhatsApp quick links for guests & verification */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-ivory/75 lg:justify-start">
            <a
              href={contact.phoneHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
            >
              <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {contact.phoneDisplay}
            </a>
            <span className="h-3 w-px bg-gold/30" aria-hidden="true" />
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
            >
              <MessageCircle className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </Container>

      {/* Bottom centered minimal scroll cue */}
      <a
        href="#brands"
        className="relative z-10 mx-auto mt-10 inline-flex flex-col items-center gap-2 text-[10px] font-medium uppercase tracking-[0.34em] text-stone-muted transition-colors hover:text-gold sm:mt-12"
      >
        <span>Discover</span>
        <span className="h-7 w-px bg-gradient-to-b from-gold/80 to-transparent" />
      </a>
    </section>
  );
}
