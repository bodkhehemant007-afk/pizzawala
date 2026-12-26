import { useState, type FormEvent } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { businessConfig } from '@/config/business';
import { buildWhatsAppUrl, formatFullAddress } from '@/utils/formatters';

const requestTypes = ['Takeaway Order', 'Delivery Order', 'Pizza Catering', 'General Inquiry'];

export function ContactPage() {
  const { brandName, contact, address, hours } = businessConfig;
  const [requestType, setRequestType] = useState(requestTypes[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [items, setItems] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isOrder = requestType === 'Takeaway Order' || requestType === 'Delivery Order';
  const needsAddress = requestType === 'Delivery Order' || requestType === 'Pizza Catering';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const lines = [`Hello ${brandName},`, `Request: ${requestType}`, `Name: ${name}`, `Phone: ${phone}`];
    if (isOrder || requestType === 'Pizza Catering') {
      lines.push(`Items: ${items}`);
      if (deliveryAddress.trim()) {
        lines.push(`Address: ${deliveryAddress.trim()}`);
      }
    } else {
      lines.push(`Message: ${message}`);
    }
    const whatsappUrl = buildWhatsAppUrl(contact.whatsappNumber, lines.join('\n'));
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const inputClass =
    'mt-2 w-full rounded-xl border border-white/15 bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-stone-muted/60 outline-none transition-colors focus:border-ember';

  return (
    <section className="bg-obsidian py-16 text-ivory sm:py-24">
      <Container>
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/12 bg-obsidian-card px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-gold">
            <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
            <span>Order &amp; Contact</span>
          </div>
          <h1 className="font-display text-4xl font-bold text-ivory sm:text-5xl">
            Order or Get in <em className="italic text-ember">Touch</em>
          </h1>
          <p className="mt-4 text-base font-normal text-stone-muted">
            Place a direct order, ask about pizza catering, or share a question with {brandName}.
            We&rsquo;ll confirm right away on WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          {/* Contact Details */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-white/10 bg-obsidian-card p-7">
              <div className="space-y-6 text-sm font-normal">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold" />
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
                      Address
                    </p>
                    <p className="mt-1.5 leading-relaxed text-ivory/85">
                      {formatFullAddress(address)}
                    </p>
                    <a
                      href={address.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-xs font-semibold text-gold hover:text-ember"
                    >
                      Get Directions &rarr;
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-gold" />
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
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
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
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
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
                      Hours
                    </p>
                    <p className="mt-1.5 text-ivory/85">{hours.summary}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Order & Inquiry Form */}
          <div
            id="order-form"
            className="scroll-mt-24 rounded-2xl border border-white/10 bg-obsidian-card p-7 sm:p-9 lg:col-span-3"
          >
            <h2 className="font-display text-3xl font-bold text-ivory">
              {isOrder ? 'Place Your Order' : 'Send an Inquiry'}
            </h2>
            <p className="mt-1.5 text-sm font-normal text-stone-muted">
              Submitting opens your {isOrder ? 'order' : 'message'} directly in WhatsApp for quick
              confirmation.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              {/* Request type pills */}
              <div>
                <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
                  What would you like to do?
                </span>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {requestTypes.map((type) => {
                    const selected = requestType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setRequestType(type)}
                        className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                          selected
                            ? 'border-ember bg-ember text-white'
                            : 'border-white/15 bg-obsidian text-stone-muted hover:border-gold/50 hover:text-ivory'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[10px] font-medium uppercase tracking-[0.2em] text-gold"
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
                    className="block text-[10px] font-medium uppercase tracking-[0.2em] text-gold"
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

              {isOrder || requestType === 'Pizza Catering' ? (
                <>
                  <div>
                    <label
                      htmlFor="contact-items"
                      className="block text-[10px] font-medium uppercase tracking-[0.2em] text-gold"
                    >
                      Order Items
                    </label>
                    <textarea
                      id="contact-items"
                      rows={3}
                      required
                      value={items}
                      onChange={(e) => setItems(e.target.value)}
                      placeholder="List your pizzas, puffs, drinks, and quantities..."
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-address"
                      className="block text-[10px] font-medium uppercase tracking-[0.2em] text-gold"
                    >
                      {needsAddress ? 'Address' : 'Address (Optional for Takeaway)'}
                    </label>
                    <textarea
                      id="contact-address"
                      rows={2}
                      required={needsAddress}
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder={
                        needsAddress
                          ? 'House/Flat no., street, landmark, area...'
                          : 'Add address if you prefer delivery, or leave blank for takeaway'
                      }
                      className={inputClass}
                    />
                  </div>
                </>
              ) : (
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[10px] font-medium uppercase tracking-[0.2em] text-gold"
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
              )}

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-ember px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_10px_28px_rgba(229,101,46,0.28)] transition-colors hover:bg-ember-dark"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {isOrder ? 'Send Order on WhatsApp' : 'Send via WhatsApp'}
              </button>

              {submitted && (
                <p className="text-sm text-emerald-400">
                  WhatsApp opened in a new tab with your {isOrder ? 'order' : 'message'} ready to
                  send.
                </p>
              )}
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
