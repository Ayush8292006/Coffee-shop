import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

const STORAGE_KEY = 'csc_india_welcome_seen_v3';

export default function WelcomeScreen({ onComplete }) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !window.sessionStorage.getItem(STORAGE_KEY);
    } catch {
      return false;
    }
  });
  const [percent, setPercent] = useState(0);

  const overlayRef = useRef(null);
  const contentRef = useRef(null);
  const progressRef = useRef(null);
  const closingRef = useRef(false);

  const dismiss = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;

    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // ignore storage errors
    }

    if (prefersReduced || !overlayRef.current) {
      setVisible(false);
      onComplete?.();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setVisible(false);
        onComplete?.();
      },
    });

    tl.to(contentRef.current, {
      opacity: 0,
      y: -24,
      duration: 0.4,
      ease: 'power3.in',
    }).to(
      overlayRef.current,
      {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.85,
        ease: 'expo.inOut',
      },
      '-=0.15'
    );
  }, [prefersReduced, onComplete]);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return undefined;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (prefersReduced) {
      setPercent(100);
      const t = setTimeout(dismiss, 800);
      return () => {
        clearTimeout(t);
        document.body.style.overflow = prevOverflow;
      };
    }

    const counterObj = { val: 0 };

    const ctx = gsap.context(() => {
      const items = contentRef.current?.querySelectorAll('[data-welcome-item]');
      gsap.fromTo(
        items,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
        }
      );

      gsap.to(counterObj, {
        val: 100,
        duration: 2.35,
        delay: 0.2,
        ease: 'power2.inOut',
        onUpdate: () => setPercent(Math.round(counterObj.val)),
      });

      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 2.35,
          delay: 0.2,
          ease: 'power2.inOut',
          onComplete: dismiss,
        }
      );
    }, overlayRef);

    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        dismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      ctx.revert();
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible, prefersReduced, dismiss, onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Coffeeshop Company India"
      className="fixed inset-0 z-[130] flex flex-col justify-between overflow-hidden bg-espresso p-6 text-white sm:p-10 lg:p-14"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      {/* Atmospheric subtle hero photography backdrop */}
      <img
        src="/images/hero-carousel3.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover opacity-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-espresso/85 via-espresso/80 to-espresso"
      />

      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between">
        <img
          src="/images/logo.png"
          alt="Coffeeshop Company"
          className="h-8 w-auto object-contain sm:h-10"
        />
        <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-brass">
          Vienna · India
        </span>
      </div>

      {/* Center Welcome Statement */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center"
      >
        <span
          data-welcome-item
          className="modern-eyebrow mb-5 inline-flex items-center gap-2.5"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brass" />
          Welcome to Coffeeshop Company® India
        </span>

        <h1
          data-welcome-item
          className="modern-display text-[clamp(2.5rem,6.5vw,5.4rem)] text-white"
        >
          Your daily{' '}
          <span className="accent-italic text-brass">ME</span> moment starts here.
        </h1>

        <p
          data-welcome-item
          className="mt-5 max-w-lg text-sm leading-relaxed text-white/65 sm:text-base"
        >
          Handcrafted Viennese coffee recipes, self-roasted highland Arabica, and turnkey hospitality across India.
        </p>

        <div data-welcome-item className="mt-9">
          <button
            type="button"
            onClick={dismiss}
            className="inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-espresso transition-all duration-300 hover:bg-brass hover:text-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
          >
            <span>Enter Experience</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      {/* Bottom Progress Bar + Tabular Counter */}
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="mb-3 flex items-center justify-between text-xs font-medium tracking-[0.16em] text-white/55">
          <span className="uppercase">Est. Vienna · Since Two Decades</span>
          <span className="tabular-nums text-brass">
            {String(percent).padStart(2, '0')}%
          </span>
        </div>
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            ref={progressRef}
            className="h-full w-full origin-left scale-x-0 rounded-full bg-brass"
          />
        </div>
      </div>
    </div>
  );
}
