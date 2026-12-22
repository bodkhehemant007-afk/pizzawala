import { Link } from 'react-router-dom';
import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';
import { legalNavItems, mainNavItems } from '@/config/navigation';
import { formatFullAddress } from '@/utils/formatters';

export function Footer() {
  const { brandName, legal, contact, address } = businessConfig;

  return (
    <footer className="bg-brand-charcoal text-neutral-300">
      {/* Structured contact & navigation strip */}
      <Container className="py-10">
        <div className="grid gap-8 border-b border-white/10 pb-8 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-semibold text-white">{brandName}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-neutral-400">
              {businessConfig.description}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Contact &amp; Location
            </p>
            <address className="mt-2 space-y-1.5 text-sm not-italic text-neutral-300">
              <p>{formatFullAddress(address)}</p>
              <p>
                <a href={contact.phoneHref} className="transition-colors hover:text-white">
                  {contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${contact.email}`} className="transition-colors hover:text-white">
                  {contact.email}
                </a>
              </p>
              {legal.gstNumber && <p className="text-neutral-400">GSTIN: {legal.gstNumber}</p>}
              {legal.fssaiNumber && (
                <p className="text-neutral-400">FSSAI Lic. No.: {legal.fssaiNumber}</p>
              )}
            </address>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Quick Links
            </p>
            <ul className="mt-2 space-y-1.5 text-sm">
              {[...mainNavItems, ...legalNavItems].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-neutral-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Official legal attribution bar (matches WhatsApp / Meta verification pattern) */}
        <p className="pt-6 text-center text-xs leading-relaxed text-neutral-200 sm:text-sm">
          {legal.entityName} | {legal.copyrightYear} | &ldquo;{brandName}&rdquo; is a unit of
          &ldquo;{legal.entityName}&rdquo;. | All Rights Reserved
        </p>
      </Container>
    </footer>
  );
}
