import { useState, type FormEvent } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';
import { buildWhatsAppUrl, formatFullAddress } from '@/utils/formatters';

export function ContactPage() {
  const { brandName, contact, address, hours } = businessConfig;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const composedMessage = `Hello ${brandName},\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;
    const whatsappUrl = buildWhatsAppUrl(contact.whatsappNumber, composedMessage);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-crimson">
            Contact Us
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-neutral-900 sm:text-4xl">
            Get in Touch
          </h1>
          <p className="mt-3 text-base text-neutral-600">
            Have a question about our menu, table reservations, group orders, or feedback? Reach out
            to {brandName} directly using the details below.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-5">
          {/* Contact Details */}
          <div className="space-y-5 lg:col-span-2">
            <div className="rounded-2xl border border-neutral-200 bg-brand-cream/40 p-6">
              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-crimson" />
                  <div>
                    <p className="font-semibold text-neutral-900">Address</p>
                    <p className="mt-1 text-neutral-600">{formatFullAddress(address)}</p>
                    <a
                      href={address.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-block font-semibold text-brand-crimson hover:underline"
                    >
                      Get Directions &rarr;
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-crimson" />
                  <div>
                    <p className="font-semibold text-neutral-900">Phone</p>
                    <a
                      href={contact.phoneHref}
                      className="mt-1 block text-neutral-600 hover:text-brand-crimson"
                    >
                      {contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-crimson" />
                  <div>
                    <p className="font-semibold text-neutral-900">Email</p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-1 block break-all text-neutral-600 hover:text-brand-crimson"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-crimson" />
                  <div>
                    <p className="font-semibold text-neutral-900">Hours</p>
                    <p className="mt-1 text-neutral-600">{hours.summary}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 lg:col-span-3">
            <h2 className="text-lg font-semibold text-neutral-900">Send an Inquiry</h2>
            <p className="mt-1 text-sm text-neutral-500">
              Submitting opens your message directly in WhatsApp for a quick response.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-neutral-700">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-1.5 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition-colors focus:border-brand-crimson focus:ring-2 focus:ring-brand-crimson/15"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-sm font-medium text-neutral-700"
                  >
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="mt-1.5 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition-colors focus:border-brand-crimson focus:ring-2 focus:ring-brand-crimson/15"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-neutral-700"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help you?"
                  className="mt-1.5 w-full rounded-xl border border-neutral-300 px-3.5 py-2.5 text-sm text-neutral-900 outline-none transition-colors focus:border-brand-crimson focus:ring-2 focus:ring-brand-crimson/15"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-crimson px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-crimson-dark"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send via WhatsApp
              </button>

              {submitted && (
                <p className="text-sm text-emerald-700">
                  WhatsApp opened in a new tab with your message ready to send.
                </p>
              )}
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
