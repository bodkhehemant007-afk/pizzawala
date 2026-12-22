import { Building2, Clock, Mail, MapPin, Phone, UtensilsCrossed } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { InfoCard } from '@/components/common/InfoCard';
import { businessConfig } from '@/config/business';
import { formatFullAddress } from '@/utils/formatters';

export function BusinessDetailsSection() {
  const { address, hours, contact, serviceOptions, specialties, legal, sisterBrands } =
    businessConfig;
  const brandListText = sisterBrands.map((b) => b.name).join(', ');

  return (
    <section className="border-t border-neutral-100 bg-brand-cream/60 py-14 sm:py-16">
      <Container>
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-crimson">
            Official Business Information
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-neutral-900 sm:text-3xl">
            Visit or Reach Us
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={MapPin} title="Location & Address">
            <p>{formatFullAddress(address)}</p>
            <a
              href={address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm font-semibold text-brand-crimson hover:underline"
            >
              Open in Google Maps &rarr;
            </a>
          </InfoCard>

          <InfoCard icon={Clock} title="Opening Hours & Service">
            <p className="font-medium text-neutral-900">{hours.summary}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {serviceOptions.map((option) => (
                <li
                  key={option}
                  className="rounded-full bg-brand-cream px-2.5 py-1 text-xs font-medium text-neutral-700"
                >
                  {option}
                </li>
              ))}
            </ul>
          </InfoCard>

          <InfoCard icon={Phone} title="Direct Contact">
            <div className="space-y-2">
              <p>
                <a
                  href={contact.phoneHref}
                  className="font-medium text-neutral-900 hover:text-brand-crimson"
                >
                  {contact.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-1.5 break-all">
                <Mail className="h-3.5 w-3.5 shrink-0 text-neutral-400" aria-hidden="true" />
                <a href={`mailto:${contact.email}`} className="hover:text-brand-crimson">
                  {contact.email}
                </a>
              </p>
              <p className="text-xs text-neutral-500">
                Customer support &amp; dine-in inquiries welcome during operating hours.
              </p>
            </div>
          </InfoCard>
        </div>

        {/* Highlights & Legal identity strip */}
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div className="flex items-start gap-4 rounded-2xl border border-neutral-200 bg-white p-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-cream text-brand-crimson">
              <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-neutral-900">Popular Offerings</h3>
              <p className="mt-1 text-sm text-neutral-600">{specialties.join(' · ')}</p>
            </div>
          </div>

          <div className="flex items-start gap-4 rounded-2xl border border-neutral-200 bg-white p-6">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-cream text-brand-crimson">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-neutral-900">Legal Identity</h3>
              <p className="mt-1 text-sm text-neutral-600">
                {brandListText} are operated by{' '}
                <span className="font-medium text-neutral-900">{legal.entityName}</span>.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
