import { Building2, CheckCircle2, MapPin } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';
import { formatFullAddress } from '@/utils/formatters';

export function AboutPage() {
  const {
    brandName,
    flagshipBrandName,
    description,
    legal,
    address,
    serviceOptions,
    specialties,
    priceRange,
  } = businessConfig;

  return (
    <section className="bg-obsidian py-16 text-ivory sm:py-24">
      <Container className="max-w-3xl">
        <div className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-gold">
          <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
          <span>About Us</span>
        </div>
        <h1 className="font-display text-4xl font-semibold text-ivory sm:text-5xl">{brandName}</h1>
        <p className="mt-6 text-base font-light leading-relaxed text-ivory/85">{description}</p>
        <p className="mt-4 text-base font-light leading-relaxed text-stone-muted">
          Located in {address.area}, {address.city}, we welcome guests for relaxed dine-in meals,
          outdoor seating, takeaway, and online delivery. With an accessible price range of{' '}
          {priceRange}, our kitchen focuses on handcrafted wood-fired pizzas, comforting pastas,
          sizzlers, and vegetarian-friendly options.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-none border border-gold/18 bg-obsidian-card p-6">
            <h2 className="font-display text-2xl font-semibold text-ivory">Service Options</h2>
            <ul className="mt-4 space-y-2.5 text-sm font-light text-ivory/80">
              {serviceOptions.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-none border border-gold/18 bg-obsidian-card p-6">
            <h2 className="font-display text-2xl font-semibold text-ivory">Popular Dishes</h2>
            <ul className="mt-4 space-y-2.5 text-sm font-light text-ivory/80">
              {specialties.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-none border border-gold/18 bg-obsidian-card p-7">
          <div className="flex items-center gap-2.5 text-ivory">
            <Building2 className="h-5 w-5 text-gold" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold">
              Business &amp; Legal Information
            </h2>
          </div>
          <dl className="mt-5 space-y-3 text-sm font-light text-stone-muted">
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                Brand Name
              </dt>
              <dd className="mt-1 text-ivory/90">{brandName}</dd>
            </div>
            <div>
              <dt className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                Legal Entity
              </dt>
              <dd className="mt-1 text-ivory/90">
                {brandName} &amp; {flagshipBrandName} is a unit of{' '}
                <strong className="font-semibold text-ivory">{legal.entityName}</strong>.
              </dd>
            </div>
            <div className="flex items-start gap-2.5 pt-1">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <dd className="text-ivory/80">{formatFullAddress(address)}</dd>
            </div>
            {legal.gstNumber && (
              <div>
                <dt className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                  GSTIN
                </dt>
                <dd className="mt-1 text-ivory/90">{legal.gstNumber}</dd>
              </div>
            )}
            {legal.fssaiNumber && (
              <div>
                <dt className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                  FSSAI License
                </dt>
                <dd className="mt-1 text-ivory/90">{legal.fssaiNumber}</dd>
              </div>
            )}
          </dl>
        </div>
      </Container>
    </section>
  );
}
