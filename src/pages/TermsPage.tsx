import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';
import { formatFullAddress } from '@/utils/formatters';

export function TermsPage() {
  const { brandName, flagshipBrandName, legal, contact, address, lastPolicyUpdate } =
    businessConfig;

  return (
    <section className="bg-obsidian py-16 text-ivory sm:py-24">
      <Container className="max-w-3xl">
        <div className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-gold">
          <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
          <span>Legal</span>
        </div>
        <h1 className="font-display text-4xl font-semibold text-ivory sm:text-5xl">
          Terms of Service
        </h1>
        <p className="mt-2 text-xs uppercase tracking-[0.18em] text-stone-muted">
          Last updated: {lastPolicyUpdate}
        </p>

        <div className="mt-10 space-y-8 border-t border-gold/15 pt-8 text-sm font-light leading-relaxed text-ivory/80">
          <section>
            <h2 className="font-display text-2xl font-semibold text-ivory">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2">
              By accessing this website or engaging with{' '}
              <strong className="font-medium text-ivory">
                {brandName} &amp; {flagshipBrandName}
              </strong>{' '}
              (a unit of <strong className="font-medium text-ivory">{legal.entityName}</strong>)
              through phone, email, or WhatsApp, you agree to these Terms of Service.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-ivory">
              2. Menu, Pricing &amp; Availability
            </h2>
            <p className="mt-2">
              Menu items, prices, operating hours, and promotional offers are subject to change
              without prior notice. Third-party ordering and reservation links (such as Swiggy,
              Zomato, and District) are governed by the respective platform&rsquo;s terms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-ivory">
              3. WhatsApp &amp; Electronic Communications
            </h2>
            <p className="mt-2">
              When you initiate a conversation or opt in to receive updates from {brandName} on
              WhatsApp, you consent to receive service-related messages regarding your inquiries,
              orders, or reservations. You may withdraw consent at any time by replying{' '}
              <strong className="font-medium text-gold">STOP</strong>.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-ivory">
              4. Intellectual Property
            </h2>
            <p className="mt-2">
              All brand names, logos, text, and visual content displayed on this website belong to{' '}
              {legal.entityName} or are used with permission and may not be reproduced without prior
              written consent.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-ivory">5. Governing Law</h2>
            <p className="mt-2">
              These terms are governed by the laws of India, and any disputes shall be subject to
              the jurisdiction of the competent courts in Chhatrapati Sambhajinagar, Maharashtra.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-ivory">6. Contact</h2>
            <p className="mt-2 text-stone-muted">
              <strong className="font-medium text-ivory">{brandName}</strong> ({legal.entityName})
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
