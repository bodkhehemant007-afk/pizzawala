import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';
import { mainNavItems, legalNavItems } from '@/config/navigation';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { contact } = businessConfig;

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-normal tracking-tight transition-colors ${
      isActive ? 'text-ivory' : 'text-stone-muted hover:text-ivory'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-obsidian/90 backdrop-blur-md">
      <Container className="flex h-[76px] items-center justify-between gap-4">
        {/* Left: Brand logo */}
        <Link
          to="/"
          className="flex shrink-0 items-center focus:outline-none"
          aria-label="Pizzawala Home"
          onClick={() => setMobileMenuOpen(false)}
        >
          <BrandLogo size="sm" />
        </Link>

        {/* Center: Clean minimal links (ATIX-inspired structure) */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {mainNavItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass} end={item.to === '/'}>
              {item.label}
            </NavLink>
          ))}
          {legalNavItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              {item.label === 'Privacy Policy' ? 'Privacy' : 'Terms'}
            </NavLink>
          ))}
        </nav>

        {/* Right: Warm golden amber pill CTA */}
        <div className="hidden items-center md:flex">
          <a
            href={contact.phoneHref}
            className="inline-flex items-center justify-center rounded-full bg-gold px-5 py-2 text-xs font-semibold text-obsidian shadow-[0_6px_20px_rgba(240,202,122,0.18)] transition-colors hover:bg-gold-soft"
          >
            Call Us
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-ivory transition-colors hover:border-gold/60 hover:text-gold md:hidden"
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
          className="border-t border-white/[0.08] bg-obsidian-soft px-5 py-5 md:hidden"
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
            <a
              href={contact.phoneHref}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex w-fit items-center justify-center rounded-full bg-gold px-5 py-2.5 text-xs font-semibold text-obsidian transition-colors hover:bg-gold-soft"
            >
              Call {contact.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
