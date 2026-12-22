import { Container } from '@/components/common/Container';
import { LogoImage } from '@/components/common/BrandLogo';
import { businessConfig } from '@/config/business';

export function OurBrandsSection() {
  const { brandName, sisterBrands, legal } = businessConfig;

  return (
    <section className="bg-white py-14 sm:py-20">
      <Container>
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-brick">
            Our Hospitality Portfolio
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-neutral-900 sm:text-3xl">
            Brands Under {brandName}
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-neutral-600 sm:text-base">
            Distinct dining concepts brought together with consistent quality and warm hospitality.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {sisterBrands.map((brand) => (
            <article
              key={brand.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-all hover:border-brand-brick/40 hover:shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
            >
              {/* Clean logo frame tuned for each logo's contrast & transparent crop */}
              <div
                className={`flex h-44 items-center justify-center border-b border-neutral-100 p-6 ${brand.surfaceClass}`}
              >
                <LogoImage
                  logo={brand.logo}
                  className={
                    brand.logo.crop
                      ? 'w-28 drop-shadow-sm'
                      : 'h-24 w-auto max-w-full'
                  }
                />
              </div>

              <div className="flex flex-1 flex-col p-6 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-brick">
                  {brand.category}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-neutral-900">
                  {brand.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {brand.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-neutral-500">
          All brands shown above are owned and operated under{' '}
          <span className="font-medium text-neutral-800">{legal.entityName}</span>.
        </p>
      </Container>
    </section>
  );
}
