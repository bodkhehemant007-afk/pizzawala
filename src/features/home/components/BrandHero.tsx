import { MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';
import { buildWhatsAppUrl } from '@/utils/formatters';

export function BrandHero() {
  const { brandName, description, category, priceRange, contact } = businessConfig;
  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    `Hello ${brandName}, I would like to inquire about your menu and table availability.`,
  );

  return (
    <section className="bg-white py-14 sm:py-20 lg:py-24">
      <Container className="text-center">
        <BrandLogo size="lg" />

        <div className="mx-auto mt-8 max-w-2xl">
          <h1 className="font-display text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            {brandName}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-neutral-600 sm:text-lg">
            {description}
          </p>
          <p className="mt-2 text-sm font-medium text-neutral-500">
            {category} · {priceRange} · {businessConfig.address.area}, {businessConfig.address.city}
          </p>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={contact.phoneHref}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-crimson px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-crimson-dark sm:w-auto"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {contact.phoneDisplay}
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold text-neutral-900 transition-colors hover:border-neutral-400 hover:bg-neutral-50 sm:w-auto"
          >
            <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            Chat on WhatsApp
          </a>
        </div>
      </Container>
    </section>
  );
}
