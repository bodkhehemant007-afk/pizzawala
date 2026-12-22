import { Link } from 'react-router-dom';
import { Container } from '@/components/common/Container';

export function NotFoundPage() {
  return (
    <section className="py-24 text-center">
      <Container className="max-w-lg">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-crimson">404</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-neutral-900">Page Not Found</h1>
        <p className="mt-3 text-sm text-neutral-600">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-brand-crimson px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-crimson-dark"
        >
          Back to Home
        </Link>
      </Container>
    </section>
  );
}
