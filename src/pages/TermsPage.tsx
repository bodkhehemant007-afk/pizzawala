import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';
import { formatFullAddress } from '@/utils/formatters';

export function TermsPage() {
  const { brandName, legal, contact, address, lastPolicyUpdate } = businessConfig;

  return (
    <section className="py-14 sm:py-20">
      <Container className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-crimson">
          Legal
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-neutral-900 sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-neutral-500">Last updated: {lastPolicyUpdate}</p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-neutral-700">
          <section>
            <h2 className="text-base font-semibold text-neutral-900">1. Acceptance of Terms</h2>
            <p className="mt-2">
              By accessing this website or engaging with <strong>{brandName}</strong> (a unit of{' '}
              <strong>{legal.entityName}</strong>) through phone, email, or WhatsApp, you agree to
              these Terms of Service.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-neutral-900">
              2. Menu, Pricing &amp; Availability
            </h2>
            <p className="mt-2">
              Menu items, prices, operating hours, and promotional offers are subject to change
              without prior notice. Third-party ordering and reservation links (such as Swiggy,
              Zomato, and District) are governed by the respective platform&rsquo;s terms.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-neutral-900">
              3. WhatsApp &amp; Electronic Communications
            </h2>
            <p className="mt-2">
              When you initiate a conversation or opt in to receive updates from {brandName} on
              WhatsApp, you consent to receive service-related messages regarding your inquiries,
              orders, or reservations. You may withdraw consent at any time by replying{' '}
              <strong>STOP</strong>.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-neutral-900">4. Intellectual Property</h2>
            <p className="mt-2">
              All brand names, logos, text, and visual content displayed on this website belong to{' '}
              {legal.entityName} or are used with permission and may not be reproduced without prior
              written consent.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-neutral-900">5. Governing Law</h2>
            <p className="mt-2">
              These terms are governed by the laws of India, and any disputes shall be subject to
              the jurisdiction of the competent courts in Chhatrapati Sambhajinagar, Maharashtra.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-neutral-900">6. Contact</h2>
            <p className="mt-2">
              <strong>{brandName}</strong> ({legal.entityName})
              <br />
              {formatFullAddress(address)}
              <br />
              Phone: {contact.phoneDisplay}
              <br />
              Email: {contact.email}
            </p>
          </section>
        </div>
      </Container>
    </section>
  );
}
