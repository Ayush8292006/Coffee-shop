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

      // Desktop: pinned scroll section with scrubbed word-by-word ink fill
      mm.add('(min-width: 1024px)', () => {
        gsap.set(wordSpans, { opacity: 0.16 });
        gsap.to(wordSpans, {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=115%',
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
          },
        });
      });

      // Mobile / Tablet: smooth unpinned reveal without pinning lock
      mm.add('(max-width: 1023px)', () => {
        gsap.set(wordSpans, { opacity: 0.25 });
        gsap.to(wordSpans, {
          opacity: 1,
          stagger: 0.03,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: wordsWrapRef.current,
            start: 'top 80%',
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
      className="relative flex min-h-[auto] items-center bg-crema py-24 sm:py-28 lg:min-h-screen lg:py-24"
    >
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* Left Scrubbed Statement */}
        <div className="lg:col-span-7">
          <span className="editorial-label block">{ABOUT_STATEMENT_CONTENT.label}</span>
          <div className="brass-rule my-6 w-20" />

          <p
            ref={wordsWrapRef}
            className="font-serif text-[clamp(1.85rem,3.6vw,3.55rem)] font-light leading-[1.16] tracking-[-0.02em] text-espresso"
          >
            {words.map((word, idx) => {
              const clean = word.replace(/[^a-zA-Z]/g, '').toLowerCase();
              const isYou = clean === ABOUT_STATEMENT_CONTENT.highlightWord;
              return (
                <span
                  key={`${word}-${idx}`}
                  data-scrub-word
                  className={[
                    'inline-block mr-[0.26em]',
                    isYou ? 'editorial-italic text-berry' : '',
                  ].join(' ')}
                >
                  {word}
                </span>
              );
            })}
          </p>

          <p className="mt-8 max-w-md text-sm leading-relaxed text-ink/70">
            {ABOUT_STATEMENT_CONTENT.caption}
          </p>
        </div>

        {/* Right Editorial Image */}
        <div className="lg:col-span-5">
          <div className="relative">
            <ClipRevealImage
              src={ABOUT_STATEMENT_CONTENT.image.src}
              alt={ABOUT_STATEMENT_CONTENT.image.alt}
              className="aspect-[5/4] rounded-[6px] border border-brass/25 lg:aspect-[4/5]"
            />
            <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-brass">
              <span>Vienna Coffeehouse Ritual</span>
              <span>ME Moment</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
