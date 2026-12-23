import { MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';
import { buildWhatsAppUrl } from '@/utils/formatters';

export function BrandHero() {
  const {
    brandName,
    flagshipBrandName,
    description,
    category,
    priceRange,
    contact,
    address,
    heroBackgroundSrc,
  } = businessConfig;

  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    `Hello ${brandName}, I would like to inquire about ${flagshipBrandName} and your hospitality brands.`,
  );

  return (
    <section className="relative flex min-h-[calc(100vh-74px)] flex-col justify-center overflow-hidden bg-obsidian py-16 text-ivory sm:py-20">
      {/* Full-bleed compressed wood-fired oven & pizza photography */}
      <img
        src={heroBackgroundSrc}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.03] object-cover object-center brightness-[0.82] contrast-[1.08]"
      />

      {/* Editorial asymmetric left-to-right obsidian gradient (matches luxury dark bistro aesthetic) */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b0a08]/78 via-[#0b0a08]/35 to-[#0b0a08]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b0a08]/92 via-[#0b0a08]/58 to-[#0b0a08]/25 lg:to-transparent"
        aria-hidden="true"
      />
      {/* Subtle thin architectural gold corner accents */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          {/* Thin gold line + tracked uppercase location eyebrow */}
          <div className="mb-7 inline-flex items-center gap-3.5 text-[11px] font-medium uppercase tracking-[0.3em] text-gold drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] sm:text-xs">
            <span className="h-px w-10 bg-gold/80" aria-hidden="true" />
            <span>{address.city}</span>
          </div>

          {/* Crisp main Pizzawala logo positioned over the warm dark wood-fired backdrop */}
          <div className="mx-auto max-w-[300px] drop-shadow-[0_14px_34px_rgba(0,0,0,0.9)] sm:max-w-[380px] lg:mx-0">
            <BrandLogo size="lg" className="!mx-0 !max-w-full" />
          </div>

          {/* Editorial serif lead matching fine-dining typography hierarchy */}
          <h1 className="sr-only">
            {brandName} — {businessConfig.tagline}
          </h1>
          <p className="mt-7 font-display text-2xl font-medium italic leading-snug text-gold drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-3xl">
            {businessConfig.tagline}
          </p>
          <p className="mt-3 max-w-xl text-base font-light leading-relaxed text-ivory/88 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] sm:text-[17px] lg:mx-0 mx-auto">
            {description}
          </p>
          <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.18em] text-stone-muted drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] sm:text-xs">
            {category} &nbsp;·&nbsp; {priceRange} &nbsp;·&nbsp; {address.area}, {address.city}
          </p>

          {/* Sharp architectural buttons mirroring the reference screenshot */}
          <div className="mt-9 flex flex-col items-center gap-3.5 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href={contact.phoneHref}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-none bg-gold px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0b0a08] shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all hover:bg-gold-soft sm:w-auto"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              Call {contact.phoneDisplay}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-none border border-ivory/35 bg-[#0b0a08]/35 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory backdrop-blur-sm transition-all hover:border-gold hover:bg-[#0b0a08]/60 hover:text-gold sm:w-auto"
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
        className="relative z-10 mx-auto mt-14 inline-flex flex-col items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.34em] text-stone-muted transition-colors hover:text-gold sm:mt-16"
      >
        <span>Discover</span>
        <span className="h-8 w-px bg-gradient-to-b from-gold/80 to-transparent" />
      </a>
    </section>
  );
}
