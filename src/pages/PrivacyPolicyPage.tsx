import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';
import { formatFullAddress } from '@/utils/formatters';

export function PrivacyPolicyPage() {
  const { brandName, legal, contact, address, lastPolicyUpdate } = businessConfig;

  return (
    <section className="py-14 sm:py-20">
      <Container className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-crimson">
          Legal
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-neutral-900 sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-neutral-500">Last updated: {lastPolicyUpdate}</p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-neutral-700">
          <section>
            <h2 className="text-base font-semibold text-neutral-900">1. Who We Are</h2>
            <p className="mt-2">
              This Privacy Policy explains how <strong>{brandName}</strong> (a unit of{' '}
              <strong>{legal.entityName}</strong>) collects, uses, and protects your information
              when you visit our website or communicate with us via phone, email, or the WhatsApp
              Business Platform.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-neutral-900">2. Information We Collect</h2>
            <p className="mt-2">We may collect the following information when you contact us:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Your name, phone number (including WhatsApp number), and email address.</li>
              <li>Order, reservation, or inquiry details that you voluntarily share with us.</li>
              <li>Message interaction metadata required to deliver customer support updates.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-semibold text-neutral-900">
              3. How We Use Your Information &amp; WhatsApp Communications
            </h2>
            <p className="mt-2">We use your contact details solely to:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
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
            <h2 className="text-base font-semibold text-neutral-900">4. Opt-Out &amp; Data Deletion</h2>
            <p className="mt-2">
              You may opt out of WhatsApp messages from us at any time by replying{' '}
              <strong>STOP</strong> in the WhatsApp chat. To request deletion or correction of your
              personal data, please email us at{' '}
              <a href={`mailto:${contact.email}`} className="text-brand-crimson hover:underline">
                {contact.email}
              </a>{' '}
              or call{' '}
              <a href={contact.phoneHref} className="text-brand-crimson hover:underline">
                {contact.phoneDisplay}
              </a>
              . We will process verified requests within a reasonable timeframe.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-neutral-900">5. Data Security</h2>
            <p className="mt-2">
              We apply reasonable administrative and technical safeguards to protect your personal
              information from unauthorized access, misuse, or disclosure. Messages sent via
              WhatsApp are also governed by WhatsApp&rsquo;s privacy and encryption terms.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-neutral-900">6. Contact for Privacy Queries</h2>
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
