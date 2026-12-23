import { Link } from 'react-router-dom';
import { Container } from '@/components/common/Container';

export function NotFoundPage() {
  return (
    <section className="bg-obsidian py-28 text-center text-ivory">
      <Container className="max-w-lg">
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-gold">404</p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-ivory">Page Not Found</h1>
        <p className="mt-3 text-sm font-light text-stone-muted">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex items-center justify-center rounded-none bg-gold px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-colors hover:bg-gold-soft"
        >
          Back to Home
        </Link>
      </Container>
    </section>
  );
}
