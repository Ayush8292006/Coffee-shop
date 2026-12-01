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
      {/* Modern Full-Bleed Dark Hero */}
      <section className="relative flex min-h-[76vh] items-end overflow-hidden bg-espresso pb-16 pt-32 text-white sm:pb-24">
        <img
          src={ABOUT_PAGE_CONTENT.heroImage}
          alt={ABOUT_PAGE_CONTENT.heroAlt}
          loading="eager"
          className="photo-crisp absolute inset-0 h-full w-full object-cover object-[center_78%] opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/60 to-espresso/30"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-brass">
            {ABOUT_PAGE_CONTENT.heroLabel}
          </span>
          <SplitHeading
            as="h1"
            immediate
            delay={0.1}
            className="modern-display mt-5 text-[clamp(3rem,7.8vw,7rem)] text-white"
            lines={[
              <>
                {ABOUT_PAGE_CONTENT.heroTitle}{' '}
                <span className="accent-italic text-brass">
                  {ABOUT_PAGE_CONTENT.heroItalic}
                </span>
              </>,
            ]}
          />
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            Rooted in Vienna’s UNESCO-recognized coffeehouse culture and crafted for modern guests seeking a calm daily ME moment.
          </p>
        </div>
      </section>

      {/* Section 01 — Our Idea */}
      <section className="bg-crema py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-6">
            <span className="modern-eyebrow block">{ideaSection.label}</span>
            <SplitHeading
              as="h2"
              className="modern-h2 mt-3 text-[clamp(2rem,4vw,3.5rem)] text-espresso"
              lines={[ideaSection.heading]}
            />
            <div className="mt-7 space-y-5 text-base leading-relaxed text-ink/75 sm:text-lg">
              {ideaSection.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-white p-3 shadow-elevated">
              <ClipRevealImage
                src={ideaSection.image}
                alt={ideaSection.alt}
                className="aspect-[4/3] rounded-xl"
              />
              <p className="px-2 pb-1 pt-3 text-xs font-medium text-ink/60">
                Home-roasted coffee · Regional ingredients · Experienced baristas
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 02 — Home in Vienna (Modern Architectural UNESCO Feature) */}
      <section id="vienna" className="bg-sand py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="rounded-3xl border border-espresso/8 bg-white p-7 shadow-soft sm:p-12 lg:p-16">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-espresso/10 pb-6">
              <span className="modern-eyebrow">{viennaSection.label}</span>
              <span className="rounded-full bg-sand px-4 py-1.5 text-xs font-semibold text-espresso">
                UNESCO Intangible Cultural Heritage · 2011
              </span>
            </div>

            <blockquote className="my-10 max-w-4xl">
              <p className="font-serif text-[clamp(1.75rem,3.4vw,3.1rem)] italic leading-[1.22] text-espresso">
                “{viennaSection.quote}”
              </p>
            </blockquote>

            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-7">
                <ClipRevealImage
                  src={viennaSection.image}
                  alt={viennaSection.alt}
                  className="aspect-[16/10] rounded-2xl"
                />
              </div>

              <div className="lg:col-span-5">
                <h2 className="modern-h2 text-[clamp(1.85rem,3.2vw,2.8rem)] text-espresso">
                  {viennaSection.heading}
                </h2>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink/75 sm:text-base">
                  {viennaSection.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03 — Coffeehouse Classic Meets Lifestyle Trend */}
      <section className="bg-crema py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1440px] items-start gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-6">
            <span className="modern-eyebrow block">{trendSection.label}</span>
            <SplitHeading
              as="h2"
              className="modern-h2 mt-3 text-[clamp(2rem,4vw,3.5rem)] text-espresso"
              lines={[
                'Coffeehouse Classic',
                <>
                  Meets <span className="accent-italic text-brass">Lifestyle Trend</span>
                </>,
              ]}
            />
            <p className="mt-5 text-base leading-relaxed text-ink/75">
              {trendSection.copy}
            </p>

            <div className="mt-9 space-y-4">
              {trendSection.highlights.map((item, idx) => (
                <div
                  key={item.title}
                  className="flex items-start gap-5 rounded-2xl border border-espresso/8 bg-white p-6 shadow-soft"
                >
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-sand text-xs font-semibold text-espresso">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-espresso">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/70">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 lg:pt-6">
            <div className="rounded-2xl bg-white p-3 shadow-elevated">
              <ClipRevealImage
                src={trendSection.image}
                alt={trendSection.alt}
                className="aspect-[4/5] rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 04 — Modern Timeline Bento Strip */}
      <section className="bg-espresso py-24 text-white sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <span className="modern-eyebrow block">04 — Journey</span>
          <h2 className="modern-h2 mt-3 text-[clamp(2.1rem,4vw,3.5rem)] text-white">
            From Vienna to <span className="accent-italic text-brass">India.</span>
          </h2>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map((node, idx) => (
              <div
                key={node.title}
                className="rounded-2xl border border-white/10 bg-roast/80 p-7"
              >
                <span className="inline-flex rounded-full border border-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
                  0{idx + 1} · {node.step}
                </span>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white">
                  {node.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  {node.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <MagneticButton to="/menu" variant="white" size="md">
              Explore the Menu →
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
