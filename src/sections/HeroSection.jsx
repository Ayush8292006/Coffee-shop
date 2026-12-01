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
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to(insetImgRef.current, {
          yPercent: -14,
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
          duration: 0.9,
          stagger: 0.1,
          delay: 0.35,
          ease: 'power3.out',
        }
      );
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [prefersReduced]);

  const marqueeLoop = [...HERO_CONTENT.marqueeItems, ...HERO_CONTENT.marqueeItems];

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip bg-crema pt-24 lg:pt-28"
    >
      {/* Main Split Editorial Composition */}
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-12 px-5 pb-12 pt-4 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:pb-16">
        {/* Left Editorial Column */}
        <div className="relative z-10 lg:col-span-7 xl:col-span-7">
          <div className="flex items-center gap-3" data-hero-fade>
            <span className="inline-block h-[1px] w-8 bg-brass" aria-hidden="true" />
            <span className="editorial-label">{HERO_CONTENT.label}</span>
          </div>

          <SplitHeading
            as="h1"
            immediate
            delay={0.14}
            className="editorial-display mt-6 text-[clamp(3rem,7.2vw,6.8rem)] text-espresso"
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
            className="mt-7 max-w-lg text-base leading-relaxed text-ink/80 sm:text-lg"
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
              className="editorial-link py-1 text-xs font-medium uppercase tracking-[0.18em] text-espresso transition-colors hover:text-berry"
            >
              <span>{HERO_CONTENT.secondaryCta.label}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Subtle editorial metadata strip */}
          <div
            data-hero-fade
            className="mt-12 hidden items-center gap-8 border-t border-brass/30 pt-6 text-xs text-ink/65 sm:flex"
          >
            <div>
              <span className="block font-serif text-lg text-espresso">100%</span>
              <span className="uppercase tracking-[0.16em] text-[10px] text-brass">
                Highland Arabica
              </span>
            </div>
            <div className="h-7 w-[1px] bg-brass/30" aria-hidden="true" />
            <div>
              <span className="block font-serif text-lg text-espresso">UNESCO 2011</span>
              <span className="uppercase tracking-[0.16em] text-[10px] text-brass">
                Viennese Heritage
              </span>
            </div>
            <div className="h-7 w-[1px] bg-brass/30" aria-hidden="true" />
            <div>
              <span className="block font-serif text-lg text-espresso">Neusiedl am See</span>
              <span className="uppercase tracking-[0.16em] text-[10px] text-brass">
                In-House Roastery
              </span>
            </div>
          </div>
        </div>

        {/* Right Arch Visual + Overlapping Inset */}
        <div className="relative lg:col-span-5 xl:col-span-5">
          <div className="relative mx-auto max-w-[460px] lg:ml-auto lg:mr-0 lg:max-w-none">
            {/* Tall Arch Frame */}
            <div
              data-cursor="view"
              className="photo-warm-hover relative aspect-[4/5] w-full overflow-hidden rounded-t-[999px] rounded-b-[4px] border border-brass/30 bg-roast/10 sm:aspect-[3/4]"
            >
              <img
                ref={archImgRef}
                src={HERO_CONTENT.primaryImage.src}
                alt={HERO_CONTENT.primaryImage.alt}
                loading="eager"
                decoding="sync"
                className="photo-warm h-[114%] w-full -translate-y-[6%] object-cover will-change-transform"
              />
            </div>

            {/* Smaller Overlapping Espresso Inset (bottom-left) */}
            <div
              ref={insetImgRef}
              data-cursor="view"
              className="photo-warm-hover absolute -bottom-6 -left-3 z-20 w-[44%] max-w-[205px] overflow-hidden rounded-[6px] border-2 border-crema bg-espresso shadow-[0_18px_45px_rgba(30,20,15,0.2)] sm:-bottom-8 sm:-left-10"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={HERO_CONTENT.secondaryImage.src}
                  alt={HERO_CONTENT.secondaryImage.alt}
                  loading="eager"
                  className="photo-warm h-full w-full object-cover"
                />
              </div>
              <div className="bg-espresso px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-crema/90">
                Fresh Extraction
              </div>
            </div>

            {/* Editorial Plate Number */}
            <div
              aria-hidden="true"
              className="absolute -right-2 top-8 hidden rotate-90 origin-right text-[10px] uppercase tracking-[0.24em] text-brass lg:block"
            >
              Plate 01 · Vienna
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Infinite Marquee Strip */}
      <div className="mt-8 border-y border-brass/30 bg-milk py-4">
        <div className="overflow-hidden">
          <div className="marquee-track">
            {marqueeLoop.map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="flex items-center whitespace-nowrap font-serif text-sm tracking-[0.04em] text-espresso/85 sm:text-base"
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
