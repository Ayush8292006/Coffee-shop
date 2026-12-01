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
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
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
    <main className="bg-crema pb-24 pt-28 sm:pb-32 sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="pb-10">
          <span className="modern-eyebrow block">India Office · Faridabad</span>
          <SplitHeading
            as="h1"
            immediate
            delay={0.08}
            className="modern-display mt-3 text-[clamp(2.8rem,7vw,6.4rem)] text-espresso"
            lines={[
              <>
                Let’s talk <span className="accent-italic text-brass">coffee.</span>
              </>,
            ]}
          />
        </div>

        {/* Contact Info Cards + Modern Form */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-espresso/8 bg-white p-6 shadow-soft">
              <p className="modern-eyebrow">Address</p>
              <address className="mt-2.5 not-italic text-sm leading-relaxed text-espresso sm:text-base">
                {SITE_INFO.address}
              </address>
            </div>

            <div className="rounded-2xl border border-espresso/8 bg-white p-6 shadow-soft">
              <p className="modern-eyebrow">Telephone &amp; Email</p>
              <a
                href={SITE_INFO.phoneHref}
                className="mt-2 block text-2xl font-semibold tracking-tight text-espresso transition-colors hover:text-brass"
              >
                {SITE_INFO.phoneDisplay}
              </a>
              <a
                href={SITE_INFO.emailHref}
                className="mt-1.5 block text-sm font-medium text-ink/75 transition-colors hover:text-brass"
              >
                {SITE_INFO.email}
              </a>
            </div>

            <div className="rounded-2xl border border-espresso/8 bg-white p-6 shadow-soft">
              <p className="modern-eyebrow">Office Hours</p>
              <p className="mt-2 text-lg font-semibold text-espresso">{SITE_INFO.hours}</p>
              <p className="mt-3 border-t border-espresso/10 pt-3 text-xs text-ink/55">
                {SITE_INFO.legalLine}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-espresso/10 bg-white p-7 shadow-elevated sm:p-11">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="py-12 text-center"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-espresso text-brass">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="h-6 w-6"
                      >
                        <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="modern-eyebrow mt-6 block">Message Sent</span>
                    <h2 className="modern-h2 mt-2 text-3xl text-espresso sm:text-4xl">
                      We’ll be in touch, <span className="accent-italic text-brass">{form.name}.</span>
                    </h2>
                    <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink/70">
                      Your message has been logged for our Faridabad office team. Thank you for writing to Coffeeshop Company® India.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_CONTACT);
                        setSubmitted(false);
                      }}
                      className="mt-8 inline-flex items-center gap-2 rounded-full border border-espresso/20 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-espresso transition-colors hover:bg-espresso hover:text-white"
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
                    className="space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="ct-name"
                          className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink/75"
                        >
                          Your Name *
                        </label>
                        <input
                          id="ct-name"
                          type="text"
                          value={form.name}
                          onChange={handleChange('name')}
                          placeholder="Full name"
                          className="modern-input"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs font-medium text-berry">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="ct-email"
                          className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink/75"
                        >
                          Email Address *
                        </label>
                        <input
                          id="ct-email"
                          type="email"
                          value={form.email}
                          onChange={handleChange('email')}
                          placeholder="name@example.com"
                          className="modern-input"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs font-medium text-berry">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="ct-phone"
                          className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink/75"
                        >
                          Phone (Optional)
                        </label>
                        <input
                          id="ct-phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange('phone')}
                          placeholder="+91 98765 43210"
                          className="modern-input"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="ct-subject"
                          className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink/75"
                        >
                          Topic
                        </label>
                        <select
                          id="ct-subject"
                          value={form.subject}
                          onChange={handleChange('subject')}
                          className="modern-input"
                        >
                          <option value="General Enquiry">General Enquiry</option>
                          <option value="Franchise Discussion">Franchise Discussion</option>
                          <option value="Guest Feedback">Guest Feedback</option>
                          <option value="Press & Partnerships">Press &amp; Partnerships</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="ct-message"
                        className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink/75"
                      >
                        Your Message *
                      </label>
                      <textarea
                        id="ct-message"
                        rows={5}
                        value={form.message}
                        onChange={handleChange('message')}
                        placeholder="How can our team help you?"
                        className="modern-input resize-none"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs font-medium text-berry">{errors.message}</p>
                      )}
                    </div>

                    <div className="pt-2">
                      <MagneticButton type="submit" variant="espresso" size="lg">
                        Send Message →
                      </MagneticButton>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Crisp Full-Color Map Container */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-espresso/10 bg-white p-2.5 shadow-soft">
          <iframe
            title="Pinnacle Business Tower, Faridabad — Coffeeshop Company India"
            src={SITE_INFO.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[360px] w-full rounded-2xl border-0 sm:h-[440px]"
          />
        </div>
      </div>
    </main>
  );
}
