import { Container } from '@/components/common/Container';
import { LogoImage } from '@/components/common/BrandLogo';
import { businessConfig } from '@/config/business';

export function OurBrandsSection() {
  const { brandName, flagshipBrandName, sisterBrands, legal } = businessConfig;

  return (
    <section id="brands" className="relative bg-obsidian-soft py-20 text-ivory sm:py-26">
      <Container>
        <div className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-gold">
            <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
            <span>Our Hospitality Portfolio</span>
            <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
          </div>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-ivory sm:text-5xl">
            Brands Under <em className="italic text-gold">{brandName}</em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm font-light leading-relaxed text-stone-muted sm:text-base">
            Distinct dining concepts brought together with consistent quality and warm hospitality.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {sisterBrands.map((brand) => {
            const isBistro = brand.id === 'bistro-by-pizzawala';
            const isKebabs = brand.id === 'ohh-kebabs';

            return (
              <article
                key={brand.id}
                className="group relative flex flex-col overflow-hidden rounded-none border border-gold/18 bg-obsidian-card transition-all duration-500 hover:-translate-y-1 hover:border-gold/55 hover:shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
              >
                {/* Thin top gold highlight on hover */}
                <span
                  className="h-px w-full bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  aria-hidden="true"
                />

                {/* Harmonized dark luxury logo showcase */}
                <div className="flex h-48 items-center justify-center border-b border-gold/12 bg-[#120f0c] p-8">
                  {isKebabs ? (
                    <div className="rounded-sm bg-[#f5efe3] px-5 py-3 shadow-md transition-transform duration-500 group-hover:scale-105">
                      <LogoImage logo={brand.logo} className="h-16 w-auto max-w-full" />
                    </div>
                  ) : (
                    <LogoImage
                      logo={brand.logo}
                      className={
                        brand.logo.crop
                          ? 'w-28 drop-shadow-[0_8px_20px_rgba(251,166,64,0.25)] transition-transform duration-500 group-hover:scale-105'
                          : `h-24 w-auto max-w-full transition-transform duration-500 group-hover:scale-105 ${
                              isBistro ? 'brightness-0 invert opacity-95' : ''
                            }`
                      }
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col p-7 text-center">
                  <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-gold">
                    {brand.category}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-ivory">
                    {brand.name}
                  </h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-stone-muted">
                    {brand.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-10 text-center text-xs font-light tracking-wide text-stone-muted">
          {brandName} &amp; {flagshipBrandName} is a unit of{' '}
          <span className="font-medium text-ivory">{legal.entityName}</span>.
        </p>
      </Container>
    </section>
  );
}
