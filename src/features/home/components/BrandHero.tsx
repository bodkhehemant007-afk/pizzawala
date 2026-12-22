import { MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';
import { buildWhatsAppUrl } from '@/utils/formatters';

export function BrandHero() {
  const { brandName, flagshipBrandName, description, category, priceRange, contact, address } =
    businessConfig;
  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    `Hello ${brandName}, I would like to inquire about ${flagshipBrandName} and your hospitality brands.`,
  );

  return (
    <section className="relative overflow-hidden bg-brand-espresso py-16 text-white sm:py-22 lg:py-28">
      {/* Subtle warm oven-ember glow echoing the flame in pizzawala.png */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-flame/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-flame/30 to-transparent"
        aria-hidden="true"
      />

      <Container className="relative text-center">
        <BrandLogo size="lg" />

        <div className="mx-auto mt-8 max-w-2xl">
          <h1 className="sr-only">
            {brandName} — {businessConfig.tagline}
          </h1>
          <p className="text-base leading-relaxed text-neutral-300 sm:text-lg">{description}</p>
          <p className="mt-2.5 text-sm font-medium text-brand-flame/90">
            {category} · {priceRange} · {address.area}, {address.city}
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={contact.phoneHref}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-brick px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-brick-dark sm:w-auto"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {contact.phoneDisplay}
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/35 hover:bg-white/10 sm:w-auto"
          >
            <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            Chat on WhatsApp
          </a>
        </div>
      </Container>
    </section>
  );
}
