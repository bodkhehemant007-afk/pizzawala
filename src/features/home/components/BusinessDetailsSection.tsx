import { Building2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { InfoCard } from '@/components/common/InfoCard';
import { businessConfig } from '@/config/business';
import { formatFullAddress } from '@/utils/formatters';

export function BusinessDetailsSection() {
  const { address, hours, contact, serviceOptions, legal, brandName, flagshipBrandName } =
    businessConfig;

  return (
    <section
      id="details"
      className="border-t border-white/[0.06] bg-obsidian py-20 text-ivory sm:py-26"
    >
      <Container>
        <div className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-obsidian-card px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
            <span>Official Business Information</span>
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight text-ivory sm:text-5xl">
            Visit or <em className="italic text-ember">Reach Us</em>
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <InfoCard icon={MapPin} title="Location & Address">
            <p className="text-ivory/85">{formatFullAddress(address)}</p>
            <a
              href={address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-xs font-semibold text-gold transition-colors hover:text-ember"
            >
              Open in Google Maps &rarr;
            </a>
          </InfoCard>

          <InfoCard icon={Clock} title="Opening Hours & Service">
            <p className="font-medium text-ivory">{hours.summary}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {serviceOptions.map((option) => (
                <li
                  key={option}
                  className="rounded-full border border-white/12 bg-obsidian px-3 py-1 text-[11px] font-medium text-gold"
                >
                  {option}
                </li>
              ))}
            </ul>
          </InfoCard>

          <InfoCard icon={Phone} title="Direct Contact">
            <div className="space-y-2.5">
              <p>
                <a
                  href={contact.phoneHref}
                  className="font-medium text-ivory transition-colors hover:text-gold"
                >
                  {contact.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2 break-all">
                <Mail className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                <a href={`mailto:${contact.email}`} className="transition-colors hover:text-gold">
                  {contact.email}
                </a>
              </p>
              <p className="pt-1 text-xs text-stone-muted">
                Customer support &amp; dine-in inquiries welcome during operating hours.
              </p>
            </div>
          </InfoCard>
        </div>

        <div className="mt-5">
          <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-obsidian-card p-7 transition-colors hover:border-ember/45">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-obsidian text-gold">
              <Building2 className="h-4.5 w-4.5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-ivory">Legal Identity</h3>
              <p className="mt-1.5 text-sm font-normal text-stone-muted">
                {brandName} &amp; {flagshipBrandName} is a unit of{' '}
                <span className="font-medium text-ivory">{legal.entityName}</span>.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
