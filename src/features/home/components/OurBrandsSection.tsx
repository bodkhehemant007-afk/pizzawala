import { Phone } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { LogoImage } from '@/components/common/BrandLogo';
import { businessConfig } from '@/config/business';

export function OurBrandsSection() {
  const { brandName, flagshipBrandName, sisterBrands, legal } = businessConfig;

  return (
    <section id="brands" className="relative bg-obsidian-soft py-20 text-ivory sm:py-26">
      <Container>
        <div className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-obsidian-card px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
            <span>Our Hospitality Portfolio</span>
          </div>
          <h2 className="font-display text-4xl font-bold tracking-tight text-ivory sm:text-5xl">
            Our <em className="italic text-ember">Brands</em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm font-normal leading-relaxed text-stone-muted sm:text-base">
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
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-obsidian-card transition-all duration-300 hover:-translate-y-1 hover:border-ember/50 hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
              >
                {/* Clean logo showcase */}
                <div className="flex h-52 items-center justify-center border-b border-white/[0.08] bg-[#100c09] p-6">
                  {isKebabs ? (
                    <div className="rounded-xl bg-[#f5efe3] px-5 py-3 shadow-md transition-transform duration-300 group-hover:scale-105">
                      <LogoImage logo={brand.logo} className="h-16 w-auto max-w-full" />
                    </div>
                  ) : (
                    <LogoImage
                      logo={brand.logo}
                      className={
                        brand.logo.crop
                          ? 'h-36 w-auto max-w-full drop-shadow-[0_8px_20px_rgba(251,166,64,0.2)] transition-transform duration-300 group-hover:scale-105'
                          : `h-24 w-auto max-w-full transition-transform duration-300 group-hover:scale-105 ${
                              isBistro ? 'brightness-0 invert opacity-95' : ''
                            }`
                      }
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col p-7 text-center">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
                    {brand.category}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-ivory">
                    {brand.name}
                  </h3>
                  <p className="mt-3 text-sm font-normal leading-relaxed text-stone-muted">
                    {brand.description}
                  </p>

                  <div className="mt-auto pt-6">
                    <a
                      href={brand.phoneHref}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/40 bg-transparent px-5 py-3 text-xs font-semibold text-gold transition-all hover:border-ember hover:bg-ember hover:text-white"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      Call {brand.phoneDisplay}
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-10 text-center text-xs font-normal text-stone-muted">
          {brandName} &amp; {flagshipBrandName} is a unit of{' '}
          <span className="font-medium text-ivory">{legal.entityName}</span>.
        </p>
      </Container>
    </section>
  );
}
