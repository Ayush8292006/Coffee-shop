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
            end: () => `+=${getScrollDistance() + 200}`,
            pin: true,
            scrub: 0.75,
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
      className="relative overflow-hidden bg-sand py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-16"
    >
      {/* Section Header */}
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-10 sm:px-8 lg:px-12 lg:pb-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="modern-eyebrow block">02 — Why Coffeeshop Company</span>
            <SplitHeading
              as="h2"
              className="modern-h2 mt-3 text-[clamp(2.1rem,4.2vw,3.6rem)] text-espresso"
              lines={[
                <>
                  Built for guests, engineered for{' '}
                  <span className="accent-italic text-roast">partners.</span>
                </>,
              ]}
            />
          </div>
          <p className="hidden text-xs font-semibold uppercase tracking-[0.18em] text-ink/50 lg:block">
            Scroll horizontally →
          </p>
        </div>

        {/* Modern Progress Track */}
        <div className="mt-6 hidden h-[2px] w-full overflow-hidden rounded-full bg-espresso/10 lg:block">
          <div
            ref={progressRef}
            className="h-full w-full origin-left scale-x-0 rounded-full bg-brass will-change-transform"
          />
        </div>
      </div>

      {/* Horizontal Cards on Desktop / Clean Stack on Mobile */}
      <div
        ref={trackRef}
        className="flex flex-col gap-6 px-5 sm:px-8 lg:w-max lg:flex-row lg:gap-8 lg:px-12"
      >
        {WHY_US_PANELS.map((panel) => (
          <article
            key={panel.number}
            className="grid w-full items-center gap-7 rounded-2xl border border-espresso/8 bg-white p-6 shadow-elevated sm:p-9 lg:w-[72vw] lg:max-w-[980px] lg:flex-shrink-0 lg:grid-cols-12 lg:gap-10 lg:p-10"
          >
            <div className="lg:col-span-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center rounded-full bg-sand px-3.5 py-1 text-xs font-semibold tracking-[0.12em] text-espresso">
                  {panel.number} / 03
                </span>
                <span className="modern-eyebrow">{panel.tag}</span>
              </div>

              <h3 className="modern-h2 mt-6 text-[clamp(1.85rem,3vw,2.9rem)] text-espresso">
                {panel.title}
              </h3>

              <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-ink/70">
                {panel.description}
              </p>

              <Link
                to={panel.link.to}
                className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-espresso/15 bg-crema px-5 py-2.5 text-xs font-semibold text-espresso transition-all duration-300 hover:border-espresso hover:bg-espresso hover:text-white"
              >
                <span>{panel.link.label}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="lg:col-span-6">
              <ClipRevealImage
                src={panel.image}
                alt={panel.alt}
                className="aspect-[16/11] rounded-xl lg:aspect-[4/3]"
              />
            </div>
          </article>
        ))}

        <div className="hidden w-[6vw] flex-shrink-0 lg:block" aria-hidden="true" />
      </div>
    </section>
  );
}
