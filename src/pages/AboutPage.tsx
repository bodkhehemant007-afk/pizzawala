import { Building2, CheckCircle2, MapPin } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';
import { formatFullAddress } from '@/utils/formatters';

export function AboutPage() {
  const { brandName, description, legal, address, serviceOptions, specialties, priceRange, sisterBrands } =
    businessConfig;
  const brandListText = sisterBrands.map((b) => b.name).join(', ');

  return (
    <section className="py-14 sm:py-20">
      <Container className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-crimson">
          About Us
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-neutral-900 sm:text-4xl">
          {brandName}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-neutral-600">{description}</p>
        <p className="mt-4 text-base leading-relaxed text-neutral-600">
          Located in {address.area}, {address.city}, we welcome guests for relaxed dine-in meals,
          outdoor seating, takeaway, and online delivery. With an accessible price range of{' '}
          {priceRange}, our kitchen focuses on handcrafted wood-fired pizzas, comforting pastas,
          sizzlers, and vegetarian-friendly options.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-neutral-200 bg-brand-cream/50 p-6">
            <h2 className="text-base font-semibold text-neutral-900">Service Options</h2>
            <ul className="mt-3 space-y-2 text-sm text-neutral-700">
              {serviceOptions.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-crimson" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-brand-cream/50 p-6">
            <h2 className="text-base font-semibold text-neutral-900">Popular Dishes</h2>
            <ul className="mt-3 space-y-2 text-sm text-neutral-700">
              {specialties.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-neutral-200 bg-white p-6">
          <div className="flex items-center gap-2 text-neutral-900">
            <Building2 className="h-5 w-5 text-brand-crimson" aria-hidden="true" />
            <h2 className="text-base font-semibold">Business &amp; Legal Information</h2>
          </div>
          <dl className="mt-4 space-y-2.5 text-sm text-neutral-600">
            <div>
              <dt className="font-medium text-neutral-900">Brand Name</dt>
              <dd>{brandName}</dd>
            </div>
            <div>
              <dt className="font-medium text-neutral-900">Owned Brands</dt>
              <dd>
                {brandListText} are units of &ldquo;{legal.entityName}&rdquo;.
              </dd>
            </div>
            <div className="flex items-start gap-2 pt-1">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400" aria-hidden="true" />
              <dd>{formatFullAddress(address)}</dd>
            </div>
            {legal.gstNumber && (
              <div>
                <dt className="font-medium text-neutral-900">GSTIN</dt>
                <dd>{legal.gstNumber}</dd>
              </div>
            )}
            {legal.fssaiNumber && (
              <div>
                <dt className="font-medium text-neutral-900">FSSAI License</dt>
                <dd>{legal.fssaiNumber}</dd>
              </div>
            )}
          </dl>
        </div>
      </Container>
    </section>
  );
}
