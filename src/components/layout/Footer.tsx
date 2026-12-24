import { Link } from 'react-router-dom';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';
import { legalNavItems, mainNavItems } from '@/config/navigation';
import { formatFullAddress } from '@/utils/formatters';

export function Footer() {
  const { brandName, flagshipBrandName, legal, contact, address } = businessConfig;

  return (
    <footer className="border-t border-white/[0.08] bg-[#090605] text-stone-muted">
      <Container className="py-14">
        <div className="grid gap-10 border-b border-gold/15 pb-10 md:grid-cols-3">
          <div>
            <Link to="/" aria-label={`${brandName} Home`} className="inline-block">
              <BrandLogo size="md" />
            </Link>
            <p className="mt-4 max-w-sm text-sm font-light leading-relaxed text-stone-muted">
              {businessConfig.description}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
              Contact &amp; Location
            </p>
            <address className="mt-4 space-y-2 text-sm font-light not-italic text-ivory/80">
              <p className="leading-relaxed">{formatFullAddress(address)}</p>
              <p>
                <a href={contact.phoneHref} className="transition-colors hover:text-gold">
                  {contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${contact.email}`} className="transition-colors hover:text-gold">
                  {contact.email}
                </a>
              </p>
              {legal.gstNumber && <p className="text-stone-muted">GSTIN: {legal.gstNumber}</p>}
              {legal.fssaiNumber && (
                <p className="text-stone-muted">FSSAI Lic. No.: {legal.fssaiNumber}</p>
              )}
            </address>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
              Quick Links
            </p>
            <ul className="mt-4 space-y-2 text-sm font-light">
              {[...mainNavItems, ...legalNavItems].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-ivory/80 transition-colors hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Official legal attribution bar */}
        <p className="pt-7 text-center text-xs font-light tracking-wide text-ivory/75 sm:text-sm">
          {legal.copyrightYear}. {brandName} &amp; {flagshipBrandName} is a unit of{' '}
          {legal.entityName}. All Rights Reserved.
        </p>
      </Container>
    </footer>
  );
}
