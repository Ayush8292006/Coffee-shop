import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SITE_INFO } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { MagneticButton, SplitHeading } from '../components/EditorialPrimitives';

const INITIAL_CONTACT = {
  name: '',
  email: '',
  phone: '',
  subject: 'General Enquiry',
  message: '',
};

export default function ContactPage() {
  usePageMeta(
    'Contact — Coffeeshop Company® India | Faridabad Office',
    'Get in touch with Coffeeshop Company India at Pinnacle Tower, Faridabad. Phone: +91 70114 06140, Email: feedback@franchiseindia.in.'
  );

  const [form, setForm] = useState(INITIAL_CONTACT);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please share your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!form.message.trim()) nextErrors.message = 'Please write a short message.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    console.log('[Coffeeshop Company India — Contact Message]', {
      ...form,
      submittedAt: new Date().toISOString(),
    });
    setSubmitted(true);
  };

  return (
    <main className="bg-crema pb-24 pt-32 sm:pb-32 sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="border-b border-brass/30 pb-12">
          <span className="editorial-label block">India Office · Faridabad</span>
          <SplitHeading
            as="h1"
            immediate
            delay={0.1}
            className="editorial-display mt-4 text-[clamp(3.2rem,8.8vw,8.2rem)] text-espresso"
            lines={[
              <>
                Let’s talk <em className="editorial-italic text-roast">coffee.</em>
              </>,
            ]}
          />
        </div>

        {/* Contact Details + Form */}
        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Office Details */}
          <div className="space-y-10 lg:col-span-5">
            <div>
              <p className="editorial-label">Address</p>
              <address className="mt-3 not-italic text-base leading-relaxed text-espresso">
                {SITE_INFO.address}
              </address>
            </div>

            <div className="brass-rule" />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <p className="editorial-label">Telephone</p>
                <a
                  href={SITE_INFO.phoneHref}
                  className="mt-2 inline-block font-serif text-2xl text-espresso transition-colors hover:text-berry"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
              </div>

              <div>
                <p className="editorial-label">Email</p>
                <a
                  href={SITE_INFO.emailHref}
                  className="editorial-link mt-2 text-base text-espresso hover:text-berry"
                >
                  {SITE_INFO.email}
                </a>
              </div>

              <div>
                <p className="editorial-label">Office Hours</p>
                <p className="mt-2 font-serif text-xl text-espresso">
                  {SITE_INFO.hours}
                </p>
              </div>
            </div>

            <div className="brass-rule" />

            <p className="text-xs leading-relaxed text-ink/65">
              {SITE_INFO.legalLine}
            </p>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[6px] border border-brass/35 bg-milk p-7 sm:p-11">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="py-12 text-center"
                  >
                    <span className="editorial-label">Message Sent</span>
                    <h2 className="mt-3 font-serif text-3xl font-light text-espresso sm:text-4xl">
                      We’ll be in touch, <em className="editorial-italic">{form.name}.</em>
                    </h2>
                    <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink/75">
                      Your message has been logged for our Faridabad office team. Thank you for writing to Coffeeshop Company® India.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_CONTACT);
                        setSubmitted(false);
                      }}
                      className="editorial-link mt-8 text-xs uppercase tracking-[0.18em] text-espresso hover:text-berry"
                    >
                      Send another message →
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-7"
                  >
                    <div className="grid gap-7 sm:grid-cols-2">
                      <div className="relative">
                        <input
                          id="ct-name"
                          type="text"
                          value={form.name}
                          onChange={handleChange('name')}
                          placeholder=" "
                          className="peer w-full border-b border-espresso/30 bg-transparent pb-2.5 pt-5 text-sm text-espresso outline-none transition-colors focus:border-brass"
                        />
                        <label
                          htmlFor="ct-name"
                          className="pointer-events-none absolute left-0 top-1 text-[11px] uppercase tracking-[0.18em] text-brass transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-ink/55 peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-brass"
                        >
                          Your Name *
                        </label>
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-berry">{errors.name}</p>
                        )}
                      </div>

                      <div className="relative">
                        <input
                          id="ct-email"
                          type="email"
                          value={form.email}
                          onChange={handleChange('email')}
                          placeholder=" "
                          className="peer w-full border-b border-espresso/30 bg-transparent pb-2.5 pt-5 text-sm text-espresso outline-none transition-colors focus:border-brass"
                        />
                        <label
                          htmlFor="ct-email"
                          className="pointer-events-none absolute left-0 top-1 text-[11px] uppercase tracking-[0.18em] text-brass transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-ink/55 peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-brass"
                        >
                          Email Address *
                        </label>
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-berry">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-7 sm:grid-cols-2">
                      <div className="relative">
                        <input
                          id="ct-phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange('phone')}
                          placeholder=" "
                          className="peer w-full border-b border-espresso/30 bg-transparent pb-2.5 pt-5 text-sm text-espresso outline-none transition-colors focus:border-brass"
                        />
                        <label
                          htmlFor="ct-phone"
                          className="pointer-events-none absolute left-0 top-1 text-[11px] uppercase tracking-[0.18em] text-brass transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-ink/55 peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-brass"
                        >
                          Phone (Optional)
                        </label>
                      </div>

                      <div>
                        <label
                          htmlFor="ct-subject"
                          className="block text-[11px] uppercase tracking-[0.18em] text-brass"
                        >
                          Topic
                        </label>
                        <select
                          id="ct-subject"
                          value={form.subject}
                          onChange={handleChange('subject')}
                          className="mt-2 w-full border-b border-espresso/30 bg-transparent pb-2.5 pt-1 text-sm text-espresso outline-none transition-colors focus:border-brass"
                        >
                          <option value="General Enquiry">General Enquiry</option>
                          <option value="Franchise Discussion">Franchise Discussion</option>
                          <option value="Guest Feedback">Guest Feedback</option>
                          <option value="Press & Partnerships">Press &amp; Partnerships</option>
                        </select>
                      </div>
                    </div>

                    <div className="relative">
                      <textarea
                        id="ct-message"
                        rows={5}
                        value={form.message}
                        onChange={handleChange('message')}
                        placeholder=" "
                        className="peer w-full resize-none border-b border-espresso/30 bg-transparent pb-2.5 pt-6 text-sm text-espresso outline-none transition-colors focus:border-brass"
                      />
                      <label
                        htmlFor="ct-message"
                        className="pointer-events-none absolute left-0 top-1 text-[11px] uppercase tracking-[0.18em] text-brass transition-all peer-placeholder-shown:top-6 peer-placeholder-shown:text-xs peer-placeholder-shown:text-ink/55 peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-brass"
                      >
                        Your Message *
                      </label>
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-berry">{errors.message}</p>
                      )}
                    </div>

                    <div className="pt-2">
                      <MagneticButton type="submit" variant="espresso" size="lg">
                        Send Message
                      </MagneticButton>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Map Embed */}
        <div className="mt-16 overflow-hidden rounded-[6px] border border-brass/30 bg-milk">
          <iframe
            title="Pinnacle Business Tower, Faridabad — Coffeeshop Company India"
            src={SITE_INFO.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="map-warm h-[360px] w-full border-0 sm:h-[440px]"
          />
        </div>
      </div>
    </main>
  );
}
