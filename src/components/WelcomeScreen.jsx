import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

const STORAGE_KEY = 'csc_india_welcome_seen_v2';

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
      y: -18,
      duration: 0.42,
      ease: 'power3.in',
    }).to(
      overlayRef.current,
      {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.85,
        ease: 'expo.inOut',
      },
      '-=0.14'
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
      const quickTimer = setTimeout(dismiss, 900);
      return () => {
        clearTimeout(quickTimer);
        document.body.style.overflow = prevOverflow;
      };
    }

    const ctx = gsap.context(() => {
      const introItems = contentRef.current?.querySelectorAll('[data-welcome-item]');
      gsap.fromTo(
        introItems,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.11,
          ease: 'power3.out',
        }
      );

      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 2.35,
          delay: 0.25,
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
      className="fixed inset-0 z-[130] flex items-center justify-center overflow-hidden bg-espresso px-6 text-crema"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      {/* Ambient Vienna Coffeehouse Texture */}
      <img
        src="/images/unsplash-vienna-cafe.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover opacity-15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-espresso/85 via-espresso/75 to-espresso/95"
      />

      {/* Architectural Brass Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-[4px] border border-brass/30 sm:inset-8"
      />

      <div
        ref={contentRef}
        className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center"
      >
        <div data-welcome-item>
          <img
            src="/images/logo.png"
            alt="Coffeeshop Company"
            className="h-11 w-auto object-contain sm:h-14"
          />
        </div>

        <div
          data-welcome-item
          className="mt-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-brass"
        >
          <span className="h-[1px] w-7 bg-brass/60" aria-hidden="true" />
          <span>Welcome · Vienna to India</span>
          <span className="h-[1px] w-7 bg-brass/60" aria-hidden="true" />
        </div>

        <h1
          data-welcome-item
          className="editorial-display mt-6 text-[clamp(2.2rem,5.2vw,4.3rem)] text-crema"
        >
          Welcome to your daily{' '}
          <em className="editorial-italic text-brass">ME</em> moment.
        </h1>

        <p
          data-welcome-item
          className="mt-4 max-w-md text-sm leading-relaxed text-crema/70 sm:text-base"
        >
          UNESCO-recognized Viennese coffeehouse culture, handcrafted recipes, and hospitality crafted with precision.
        </p>

        {/* Smooth Brass Fill Line */}
        <div data-welcome-item className="mt-9 w-56 sm:w-64">
          <div className="h-[1px] w-full overflow-hidden bg-crema/15">
            <div
              ref={progressRef}
              className="h-full w-full origin-left scale-x-0 bg-brass"
            />
          </div>
        </div>

        <div data-welcome-item className="mt-8">
          <button
            type="button"
            onClick={dismiss}
            className="inline-flex items-center gap-2.5 rounded-[4px] border border-brass/55 bg-transparent px-6 py-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-crema transition-colors duration-300 hover:border-brass hover:bg-brass hover:text-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
          >
            <span>Enter Coffeeshop</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
