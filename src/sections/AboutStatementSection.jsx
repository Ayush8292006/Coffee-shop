import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_STATEMENT_CONTENT } from '../data/content';
import { ClipRevealImage } from '../components/EditorialPrimitives';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function AboutStatementSection() {
  const sectionRef = useRef(null);
  const wordsWrapRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const words = ABOUT_STATEMENT_CONTENT.statement.split(' ');

  useEffect(() => {
    if (prefersReduced) return undefined;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      const wordSpans = wordsWrapRef.current?.querySelectorAll('[data-scrub-word]');
      if (!wordSpans?.length) return;

      mm.add('(min-width: 1024px)', () => {
        gsap.set(wordSpans, { opacity: 0.18 });
        gsap.to(wordSpans, {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=105%',
            pin: true,
            scrub: 0.55,
            anticipatePin: 1,
          },
        });
      });

      mm.add('(max-width: 1023px)', () => {
        gsap.set(wordSpans, { opacity: 0.25 });
        gsap.to(wordSpans, {
          opacity: 1,
          stagger: 0.025,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: wordsWrapRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      className="relative flex items-center bg-crema py-24 sm:py-28 lg:min-h-screen lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        {/* Left Scrubbed Modern Statement */}
        <div className="lg:col-span-7">
          <span className="modern-eyebrow inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-brass" />
            {ABOUT_STATEMENT_CONTENT.label}
          </span>

          <p
            ref={wordsWrapRef}
            className="modern-h2 mt-6 text-[clamp(1.85rem,3.4vw,3.3rem)] leading-[1.2] text-espresso"
          >
            {words.map((word, idx) => {
              const clean = word.replace(/[^a-zA-Z]/g, '').toLowerCase();
              const isYou = clean === ABOUT_STATEMENT_CONTENT.highlightWord;
              return (
                <span
                  key={`${word}-${idx}`}
                  data-scrub-word
                  className={[
                    'mr-[0.26em] inline-block',
                    isYou ? 'accent-italic text-brass text-[1.12em]' : '',
                  ].join(' ')}
                >
                  {word}
                </span>
              );
            })}
          </p>

          <p className="mt-8 max-w-lg text-sm leading-relaxed text-ink/65 sm:text-base">
            {ABOUT_STATEMENT_CONTENT.caption}
          </p>
        </div>

        {/* Right Modern Framed Photo Card */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl bg-white p-3 shadow-elevated">
            <ClipRevealImage
              src={ABOUT_STATEMENT_CONTENT.image.src}
              alt={ABOUT_STATEMENT_CONTENT.image.alt}
              className="aspect-[4/4] rounded-xl lg:aspect-[4/5]"
            />
            <div className="flex items-center justify-between px-2 pt-3 pb-1 text-xs font-medium text-ink/65">
              <span>Vienna Coffeehouse Ritual</span>
              <span className="font-semibold uppercase tracking-[0.16em] text-brass">
                ME Moment
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
