import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WHY_US_PANELS } from '../data/content';
import { ClipRevealImage, SplitHeading } from '../components/EditorialPrimitives';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function WhyUsSection() {
  const outerRef = useRef(null);
  const trackRef = useRef(null);
  const progressRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return undefined;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current;
        if (!track) return;

        const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: outerRef.current,
            start: 'top top',
            end: () => `+=${getScrollDistance() + 220}`,
            pin: true,
            scrub: 0.85,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${self.progress})`;
              }
            },
          },
        });
      });
    }, outerRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [prefersReduced]);

  return (
    <section
      ref={outerRef}
      className="relative overflow-hidden border-t border-brass/30 bg-milk py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-16"
    >
      {/* Section Header */}
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-10 sm:px-8 lg:px-12 lg:pb-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="editorial-label block">02 — Why Coffeeshop Company</span>
            <SplitHeading
              as="h2"
              className="editorial-h2 mt-3 text-[clamp(2.2rem,4.4vw,3.9rem)] text-espresso"
              lines={[
                <>
                  Three pillars of a <em className="editorial-italic">lasting</em> house.
                </>,
              ]}
            />
          </div>
          <p className="hidden text-[11px] font-semibold uppercase tracking-[0.2em] text-brass lg:block">
            Scroll to explore panels →
          </p>
        </div>

        {/* Desktop horizontal scroll progress bar */}
        <div className="mt-6 hidden h-[1.5px] w-full bg-brass/20 lg:block">
          <div
            ref={progressRef}
            className="h-full w-full origin-left scale-x-0 bg-brass will-change-transform"
          />
        </div>
      </div>

      {/* Horizontal Track on Desktop / Vertical Stack on Mobile */}
      <div
        ref={trackRef}
        className="flex flex-col gap-8 px-5 sm:px-8 lg:w-max lg:flex-row lg:gap-10 lg:px-12"
      >
        {WHY_US_PANELS.map((panel) => (
          <article
            key={panel.number}
            className="grid w-full items-center gap-8 rounded-[6px] border border-brass/30 bg-crema p-6 shadow-card sm:p-9 lg:w-[74vw] lg:max-w-[1020px] lg:flex-shrink-0 lg:grid-cols-12 lg:gap-10 lg:p-11"
          >
            <div className="lg:col-span-6">
              <div className="flex items-baseline justify-between border-b border-brass/30 pb-4">
                <span className="font-serif text-4xl font-normal text-brass sm:text-5xl">
                  {panel.number}
                  <span className="ml-1.5 font-sans text-xs font-medium text-ink/40">/ 03</span>
                </span>
                <span className="editorial-label">{panel.tag}</span>
              </div>

              <h3 className="editorial-h2 mt-6 text-[clamp(1.9rem,3.3vw,3.1rem)] text-espresso">
                {panel.title}
              </h3>

              <p className="mt-5 max-w-md text-[15.5px] leading-[1.75] text-ink/80">
                {panel.description}
              </p>

              <Link
                to={panel.link.to}
                className="editorial-link mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-espresso hover:text-berry"
              >
                <span>{panel.link.label}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="lg:col-span-6">
              <ClipRevealImage
                src={panel.image}
                alt={panel.alt}
                className="aspect-[16/11] rounded-[4px] border border-brass/25 lg:aspect-[4/3]"
              />
            </div>
          </article>
        ))}

        {/* Small breathing spacer at end of horizontal track on desktop */}
        <div className="hidden w-[6vw] flex-shrink-0 lg:block" aria-hidden="true" />
      </div>
    </section>
  );
}
