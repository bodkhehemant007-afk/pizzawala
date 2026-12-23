import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Container } from '@/components/common/Container';
import { mainNavItems, legalNavItems } from '@/config/navigation';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-1 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors ${
      isActive ? 'text-gold' : 'text-ivory/75 hover:text-ivory'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-gold/15 bg-obsidian/95 backdrop-blur-md">
      <Container className="flex h-[74px] items-center justify-between">
        <Link
          to="/"
          className="flex items-center focus:outline-none"
          aria-label="Pizzawala Home"
          onClick={() => setMobileMenuOpen(false)}
        >
          <BrandLogo size="sm" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {mainNavItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass} end={item.to === '/'}>
              {item.label}
            </NavLink>
          ))}
          <span className="h-3.5 w-px bg-gold/25" aria-hidden="true" />
          {legalNavItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              {item.label === 'Privacy Policy' ? 'Privacy' : 'Terms'}
            </NavLink>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-gold/20 text-ivory transition-colors hover:border-gold/60 hover:text-gold md:hidden"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-gold/15 bg-obsidian-soft px-5 py-5 md:hidden"
        >
          <div className="flex flex-col gap-4">
            {[...mainNavItems, ...legalNavItems].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
