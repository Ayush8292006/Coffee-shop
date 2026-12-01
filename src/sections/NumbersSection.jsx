import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WORLDWIDE_NETWORK } from '../data/content';
import { ClipRevealImage, SplitHeading } from '../components/EditorialPrimitives';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function NumbersSection() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      const counters = sectionRef.current?.querySelectorAll('[data-counter]');
      counters?.forEach((el) => {
        const target = Number(el.getAttribute('data-counter') || 0);
        const suffix = el.getAttribute('data-suffix') || '';
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.35,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val).toLocaleString('en-IN')}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section ref={sectionRef} className="bg-crema py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <span className="modern-eyebrow block">{WORLDWIDE_NETWORK.label}</span>
          <SplitHeading
            as="h2"
            className="modern-h2 mt-3 text-[clamp(2.2rem,4.6vw,4rem)] text-espresso"
            lines={[
              <>
                Rooted in Vienna, poured{' '}
                <span className="accent-italic text-brass">across borders.</span>
              </>,
            ]}
          />
        </div>

        {/* Modern 4-Card KPI Bento Row */}
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {WORLDWIDE_NETWORK.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-espresso/8 bg-white p-6 shadow-soft transition-transform duration-300 hover:-translate-y-1 sm:p-8"
            >
              <p
                data-counter={stat.value}
                data-suffix={stat.suffix}
                className="font-sans text-[clamp(2.5rem,4.8vw,4.4rem)] font-semibold leading-none tracking-[-0.04em] text-espresso tabular-nums"
              >
                {stat.value.toLocaleString('en-IN')}
                {stat.suffix}
              </p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-brass">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Modern Feature Card Row */}
        <div className="mt-10 grid items-center gap-8 rounded-2xl border border-espresso/8 bg-white p-5 shadow-soft sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
          <div className="lg:col-span-6">
            <ClipRevealImage
              src={WORLDWIDE_NETWORK.image.src}
              alt={WORLDWIDE_NETWORK.image.alt}
              className="aspect-[16/11] rounded-xl"
            />
          </div>

          <div className="lg:col-span-6">
            <span className="modern-eyebrow block">Bean to Cup Stewardship</span>
            <p className="mt-4 text-lg font-medium leading-relaxed text-espresso sm:text-xl">
              {WORLDWIDE_NETWORK.copy}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-crema p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                  Ethical Sourcing
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                  Direct attention from farm level to our in-house roastery in Austria.
                </p>
              </div>
              <div className="rounded-xl bg-crema p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">
                  Trained Baristas
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                  Cutting-edge brewing technology paired with human precision in every cup.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
