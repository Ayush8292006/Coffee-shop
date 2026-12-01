import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND_STATS_CONFIG, HERO_CONTENT } from '../data/content';
import { MagneticButton, SplitHeading } from '../components/EditorialPrimitives';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return undefined;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 1024px)', () => {
        gsap.to(bgRef.current, {
          yPercent: 10,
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
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          delay: 0.12,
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
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-espresso pt-24 text-white lg:pt-28"
    >
      {/* Full-bleed HD coffeehouse hero backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          ref={bgRef}
          src={HERO_CONTENT.primaryImage.src}
          alt={HERO_CONTENT.primaryImage.alt}
          loading="eager"
          decoding="sync"
          className="photo-crisp h-[112%] w-full -translate-y-[4%] object-cover object-center opacity-55 will-change-transform"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/82 to-espresso/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-espresso/60"
        />
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-10 px-5 pb-12 pt-6 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:pb-16">
        {/* Left Display Column */}
        <div className="lg:col-span-7">
          <div
            data-hero-fade
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brass" aria-hidden="true" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brass">
              {HERO_CONTENT.label}
            </span>
          </div>

          <SplitHeading
            as="h1"
            immediate
            delay={0.08}
            className="modern-display mt-6 text-[clamp(2.85rem,6vw,5.6rem)] text-white"
            lines={[
              'Coffee crafted',
              <>
                with <span className="accent-italic text-brass">creativity</span>
              </>,
              '& precision.',
            ]}
          />

          <p
            data-hero-fade
            className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            {HERO_CONTENT.subtext}
          </p>

          <div
            data-hero-fade
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton to={HERO_CONTENT.primaryCta.to} variant="white" size="lg">
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <span aria-hidden="true">→</span>
            </MagneticButton>

            <MagneticButton
              to={HERO_CONTENT.secondaryCta.to}
              variant="outlineLight"
              size="lg"
            >
              {HERO_CONTENT.secondaryCta.label}
            </MagneticButton>
          </div>
        </div>

        {/* Right Modern Architectural Bento Card */}
        <div data-hero-fade className="lg:col-span-5">
          <div className="ml-auto grid max-w-md gap-4 lg:max-w-none">
            {/* Espresso Extraction Visual Card */}
            <div
              data-cursor="view"
              className="group relative overflow-hidden rounded-2xl border border-white/15 bg-roast shadow-dark"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={HERO_CONTENT.secondaryImage.src}
                  alt={HERO_CONTENT.secondaryImage.alt}
                  loading="eager"
                  className="photo-crisp h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between px-5 py-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brass">
                    In-House Roastery · Austria
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white">
                    100% Highland Arabica Extraction
                  </p>
                </div>
                <span className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-medium text-white/80">
                  Neusiedl am See
                </span>
              </div>
            </div>

            {/* 2 Mini KPI Tiles */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/12 bg-roast/90 p-5">
                <p className="text-3xl font-semibold tracking-tight text-white tabular-nums">
                  {BRAND_STATS_CONFIG.SHOPS_COUNT}
                </p>
                <p className="mt-1 text-xs font-medium text-white/60">
                  Shops across {BRAND_STATS_CONFIG.COUNTRIES_COUNT} countries
                </p>
              </div>
              <div className="rounded-2xl border border-white/12 bg-roast/90 p-5">
                <p className="text-3xl font-semibold tracking-tight text-brass tabular-nums">
                  2011
                </p>
                <p className="mt-1 text-xs font-medium text-white/60">
                  UNESCO Vienna Heritage
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sleek Ticker Bar */}
      <div className="relative z-10 border-t border-white/10 bg-roast/90 py-4">
        <div className="overflow-hidden">
          <div className="marquee-track">
            {marqueeLoop.map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="flex items-center whitespace-nowrap text-xs font-medium uppercase tracking-[0.2em] text-white/80"
              >
                <span className="px-7">{item}</span>
                <span className="h-1 w-1 rounded-full bg-brass" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
