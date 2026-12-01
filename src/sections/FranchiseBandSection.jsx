import { MagneticButton, SplitHeading } from '../components/EditorialPrimitives';

export default function FranchiseBandSection() {
  return (
    <section className="relative overflow-hidden bg-espresso py-28 text-crema sm:py-36">
      {/* Full-bleed warm coffeehouse backdrop */}
      <img
        src="/images/unsplash-vienna-cafe.webp"
        alt="Warm Viennese coffeehouse interior with wood and soft daylight"
        loading="lazy"
        className="photo-warm absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/80 to-espresso/65"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <span className="editorial-label block">07 — Franchise Partnership</span>

          <SplitHeading
            as="h2"
            className="editorial-display mt-5 text-[clamp(2.6rem,6vw,5.4rem)] text-crema"
            lines={[
              'Bring Viennese coffee',
              <>
                culture to your <em className="editorial-italic text-brass">city.</em>
              </>,
            ]}
          />

          <p className="mt-7 max-w-xl text-base leading-relaxed text-crema/80 sm:text-lg">
            Products, services, knowledge and technology — all under one roof. Backed by the Theophil Group’s in-house Austrian roastery, machine engineering, and academy training.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <MagneticButton to="/franchise" variant="crema" size="lg">
              Become a Franchise Partner
            </MagneticButton>
            <span className="text-xs uppercase tracking-[0.18em] text-brass">
              Pan-India Expansion Open
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
