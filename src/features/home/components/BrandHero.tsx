import { Link } from 'react-router-dom';
import { Flame, MessageCircle, Phone } from 'lucide-react';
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
    hours,
    heroBackgroundSrc,
  } = businessConfig;

  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    `Hello ${brandName}, I would like to inquire about ${flagshipBrandName} and your hospitality brands.`,
  );

  return (
    <section className="relative flex min-h-[calc(100vh-76px)] flex-col justify-center overflow-hidden bg-obsidian py-14 text-ivory sm:py-20">
      {/* Full-bleed user-provided hero background image (public/hero-bg.webp) */}
      <img
        src={heroBackgroundSrc}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.02] object-cover object-[65%_58%] brightness-[0.86] contrast-[1.06]"
      />

      {/* ATIX-inspired warm dark left-to-right scrim preserving fiery flames & pizza */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0d0a08]/94 via-[#0d0a08]/68 to-[#0d0a08]/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0d0a08]/72 via-transparent to-[#0d0a08]"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          {/* Rounded-full dark pill eyebrow with ember dot (ATIX reference signature) */}
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/40 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory/85 backdrop-blur-sm sm:text-[11px]">
            <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
            <span>
              {address.city} &nbsp;·&nbsp; {hours.summary}
            </span>
          </div>

          {/* Crisp main Pizzawala logo */}
          <div className="mx-auto max-w-[230px] drop-shadow-[0_12px_28px_rgba(0,0,0,0.85)] sm:max-w-[270px] lg:mx-0">
            <BrandLogo size="lg" className="!mx-0 !max-w-full" />
          </div>

          {/* Bold upright Fraunces headline + fiery ember italic accent */}
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-tight text-ivory sm:text-5xl lg:text-[4rem]">
            {heroHeadline}
          </h1>
          <p className="mt-2 font-display text-2xl font-semibold italic leading-tight text-ember sm:text-3xl lg:text-[2.35rem]">
            {tagline}
          </p>

          {/* Clean body copy */}
          <p className="mx-auto mt-5 max-w-lg text-sm font-normal leading-relaxed text-stone-muted sm:text-[15px] lg:mx-0">
            {heroDescription}
          </p>

          {/* Primary CTA button */}
          <div className="mt-8 flex justify-center lg:justify-start">
            <Link
              to="/contact#order-form"
              className="inline-flex w-full items-center justify-center rounded-full bg-ember px-8 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(229,101,46,0.32)] transition-all hover:bg-ember-dark sm:w-auto"
            >
              Order Now
            </Link>
          </div>

          {/* Motto line */}
          <p className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-ivory/80 sm:text-[13px]">
            <Flame className="h-3.5 w-3.5 shrink-0 text-ember" aria-hidden="true" />
            <span>{heroMotto}</span>
          </p>

          {/* Bottom structured recognition & quick contact row */}
          <div className="mt-9 flex flex-col items-center gap-x-10 gap-y-5 border-t border-white/10 pt-7 sm:flex-row sm:flex-wrap sm:items-start sm:justify-center lg:justify-start">
            <a href="#recognition" className="group text-center lg:text-left">
              <p className="font-display text-xl font-bold leading-snug text-gold transition-colors group-hover:text-ember sm:text-[1.45rem]">
                Best in Pizza &ndash; Restaurant Awards
              </p>
              <div className="mt-2.5 space-y-1.5 text-xs font-medium tracking-[0.06em] text-ivory/85">
                <p className="flex items-center justify-center gap-2 lg:justify-start">
                  <img
                    src="/swiggy-logo.webp"
                    alt="Swiggy"
                    className="h-5 w-5 rounded-[5px] object-cover shadow-sm"
                  />
                  <span>
                    <span className="text-stone-muted">Swiggy &ndash;</span> 2025, 2026
                  </span>
                </p>
                <p className="flex items-center justify-center gap-2 lg:justify-start">
                  <img
                    src="/zomato-logo.webp"
                    alt="Zomato"
                    className="h-5 w-5 rounded-[5px] object-cover shadow-sm"
                  />
                  <span>
                    <span className="text-stone-muted">Zomato &ndash;</span> 2024, 2025, 2026
                  </span>
                </p>
              </div>
            </a>

            <div className="hidden h-14 w-px bg-white/10 sm:block" aria-hidden="true" />

            <div className="flex flex-col items-center gap-2 sm:pt-1 lg:items-start">
              <a
                href={contact.phoneHref}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ivory transition-colors hover:text-gold"
              >
                <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                {contact.phoneDisplay}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-muted transition-colors hover:text-emerald-400"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
