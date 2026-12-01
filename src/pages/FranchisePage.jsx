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
      {/* 01 HERO */}
      <section className="relative flex min-h-[84vh] items-end overflow-hidden bg-espresso pb-16 pt-32 text-crema sm:pb-24">
        <img
          src={FRANCHISE_PAGE_CONTENT.heroImage}
          alt={FRANCHISE_PAGE_CONTENT.heroAlt}
          loading="eager"
          className="photo-warm absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/60 to-espresso/30"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <span className="editorial-label block">{FRANCHISE_PAGE_CONTENT.heroLabel}</span>
          <SplitHeading
            as="h1"
            immediate
            delay={0.12}
            className="editorial-display mt-5 max-w-5xl text-[clamp(2.8rem,6.8vw,6.4rem)] text-crema"
            lines={[
              'The Coffeeshop Company®',
              <>
                as a <em className="editorial-italic text-brass">Franchise Partner</em>
              </>,
            ]}
          />

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <MagneticButton onClick={scrollToEnquiry} variant="crema" size="lg">
              Submit Franchise Enquiry
            </MagneticButton>
            <a
              href={SITE_INFO.phoneHref}
              className="editorial-link text-xs uppercase tracking-[0.18em] text-crema/85 hover:text-brass"
            >
              <span>Speak with India Desk · {SITE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 02 INTRO — FAMILY-OWNED STEWARDSHIP */}
      <section className="bg-crema py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-5">
            <span className="editorial-label block">{intro.label}</span>
            <SplitHeading
              as="h2"
              className="editorial-h2 mt-4 text-[clamp(2.2rem,4.2vw,3.7rem)] text-espresso"
              lines={[intro.heading]}
            />
          </div>

          <div className="space-y-6 text-lg leading-relaxed text-ink/85 lg:col-span-7 lg:pt-6">
            {intro.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <div className="brass-rule pt-0" />
            <p className="font-serif text-xl italic leading-relaxed text-roast">
              “The economic success of our franchise partners matters just as much to us as the satisfaction of our guests.”
            </p>
          </div>
        </div>
      </section>

      {/* 03 SUPPORT YOU RECEIVE (6 NUMBERED EDITORIAL ITEMS + BESPOKE LINE SVGS) */}
      <section className="border-y border-brass/30 bg-milk py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-brass/30 pb-10 lg:flex-row lg:items-end">
            <div>
              <span className="editorial-label block">02 — Operational Backing</span>
              <SplitHeading
                as="h2"
                className="editorial-h2 mt-3 text-[clamp(2.4rem,5vw,4.4rem)] text-espresso"
                lines={[
                  <>
                    Support you <em className="editorial-italic">receive.</em>
                  </>,
                ]}
              />
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/70 lg:text-right">
              Six structured operational systems guiding every coffeehouse from pre-opening through multi-year growth.
            </p>
          </div>

          <div className="mt-4 divide-y divide-brass/25">
            {supportItems.map((item) => (
              <div
                key={item.number}
                className="grid items-start gap-6 py-8 md:grid-cols-12 md:items-center md:py-10"
              >
                <div className="flex items-center gap-5 md:col-span-2">
                  <span className="font-serif text-3xl font-light text-brass">
                    {item.number}
                  </span>
                  <FranchiseLineIcon name={item.icon} className="h-7 w-7 text-espresso" />
                </div>

                <h3 className="font-serif text-2xl font-light text-espresso md:col-span-4">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-ink/80 sm:text-base md:col-span-6">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 YOUR ADVANTAGES */}
      <section className="bg-crema py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <span className="editorial-label block">03 — Commercial Foundation</span>
          <SplitHeading
            as="h2"
            className="editorial-h2 mt-3 text-[clamp(2.4rem,5vw,4.4rem)] text-espresso"
            lines={[
              <>
                Your <em className="editorial-italic">Advantages.</em>
              </>,
            ]}
          />

          <div className="mt-14 grid gap-8 border-t border-brass/35 pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((adv) => (
              <div
                key={adv.number}
                className="flex flex-col justify-between border-l border-brass/35 pl-6"
              >
                <div>
                  <span className="font-serif text-4xl font-light text-brass">
                    {adv.number}
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-light text-espresso">
                    {adv.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/75">
                    {adv.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 EVERYTHING UNDER ONE ROOF — THEOPHIL GROUP (DARK SHOWCASE) */}
      <section className="bg-espresso py-24 text-crema sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-end gap-8 border-b border-brass/25 pb-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="editorial-label block">{theophilGroup.label}</span>
              <SplitHeading
                as="h2"
                className="editorial-display mt-4 text-[clamp(2.6rem,5.6vw,5.1rem)] text-crema"
                lines={[
                  'Everything under one roof —',
                  <em className="editorial-italic text-brass">Theophil Group</em>,
                ]}
              />
            </div>
            <p className="text-sm leading-relaxed text-crema/75 sm:text-base lg:col-span-5">
              {theophilGroup.subcopy}
            </p>
          </div>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {theophilGroup.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="flex flex-col border-t border-brass/35 pt-7"
              >
                <p className="font-serif text-[clamp(3rem,4.5vw,4.4rem)] font-light leading-none text-brass">
                  {pillar.stat}
                </p>
                <span className="editorial-label mt-3 text-crema/70">{pillar.unit}</span>
                <h3 className="mt-5 font-serif text-xl font-light text-crema">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-crema/70">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 WHO WE'RE LOOKING FOR */}
      <section className="bg-milk py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-6">
            <span className="editorial-label block">{partnerProfile.label}</span>
            <SplitHeading
              as="h2"
              className="editorial-h2 mt-3 text-[clamp(2.3rem,4.6vw,4rem)] text-espresso"
              lines={[
                <>
                  Who we’re <em className="editorial-italic">looking for.</em>
                </>,
              ]}
            />
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink/75">
              {partnerProfile.subcopy}
            </p>

            <ul className="mt-9 divide-y divide-brass/25 border-y border-brass/25">
              {partnerProfile.criteria.map((criterion, idx) => (
                <li key={criterion} className="flex items-baseline gap-5 py-4">
                  <span className="font-serif text-lg text-brass">0{idx + 1}</span>
                  <span className="text-base leading-relaxed text-espresso">
                    {criterion}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <ClipRevealImage
              src="/images/franchise-partner.jpg"
              alt="Coffeeshop Company franchise partner coffeehouse interior"
              className="aspect-[4/3] rounded-[6px] border border-brass/25"
            />
            <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-brass">
              Hands-on hospitality · Performance-driven ownership
            </p>
          </div>
        </div>
      </section>

      {/* 07 STICKY-SIDE 4-STEP PROCESS */}
      <section className="border-t border-brass/30 bg-crema py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          {/* Pinned Left Column on Desktop */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="editorial-label block">06 — Path to Opening</span>
            <SplitHeading
              as="h2"
              className="editorial-h2 mt-4 text-[clamp(2.4rem,4.6vw,4.2rem)] text-espresso"
              lines={[
                'Four clear steps',
                <>
                  to <em className="editorial-italic">launch day.</em>
                </>,
              ]}
            />
            <p className="mt-6 max-w-sm text-base leading-relaxed text-ink/75">
              From your initial conversation with our India team to Austrian academy training and opening-day espresso pulls.
            </p>
            <div className="mt-8 hidden lg:block">
              <MagneticButton onClick={scrollToEnquiry} variant="espresso" size="md">
                Start Step 01 — Enquire
              </MagneticButton>
            </div>
          </div>

          {/* Scrolling Right Steps */}
          <div className="space-y-8 lg:col-span-7">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-[6px] border border-brass/30 bg-milk p-7 sm:p-10"
              >
                <div className="flex items-baseline justify-between border-b border-brass/25 pb-4">
                  <span className="font-serif text-4xl font-light text-brass sm:text-5xl">
                    {item.step}
                  </span>
                  <span className="editorial-label">{item.duration}</span>
                </div>
                <h3 className="mt-6 font-serif text-3xl font-light text-espresso">
                  {item.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-ink/80">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 08 FRANCHISE ENQUIRY FORM */}
      <section
        id="franchise-enquiry"
        className="border-t border-brass/30 bg-milk py-24 sm:py-32"
      >
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-5">
            <span className="editorial-label block">07 — Partner Application</span>
            <SplitHeading
              as="h2"
              className="editorial-h2 mt-4 text-[clamp(2.4rem,4.6vw,4.2rem)] text-espresso"
              lines={[
                <>
                  Begin your <em className="editorial-italic">enquiry.</em>
                </>,
              ]}
            />
            <p className="mt-6 text-base leading-relaxed text-ink/75">
              Share a few details about your city, experience, and timeline. Our franchise development desk responds within two business days.
            </p>

            <div className="mt-10 space-y-4 border-t border-brass/30 pt-6 text-sm">
              <div>
                <p className="editorial-label">Direct Desk</p>
                <a
                  href={SITE_INFO.phoneHref}
                  className="mt-1 block font-serif text-xl text-espresso hover:text-berry"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
              </div>
              <div>
                <p className="editorial-label">Email</p>
                <a
                  href={SITE_INFO.emailHref}
                  className="mt-1 block text-ink/85 hover:text-berry"
                >
                  {SITE_INFO.email}
                </a>
              </div>
              <div>
                <p className="editorial-label">Hours</p>
                <p className="mt-1 text-ink/80">{SITE_INFO.hours}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[6px] border border-brass/35 bg-crema p-7 sm:p-11">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="franchise-success"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="py-12 text-center"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-brass text-brass">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="h-6 w-6"
                      >
                        <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <span className="editorial-label mt-6 block">Enquiry Received</span>
                    <h3 className="mt-3 font-serif text-3xl font-light text-espresso sm:text-4xl">
                      Thank you, <em className="editorial-italic">{form.name}.</em>
                    </h3>
                    <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink/75">
                      Your franchise enquiry for <strong>{form.city}</strong> has been logged for our India franchise desk. We will reach out at {form.phone} or {form.email}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setSubmitted(false);
                      }}
                      className="editorial-link mt-8 text-xs uppercase tracking-[0.18em] text-espresso hover:text-berry"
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
                    className="space-y-7"
                  >
                    <div className="grid gap-7 sm:grid-cols-2">
                      {/* Name */}
                      <div className="relative">
                        <input
                          id="fr-name"
                          type="text"
                          value={form.name}
                          onChange={handleChange('name')}
                          placeholder=" "
                          className="peer w-full border-b border-espresso/30 bg-transparent pb-2.5 pt-5 text-sm text-espresso outline-none transition-colors focus:border-brass"
                        />
                        <label
                          htmlFor="fr-name"
                          className="pointer-events-none absolute left-0 top-1 text-[11px] uppercase tracking-[0.18em] text-brass transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-ink/55 peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-brass"
                        >
                          Full Name *
                        </label>
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-berry">{errors.name}</p>
                        )}
                      </div>

                      {/* Phone */}
                      <div className="relative">
                        <input
                          id="fr-phone"
                          type="tel"
                          value={form.phone}
                          onChange={handleChange('phone')}
                          placeholder=" "
                          className="peer w-full border-b border-espresso/30 bg-transparent pb-2.5 pt-5 text-sm text-espresso outline-none transition-colors focus:border-brass"
                        />
                        <label
                          htmlFor="fr-phone"
                          className="pointer-events-none absolute left-0 top-1 text-[11px] uppercase tracking-[0.18em] text-brass transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-ink/55 peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-brass"
                        >
                          Phone Number *
                        </label>
                        {errors.phone && (
                          <p className="mt-1.5 text-xs text-berry">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-7 sm:grid-cols-2">
                      {/* Email */}
                      <div className="relative">
                        <input
                          id="fr-email"
                          type="email"
                          value={form.email}
                          onChange={handleChange('email')}
                          placeholder=" "
                          className="peer w-full border-b border-espresso/30 bg-transparent pb-2.5 pt-5 text-sm text-espresso outline-none transition-colors focus:border-brass"
                        />
                        <label
                          htmlFor="fr-email"
                          className="pointer-events-none absolute left-0 top-1 text-[11px] uppercase tracking-[0.18em] text-brass transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-ink/55 peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-brass"
                        >
                          Email Address *
                        </label>
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-berry">{errors.email}</p>
                        )}
                      </div>

                      {/* City */}
                      <div className="relative">
                        <input
                          id="fr-city"
                          type="text"
                          value={form.city}
                          onChange={handleChange('city')}
                          placeholder=" "
                          className="peer w-full border-b border-espresso/30 bg-transparent pb-2.5 pt-5 text-sm text-espresso outline-none transition-colors focus:border-brass"
                        />
                        <label
                          htmlFor="fr-city"
                          className="pointer-events-none absolute left-0 top-1 text-[11px] uppercase tracking-[0.18em] text-brass transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-xs peer-placeholder-shown:text-ink/55 peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-brass"
                        >
                          Preferred City *
                        </label>
                        {errors.city && (
                          <p className="mt-1.5 text-xs text-berry">{errors.city}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-7 sm:grid-cols-2">
                      {/* Investment Capacity Select */}
                      <div>
                        <label
                          htmlFor="fr-investment"
                          className="block text-[11px] uppercase tracking-[0.18em] text-brass"
                        >
                          Investment Capacity *
                        </label>
                        <select
                          id="fr-investment"
                          value={form.investment}
                          onChange={handleChange('investment')}
                          className="mt-2 w-full border-b border-espresso/30 bg-transparent pb-2.5 pt-1 text-sm text-espresso outline-none transition-colors focus:border-brass"
                        >
                          <option value="">Select capacity</option>
                          {INVESTMENT_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                        {errors.investment && (
                          <p className="mt-1.5 text-xs text-berry">{errors.investment}</p>
                        )}
                      </div>

                      {/* Own a property? Yes/No */}
                      <div>
                        <span className="block text-[11px] uppercase tracking-[0.18em] text-brass">
                          Do you own a property?
                        </span>
                        <div className="mt-2.5 flex gap-3">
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
                                  'flex-1 rounded-[4px] border py-2 text-xs uppercase tracking-[0.16em] transition-colors',
                                  active
                                    ? 'border-espresso bg-espresso text-crema'
                                    : 'border-espresso/30 bg-transparent text-espresso hover:border-espresso',
                                ].join(' ')}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="relative">
                      <textarea
                        id="fr-message"
                        rows={4}
                        value={form.message}
                        onChange={handleChange('message')}
                        placeholder=" "
                        className="peer w-full resize-none border-b border-espresso/30 bg-transparent pb-2.5 pt-6 text-sm text-espresso outline-none transition-colors focus:border-brass"
                      />
                      <label
                        htmlFor="fr-message"
                        className="pointer-events-none absolute left-0 top-1 text-[11px] uppercase tracking-[0.18em] text-brass transition-all peer-placeholder-shown:top-6 peer-placeholder-shown:text-xs peer-placeholder-shown:text-ink/55 peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-brass"
                      >
                        Hospitality Experience &amp; Site Notes (Optional)
                      </label>
                    </div>

                    <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                      <p className="text-xs text-ink/60">
                        All franchise enquiries are kept strictly confidential.
                      </p>
                      <MagneticButton type="submit" variant="espresso" size="lg">
                        Submit Franchise Enquiry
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
