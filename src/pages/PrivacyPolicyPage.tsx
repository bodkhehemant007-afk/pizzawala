import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';
import { formatFullAddress } from '@/utils/formatters';

export function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p className="mt-2 text-xs uppercase tracking-[0.18em] text-stone-muted">
          Last updated: {lastPolicyUpdate}
        </p>

        <div className="mt-10 space-y-8 border-t border-gold/15 pt-8 text-sm font-light leading-relaxed text-ivory/80">
          <section>
            <h2 className="font-display text-2xl font-semibold text-ivory">1. Who We Are</h2>
            <p className="mt-2">
              This Privacy Policy explains how{' '}
              <strong className="font-medium text-ivory">
                {brandName} &amp; {flagshipBrandName}
              </strong>{' '}
              (a unit of <strong className="font-medium text-ivory">{legal.entityName}</strong>)
              collects, uses, and protects your information when you visit our website or
              communicate with us via phone, email, or the WhatsApp Business Platform.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-ivory">
              2. Information We Collect
            </h2>
            <p className="mt-2">We may collect the following information when you contact us:</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-stone-muted">
              <li>Your name, phone number (including WhatsApp number), and email address.</li>
              <li>Order, reservation, or inquiry details that you voluntarily share with us.</li>
              <li>Message interaction metadata required to deliver customer support updates.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-ivory">
              3. How We Use Your Information &amp; WhatsApp Communications
            </h2>
            <p className="mt-2">We use your contact details solely to:</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-stone-muted">
              <li>Respond to customer inquiries, table reservations, and order requests.</li>
              <li>
                Send transactional updates (order confirmations, table status, feedback requests)
                via WhatsApp only after you have opted in or initiated a conversation with us.
              </li>
              <li>Improve our food quality, service experience, and customer support.</li>
            </ul>
            <p className="mt-2">
              We do not sell, rent, or trade your personal information to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-ivory">
              4. Opt-Out &amp; Data Deletion
            </h2>
            <p className="mt-2">
              You may opt out of WhatsApp messages from us at any time by replying{' '}
              <strong className="font-medium text-gold">STOP</strong> in the WhatsApp chat. To
              request deletion or correction of your personal data, please email us at{' '}
              <a href={`mailto:${contact.email}`} className="text-gold hover:underline">
                {contact.email}
              </a>{' '}
              or call{' '}
              <a href={contact.phoneHref} className="text-gold hover:underline">
                {contact.phoneDisplay}
              </a>
              . We will process verified requests within a reasonable timeframe.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-ivory">5. Data Security</h2>
            <p className="mt-2">
              We apply reasonable administrative and technical safeguards to protect your personal
              information from unauthorized access, misuse, or disclosure. Messages sent via
              WhatsApp are also governed by WhatsApp&rsquo;s privacy and encryption terms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-ivory">
              6. Contact for Privacy Queries
            </h2>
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
