import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_CONTENT } from '../data/content';
import { MagneticButton, SplitHeading } from '../components/EditorialPrimitives';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const archImgRef = useRef(null);
  const insetImgRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return undefined;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 1024px)', () => {
        gsap.to(archImgRef.current, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to(insetImgRef.current, {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      gsap.fromTo(
        '[data-hero-fade]',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.09,
          delay: 0.15,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [prefersReduced]);

  const marqueeLoop = [
    ...HERO_CONTENT.marqueeItems,
    ...HERO_CONTENT.marqueeItems,
    ...HERO_CONTENT.marqueeItems,
    ...HERO_CONTENT.marqueeItems,
  ];

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip bg-crema pt-24 lg:pt-28"
    >
      {/* Main Split Editorial Composition */}
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-12 px-5 pb-12 pt-4 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:pb-16">
        {/* Left Editorial Column */}
        <div className="relative z-10 lg:col-span-7">
          <div className="flex items-center gap-3.5" data-hero-fade>
            <span className="inline-block h-[1px] w-9 bg-brass" aria-hidden="true" />
            <span className="editorial-label">{HERO_CONTENT.label}</span>
          </div>

          <SplitHeading
            as="h1"
            immediate
            delay={0.08}
            className="editorial-display mt-6 text-[clamp(2.85rem,6.1vw,5.75rem)] text-espresso"
            lines={[
              'Coffee crafted',
              <>
                with <em className="editorial-italic text-roast">creativity</em>
              </>,
              '& precision.',
            ]}
          />

          <p
            data-hero-fade
            className="mt-7 max-w-lg text-[15.5px] leading-[1.7] text-ink/80 sm:text-lg"
          >
            {HERO_CONTENT.subtext}
          </p>

          <div
            data-hero-fade
            className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5"
          >
            <MagneticButton to={HERO_CONTENT.primaryCta.to} variant="espresso" size="lg">
              {HERO_CONTENT.primaryCta.label}
            </MagneticButton>

            <Link
              to={HERO_CONTENT.secondaryCta.to}
              className="editorial-link py-1 text-xs font-semibold uppercase tracking-[0.18em] text-espresso transition-colors hover:text-berry"
            >
              <span>{HERO_CONTENT.secondaryCta.label}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Refined editorial heritage bar */}
          <div
            data-hero-fade
            className="mt-12 hidden items-center gap-9 border-t border-brass/35 pt-7 text-xs text-ink/70 sm:flex"
          >
            <div>
              <span className="block font-serif text-xl text-espresso">100%</span>
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-brass">
                Highland Arabica
              </span>
            </div>
            <div className="h-8 w-[1px] bg-brass/30" aria-hidden="true" />
            <div>
              <span className="block font-serif text-xl text-espresso">UNESCO 2011</span>
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-brass">
                Viennese Heritage
              </span>
            </div>
            <div className="h-8 w-[1px] bg-brass/30" aria-hidden="true" />
            <div>
              <span className="block font-serif text-xl text-espresso">Neusiedl am See</span>
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-brass">
                In-House Roastery
              </span>
            </div>
          </div>
        </div>

        {/* Right Arch Visual + Overlapping Inset */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto max-w-[460px] lg:ml-auto lg:mr-0 lg:max-w-none">
            {/* Outer subtle architectural arch outline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2.5 hidden rounded-t-[999px] rounded-b-[6px] border border-brass/25 sm:block"
            />

            {/* Tall Arch Frame */}
            <div
              data-cursor="view"
              className="photo-warm-hover relative aspect-[4/5] w-full overflow-hidden rounded-t-[999px] rounded-b-[4px] border border-brass/35 bg-roast/10 shadow-editorial sm:aspect-[3/4]"
            >
              <img
                ref={archImgRef}
                src={HERO_CONTENT.primaryImage.src}
                alt={HERO_CONTENT.primaryImage.alt}
                loading="eager"
                decoding="sync"
                className="photo-warm h-[112%] w-full -translate-y-[5%] object-cover will-change-transform"
              />
            </div>

            {/* Smaller Overlapping Espresso Inset (bottom-left) */}
            <div
              ref={insetImgRef}
              data-cursor="view"
              className="photo-warm-hover absolute -bottom-6 -left-3 z-20 w-[44%] max-w-[205px] overflow-hidden rounded-[6px] border-2 border-crema bg-espresso shadow-editorial sm:-bottom-8 sm:-left-10"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={HERO_CONTENT.secondaryImage.src}
                  alt={HERO_CONTENT.secondaryImage.alt}
                  loading="eager"
                  className="photo-warm h-full w-full object-cover"
                />
              </div>
              <div className="bg-espresso px-3.5 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-crema">
                Fresh Extraction
              </div>
            </div>

            {/* Editorial Plate Number */}
            <div
              aria-hidden="true"
              className="absolute -right-5 top-10 hidden rotate-90 origin-right text-[10px] font-semibold uppercase tracking-[0.24em] text-brass lg:block"
            >
              Plate 01 · Vienna
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Infinite Marquee Strip */}
      <div className="mt-10 border-y border-brass/30 bg-milk py-4">
        <div className="overflow-hidden">
          <div className="marquee-track">
            {marqueeLoop.map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="flex items-center whitespace-nowrap font-serif text-[15px] tracking-[0.03em] text-espresso/85 sm:text-base"
              >
                <span className="px-6 sm:px-8">{item}</span>
                <span className="text-brass" aria-hidden="true">
                  ·
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
