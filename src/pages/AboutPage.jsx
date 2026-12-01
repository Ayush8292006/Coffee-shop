import { ABOUT_PAGE_CONTENT } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  ClipRevealImage,
  MagneticButton,
  SplitHeading,
} from '../components/EditorialPrimitives';

export default function AboutPage() {
  usePageMeta(
    'About Us — Coffeeshop Company® India | Home in Vienna',
    'Discover the ME-moment philosophy, UNESCO-recognized Viennese coffeehouse heritage, and two decades of self-roasted highland Arabica craft.'
  );

  const { ideaSection, viennaSection, trendSection, timeline } = ABOUT_PAGE_CONTENT;

  return (
    <main>
      {/* Editorial Dark Hero */}
      <section className="relative flex min-h-[76vh] items-end overflow-hidden bg-espresso pb-16 pt-32 text-crema sm:pb-24">
        <img
          src={ABOUT_PAGE_CONTENT.heroImage}
          alt={ABOUT_PAGE_CONTENT.heroAlt}
          loading="eager"
          className="photo-warm absolute inset-0 h-full w-full object-cover object-[center_78%] opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/55 to-espresso/30"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <span className="editorial-label block">{ABOUT_PAGE_CONTENT.heroLabel}</span>
          <SplitHeading
            as="h1"
            immediate
            delay={0.12}
            className="editorial-display mt-4 text-[clamp(3.2rem,9vw,8.5rem)] text-crema"
            lines={[
              <>
                {ABOUT_PAGE_CONTENT.heroTitle}{' '}
                <em className="editorial-italic text-brass">
                  {ABOUT_PAGE_CONTENT.heroItalic}
                </em>
              </>,
            ]}
          />
          <p className="mt-6 max-w-xl text-base leading-relaxed text-crema/80 sm:text-lg">
            Rooted in Vienna’s coffeehouse culture and poured with warmth for guests seeking a quiet daily ME moment.
          </p>
        </div>
      </section>

      {/* Section 01 — Our Idea */}
      <section className="bg-crema py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-6">
            <span className="editorial-label block">{ideaSection.label}</span>
            <SplitHeading
              as="h2"
              className="editorial-h2 mt-4 text-[clamp(2.2rem,4.5vw,4rem)] text-espresso"
              lines={[ideaSection.heading]}
            />
            <div className="brass-rule my-7 w-20" />
            <div className="space-y-5 text-base leading-relaxed text-ink/80 sm:text-lg">
              {ideaSection.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <ClipRevealImage
              src={ideaSection.image}
              alt={ideaSection.alt}
              className="aspect-[4/3] rounded-[6px] border border-brass/25"
            />
            <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-brass">
              Home-roasted beans · Regional ingredients · Experienced baristas
            </p>
          </div>
        </div>
      </section>

      {/* Section 02 — Home in Vienna (Vintage Editorial Layout) */}
      <section
        id="vienna"
        className="border-y border-brass/30 bg-milk py-24 sm:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between border-b border-brass/30 pb-5">
            <span className="editorial-label">{viennaSection.label}</span>
            <span className="font-serif text-xs italic text-ink/60">
              UNESCO Intangible Cultural Heritage · Inscribed 2011
            </span>
          </div>

          {/* Vintage Magazine Pull Quote */}
          <blockquote className="mx-auto my-14 max-w-4xl text-center">
            <p className="font-serif text-[clamp(1.65rem,3.4vw,3.1rem)] font-light italic leading-[1.28] text-espresso">
              “{viennaSection.quote}”
            </p>
          </blockquote>

          <div className="grid items-center gap-12 pt-4 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="border border-brass/35 bg-crema p-3 sm:p-4">
                <ClipRevealImage
                  src={viennaSection.image}
                  alt={viennaSection.alt}
                  className="aspect-[16/10]"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <h2 className="editorial-h2 text-[clamp(2rem,3.6vw,3.2rem)] text-espresso">
                {viennaSection.heading}
              </h2>
              <div className="brass-rule my-6 w-16" />
              <div className="space-y-4 text-base leading-relaxed text-ink/80">
                {viennaSection.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03 — Coffeehouse Classic Meets Lifestyle Trend */}
      <section className="bg-crema py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <span className="editorial-label block">{trendSection.label}</span>
              <SplitHeading
                as="h2"
                className="editorial-h2 mt-4 text-[clamp(2.2rem,4.4vw,4rem)] text-espresso"
                lines={[
                  'Coffeehouse Classic',
                  <>
                    Meets <em className="editorial-italic">Lifestyle Trend</em>
                  </>,
                ]}
              />
              <p className="mt-6 text-base leading-relaxed text-ink/80 sm:text-lg">
                {trendSection.copy}
              </p>

              <div className="mt-10 divide-y divide-brass/30 border-y border-brass/30">
                {trendSection.highlights.map((item, idx) => (
                  <div key={item.title} className="grid grid-cols-12 gap-4 py-5">
                    <span className="col-span-2 font-serif text-lg text-brass">
                      0{idx + 1}
                    </span>
                    <div className="col-span-10">
                      <h3 className="font-serif text-xl text-espresso">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink/75">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 lg:pt-8">
              <ClipRevealImage
                src={trendSection.image}
                alt={trendSection.alt}
                className="aspect-[4/5] rounded-[6px] border border-brass/25"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 04 — Heritage Timeline Strip */}
      <section className="bg-espresso py-20 text-crema sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <span className="editorial-label block">04 — Journey</span>
          <h2 className="editorial-h2 mt-3 text-[clamp(2.1rem,4vw,3.6rem)] text-crema">
            From Vienna to <em className="editorial-italic text-brass">India.</em>
          </h2>

          <div className="mt-12 grid gap-8 border-t border-brass/30 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map((node, idx) => (
              <div
                key={node.title}
                className="relative flex flex-col justify-between border-l border-brass/30 pl-6"
              >
                <div>
                  <span className="editorial-label">
                    0{idx + 1} · {node.step}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-light text-crema sm:text-3xl">
                    {node.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-crema/70">
                    {node.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-6 border-t border-brass/25 pt-10">
            <MagneticButton to="/menu" variant="crema" size="md">
              Explore the Menu
            </MagneticButton>
            <MagneticButton to="/franchise" variant="outlineLight" size="md">
              Partner With Us
            </MagneticButton>
          </div>
        </div>
      </section>
    </main>
  );
}
