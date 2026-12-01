import { MagneticButton, SplitHeading } from '../components/EditorialPrimitives';

export default function FranchiseBandSection() {
  return (
    <section className="bg-crema px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-3xl bg-espresso px-7 py-20 text-white shadow-dark sm:px-14 sm:py-28 lg:px-20">
        <img
          src="/images/unsplash-vienna-cafe.webp"
          alt="Warm Viennese coffeehouse interior with wood and daylight"
          loading="lazy"
          className="photo-crisp absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/85 to-espresso/50"
        />

        <div className="relative z-10 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-brass">
            07 — Franchise Partnership
          </span>

          <SplitHeading
            as="h2"
            className="modern-display mt-6 text-[clamp(2.4rem,5.4vw,4.8rem)] text-white"
            lines={[
              'Bring Viennese coffee',
              <>
                culture to your <span className="accent-italic text-brass">city.</span>
              </>,
            ]}
          />

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            Products, services, knowledge and technology — all under one roof. Backed by the Theophil Group’s in-house Austrian roastery, machine engineering, and academy training.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <MagneticButton to="/franchise" variant="white" size="lg">
              <span>Become a Franchise Partner</span>
              <span aria-hidden="true">→</span>
            </MagneticButton>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">
              Pan-India Expansion Open
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
