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

  const inputClass =
    'mt-2 w-full rounded-none border border-gold/25 bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-stone-muted/60 outline-none transition-colors focus:border-gold';

  return (
    <section className="bg-obsidian py-16 text-ivory sm:py-24">
      <Container>
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-gold">
            <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
            <span>Contact Us</span>
          </div>
          <h1 className="font-display text-4xl font-semibold text-ivory sm:text-5xl">
            Get in <em className="italic text-gold">Touch</em>
          </h1>
          <p className="mt-4 text-base font-light text-stone-muted">
            Have a question about our menu, table reservations, group orders, or feedback? Reach out
            to {brandName} directly using the details below.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          {/* Contact Details */}
          <div className="lg:col-span-2">
            <div className="rounded-none border border-gold/18 bg-obsidian-card p-7">
              <div className="space-y-6 text-sm font-light">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold" />
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                      Address
                    </p>
                    <p className="mt-1.5 leading-relaxed text-ivory/85">
                      {formatFullAddress(address)}
                    </p>
                    <a
                      href={address.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-gold hover:text-ivory"
                    >
                      Get Directions &rarr;
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold" />
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                      Phone
                    </p>
                    <a
                      href={contact.phoneHref}
                      className="mt-1.5 block text-ivory/85 transition-colors hover:text-gold"
                    >
                      {contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold" />
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                      Email
                    </p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="mt-1.5 block break-all text-ivory/85 transition-colors hover:text-gold"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold" />
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
                      Hours
                    </p>
                    <p className="mt-1.5 text-ivory/85">{hours.summary}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="rounded-none border border-gold/18 bg-obsidian-card p-7 sm:p-9 lg:col-span-3">
            <h2 className="font-display text-3xl font-semibold text-ivory">Send an Inquiry</h2>
            <p className="mt-1.5 text-sm font-light text-stone-muted">
              Submitting opens your message directly in WhatsApp for a quick response.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[10px] font-medium uppercase tracking-[0.22em] text-gold"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[10px] font-medium uppercase tracking-[0.22em] text-gold"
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
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[10px] font-medium uppercase tracking-[0.22em] text-gold"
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
                  className={inputClass}
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2.5 rounded-none bg-gold px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian transition-colors hover:bg-gold-soft"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send via WhatsApp
              </button>

              {submitted && (
                <p className="text-sm text-emerald-400">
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
