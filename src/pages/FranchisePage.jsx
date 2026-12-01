import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FRANCHISE_PAGE_CONTENT, SITE_INFO } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  ClipRevealImage,
  FranchiseLineIcon,
  MagneticButton,
  SplitHeading,
} from '../components/EditorialPrimitives';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  city: '',
  investment: '',
  ownsProperty: 'Yes',
  message: '',
};

const INVESTMENT_OPTIONS = [
  '₹75 Lakhs – ₹1.25 Crore',
  '₹1.25 Crore – ₹2 Crore',
  '₹2 Crore – ₹3.5 Crore',
  '₹3.5 Crore+ (Multi-unit / Area Development)',
];

function validateFranchise(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your full name.';
  if (!/^[+\d][\d\s-]{7,16}$/.test(values.phone.trim())) {
    errors.phone = 'Enter a valid phone number.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (!values.city.trim()) errors.city = 'Please enter your target city.';
  if (!values.investment) errors.investment = 'Select your planned investment range.';
  return errors;
}

export default function FranchisePage() {
  usePageMeta(
    'Franchise Opportunity — Coffeeshop Company® India | Partner With Vienna',
    'Partner with Coffeeshop Company® India. Receive self-roasted highland Arabica coffee, Austrian academy training, technology, architecture, and operational support all under one roof.'
  );

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const {
    intro,
    supportItems,
    advantages,
    theophilGroup,
    partnerProfile,
    processSteps,
  } = FRANCHISE_PAGE_CONTENT;

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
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
    const validationErrors = validateFranchise(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    console.log('[Coffeeshop Company India — Franchise Enquiry]', {
      ...form,
      submittedAt: new Date().toISOString(),
    });
    setSubmitted(true);
  };

  const scrollToEnquiry = () => {
    const el = document.getElementById('franchise-enquiry');
    if (el) {
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { offset: -80 });
      } else {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <main>
      {/* 01 MODERN DARK HERO */}
      <section className="relative flex min-h-[82vh] items-end overflow-hidden bg-espresso pb-16 pt-32 text-white sm:pb-24">
        <img
          src={FRANCHISE_PAGE_CONTENT.heroImage}
          alt={FRANCHISE_PAGE_CONTENT.heroAlt}
          loading="eager"
          className="photo-crisp absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/65 to-espresso/30"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-brass">
            {FRANCHISE_PAGE_CONTENT.heroLabel}
          </span>

          <SplitHeading
            as="h1"
            immediate
            delay={0.08}
            className="modern-display mt-5 max-w-5xl text-[clamp(2.6rem,6vw,5.6rem)] text-white"
            lines={[
              'The Coffeeshop Company®',
              <>
                as a <span className="accent-italic text-brass">Franchise Partner</span>
              </>,
            ]}
          />

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            The only Viennese coffeehouse brand where every partner receives products, services, knowledge, and technologies all under one roof.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton onClick={scrollToEnquiry} variant="white" size="lg">
              <span>Submit Franchise Enquiry</span>
              <span aria-hidden="true">→</span>
            </MagneticButton>
            <MagneticButton href={SITE_INFO.phoneHref} variant="outlineLight" size="lg">
              Call India Desk · {SITE_INFO.phoneDisplay}
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* 02 INTRO — PARTNERSHIP PHILOSOPHY */}
      <section className="bg-crema py-24 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-start gap-10 rounded-3xl border border-espresso/8 bg-white p-7 shadow-soft sm:p-12 lg:grid-cols-12 lg:gap-16 lg:p-14">
            <div className="lg:col-span-5">
              <span className="modern-eyebrow block">{intro.label}</span>
              <SplitHeading
                as="h2"
                className="modern-h2 mt-3 text-[clamp(2rem,3.8vw,3.3rem)] text-espresso"
                lines={[intro.heading]}
              />
            </div>

            <div className="space-y-5 text-base leading-relaxed text-ink/75 sm:text-lg lg:col-span-7">
              {intro.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <div className="rounded-2xl bg-crema p-6">
                <p className="font-serif text-2xl italic leading-snug text-espresso">
                  “The economic success of our franchise partners matters just as much to us as the satisfaction of our guests.”
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 SUPPORT YOU RECEIVE (6-CARD MODERN BENTO GRID) */}
      <section className="bg-sand py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <span className="modern-eyebrow block">02 — Operational Backing</span>
              <SplitHeading
                as="h2"
                className="modern-h2 mt-3 text-[clamp(2.2rem,4.5vw,3.9rem)] text-espresso"
                lines={[
                  <>
                    Support you <span className="accent-italic text-roast">receive.</span>
                  </>,
                ]}
              />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/70 lg:text-right">
              Six structured operational systems guiding every coffeehouse from pre-opening through multi-year growth.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {supportItems.map((item) => (
              <div
                key={item.number}
                className="flex flex-col justify-between rounded-2xl border border-espresso/8 bg-white p-7 shadow-soft transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sand text-espresso">
                      <FranchiseLineIcon name={item.icon} className="h-6 w-6 text-espresso" />
                    </div>
                    <span className="text-xs font-semibold tracking-[0.16em] text-brass">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-6 text-lg font-semibold tracking-tight text-espresso">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/70">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 YOUR ADVANTAGES */}
      <section className="bg-crema py-24 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <span className="modern-eyebrow block">03 — Commercial Foundation</span>
          <SplitHeading
            as="h2"
            className="modern-h2 mt-3 text-[clamp(2.2rem,4.5vw,3.9rem)] text-espresso"
            lines={[
              <>
                Your <span className="accent-italic text-brass">Advantages.</span>
              </>,
            ]}
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {advantages.map((adv) => (
              <div
                key={adv.number}
                className="rounded-2xl border border-espresso/8 bg-white p-7 shadow-soft"
              >
                <span className="inline-flex rounded-full bg-sand px-3 py-1 text-xs font-semibold text-brass">
                  {adv.number}
                </span>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-espresso">
                  {adv.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                  {adv.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 EVERYTHING UNDER ONE ROOF — THEOPHIL GROUP (DARK KPI BENTO) */}
      <section className="bg-espresso py-24 text-white sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-end gap-8 border-b border-white/10 pb-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="modern-eyebrow block">{theophilGroup.label}</span>
              <SplitHeading
                as="h2"
                className="modern-display mt-3 text-[clamp(2.4rem,5vw,4.5rem)] text-white"
                lines={[
                  'Everything under one roof —',
                  <span className="accent-italic text-brass">Theophil Group</span>,
                ]}
              />
            </div>
            <p className="text-sm leading-relaxed text-white/70 sm:text-base lg:col-span-5">
              {theophilGroup.subcopy}
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {theophilGroup.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="flex flex-col rounded-2xl border border-white/10 bg-roast/80 p-7"
              >
                <p className="text-5xl font-semibold leading-none tracking-[-0.04em] text-brass tabular-nums">
                  {pillar.stat}
                </p>
                <span className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
                  {pillar.unit}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 WHO WE'RE LOOKING FOR */}
      <section className="bg-crema py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-6">
            <span className="modern-eyebrow block">{partnerProfile.label}</span>
            <SplitHeading
              as="h2"
              className="modern-h2 mt-3 text-[clamp(2.2rem,4.4vw,3.8rem)] text-espresso"
              lines={[
                <>
                  Who we’re <span className="accent-italic text-brass">looking for.</span>
                </>,
              ]}
            />
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink/70">
              {partnerProfile.subcopy}
            </p>

            <ul className="mt-8 space-y-3">
              {partnerProfile.criteria.map((criterion, idx) => (
                <li
                  key={criterion}
                  className="flex items-center gap-4 rounded-xl border border-espresso/8 bg-white px-5 py-4 shadow-soft"
                >
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-sand text-xs font-semibold text-espresso">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-medium leading-relaxed text-espresso sm:text-base">
                    {criterion}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-white p-3 shadow-elevated">
              <ClipRevealImage
                src="/images/franchise-partner.jpg"
                alt="Coffeeshop Company franchise partner coffeehouse interior"
                className="aspect-[4/3] rounded-xl"
              />
              <p className="px-2 pb-1 pt-3 text-xs font-medium text-ink/60">
                Hands-on hospitality · Performance-oriented ownership
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 07 STICKY-SIDE 4-STEP LAUNCH ROADMAP */}
      <section className="bg-sand py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="modern-eyebrow block">06 — Path to Opening</span>
            <SplitHeading
              as="h2"
              className="modern-h2 mt-3 text-[clamp(2.2rem,4.4vw,3.9rem)] text-espresso"
              lines={[
                'Four clear steps',
                <>
                  to <span className="accent-italic text-roast">launch day.</span>
                </>,
              ]}
            />
            <p className="mt-5 max-w-sm text-base leading-relaxed text-ink/70">
              From your initial conversation with our India team to Austrian academy training and opening-day espresso pulls.
            </p>
            <div className="mt-8 hidden lg:block">
              <MagneticButton onClick={scrollToEnquiry} variant="espresso" size="md">
                Start Step 01 — Enquire →
              </MagneticButton>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-7">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-espresso/8 bg-white p-7 shadow-soft sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-espresso text-sm font-semibold text-brass">
                    {item.step}
                  </span>
                  <span className="rounded-full bg-sand px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-espresso">
                    {item.duration}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-espresso">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink/70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 08 EXECUTIVE FRANCHISE ENQUIRY FORM */}
      <section id="franchise-enquiry" className="bg-crema py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-5">
            <span className="modern-eyebrow block">07 — Partner Application</span>
            <SplitHeading
              as="h2"
              className="modern-h2 mt-3 text-[clamp(2.2rem,4.4vw,3.9rem)] text-espresso"
              lines={[
                <>
                  Begin your <span className="accent-italic text-brass">enquiry.</span>
                </>,
              ]}
            />
            <p className="mt-5 text-base leading-relaxed text-ink/70">
              Share your city, hospitality experience, and investment horizon. Our India franchise development desk responds within two business days.
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-espresso/8 bg-white p-5 shadow-soft">
                <p className="modern-eyebrow">Direct Desk</p>
                <a
                  href={SITE_INFO.phoneHref}
                  className="mt-1.5 block text-xl font-semibold text-espresso hover:text-brass"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
                <a
                  href={SITE_INFO.emailHref}
                  className="mt-1 block text-sm text-ink/70 hover:text-brass"
                >
                  {SITE_INFO.email}
                </a>
              </div>
              <div className="rounded-2xl border border-espresso/8 bg-white p-5 shadow-soft">
                <p className="modern-eyebrow">Office Hours</p>
                <p className="mt-1.5 text-base font-medium text-espresso">{SITE_INFO.hours}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-espresso/10 bg-white p-7 shadow-elevated sm:p-11">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="franchise-success"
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
                    <span className="modern-eyebrow mt-6 block">Enquiry Received</span>
                    <h3 className="modern-h2 mt-2 text-3xl text-espresso sm:text-4xl">
                      Thank you, <span className="accent-italic text-brass">{form.name}.</span>
                    </h3>
                    <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink/70">
                      Your franchise enquiry for <strong>{form.city}</strong> has been logged for our India franchise desk. We will reach out at {form.phone} or {form.email}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setSubmitted(false);
                      }}
                      className="mt-8 inline-flex items-center gap-2 rounded-full border border-espresso/20 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-espresso transition-colors hover:bg-espresso hover:text-white"
                    >
                      Submit another enquiry →
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="franchise-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-6"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fr-name"
                          className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink/75"
                        >
                          Full Name *
                        </label>
                        <input
                          id="fr-name"
                          type="text"
                          value={form.name}
                          onChange={handleChange('name')}
                          placeholder="e.g. Aarav Sharma"
                          className="modern-input"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs font-medium text-berry">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="fr-phone"
                          className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink/75"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="fr-phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange('phone')}
                          placeholder="+91 98765 43210"
                          className="modern-input"
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs font-medium text-berry">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fr-email"
                          className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink/75"
                        >
                          Email Address *
                        </label>
                        <input
                          id="fr-email"
                          type="email"
                          value={form.email}
                          onChange={handleChange('email')}
                          placeholder="name@company.com"
                          className="modern-input"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs font-medium text-berry">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="fr-city"
                          className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink/75"
                        >
                          Preferred City *
                        </label>
                        <input
                          id="fr-city"
                          type="text"
                          value={form.city}
                          onChange={handleChange('city')}
                          placeholder="e.g. Gurugram, Mumbai, Bengaluru"
                          className="modern-input"
                        />
                        {errors.city && (
                          <p className="mt-1.5 text-xs font-medium text-berry">{errors.city}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fr-investment"
                          className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink/75"
                        >
                          Investment Capacity *
                        </label>
                        <select
                          id="fr-investment"
                          value={form.investment}
                          onChange={handleChange('investment')}
                          className="modern-input"
                        >
                          <option value="">Select planned investment</option>
                          {INVESTMENT_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        {errors.investment && (
                          <p className="mt-1.5 text-xs font-medium text-berry">
                            {errors.investment}
                          </p>
                        )}
                      </div>

                      <div>
                        <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink/75">
                          Do you own a property?
                        </span>
                        <div className="grid grid-cols-2 gap-2.5 rounded-xl bg-crema p-1.5">
                          {['Yes', 'No'].map((option) => {
                            const active = form.ownsProperty === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() =>
                                  setForm((prev) => ({ ...prev, ownsProperty: option }))
                                }
                                aria-pressed={active}
                                className={[
                                  'rounded-lg py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-all',
                                  active
                                    ? 'bg-espresso text-white shadow-sm'
                                    : 'text-ink/70 hover:text-espresso',
                                ].join(' ')}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="fr-message"
                        className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-ink/75"
                      >
                        Hospitality Experience &amp; Site Notes (Optional)
                      </label>
                      <textarea
                        id="fr-message"
                        rows={4}
                        value={form.message}
                        onChange={handleChange('message')}
                        placeholder="Tell us about your foodservice background or proposed location..."
                        className="modern-input resize-none"
                      />
                    </div>

                    <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                      <p className="text-xs text-ink/55">
                        All franchise applications are kept strictly confidential.
                      </p>
                      <MagneticButton type="submit" variant="espresso" size="lg">
                        Submit Franchise Enquiry →
                      </MagneticButton>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
