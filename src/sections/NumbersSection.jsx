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
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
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
        <span className="editorial-label block">{WORLDWIDE_NETWORK.label}</span>

        <SplitHeading
          as="h2"
          className="editorial-h2 mt-4 max-w-3xl text-[clamp(2.4rem,5vw,4.6rem)] text-espresso"
          lines={[
            <>
              Rooted in Vienna, poured{' '}
              <em className="editorial-italic">across borders.</em>
            </>,
          ]}
        />

        {/* 4 Giant Serif Counters separated by thin brass vertical lines */}
        <div className="mt-14 grid grid-cols-2 border-y border-brass/35 lg:grid-cols-4">
          {WORLDWIDE_NETWORK.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={[
                'px-4 py-8 sm:px-7 sm:py-12',
                idx % 2 === 1 ? 'border-l border-brass/35' : '',
                idx >= 2 ? 'border-t border-brass/35 lg:border-t-0 lg:border-l' : '',
              ].join(' ')}
            >
              <p
                data-counter={stat.value}
                data-suffix={stat.suffix}
                className="font-serif text-[clamp(2.8rem,5.5vw,5.2rem)] font-light leading-none tracking-[-0.03em] text-espresso"
              >
                {stat.value.toLocaleString('en-IN')}
                {stat.suffix}
              </p>
              <p className="editorial-label mt-4">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Asymmetric Copy + Woman & Plants Photograph */}
        <div className="mt-16 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <ClipRevealImage
              src={WORLDWIDE_NETWORK.image.src}
              alt={WORLDWIDE_NETWORK.image.alt}
              className="aspect-[16/11] rounded-[6px] border border-brass/25"
            />
          </div>

          <div className="lg:col-span-6">
            <span className="editorial-label block">Bean to Cup Stewardship</span>
            <div className="brass-rule my-5 w-16" />
            <p className="font-serif text-xl font-light leading-relaxed text-espresso sm:text-2xl">
              {WORLDWIDE_NETWORK.copy}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-brass/25 pt-6 text-xs text-ink/70">
              <div>
                <p className="font-medium uppercase tracking-[0.14em] text-espresso">
                  Ethical Sourcing
                </p>
                <p className="mt-1.5 leading-relaxed">
                  Direct attention from highland farms to our roastery in Austria.
                </p>
              </div>
              <div>
                <p className="font-medium uppercase tracking-[0.14em] text-espresso">
                  Trained Baristas
                </p>
                <p className="mt-1.5 leading-relaxed">
                  Precision machinery paired with human craft at every bar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
