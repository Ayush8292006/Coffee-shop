import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

const STORAGE_KEY = 'csc_india_visited_v1';

export default function Preloader({ onComplete }) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !window.sessionStorage.getItem(STORAGE_KEY);
    } catch {
      return false;
    }
  });

  const containerRef = useRef(null);
  const logoRef = useRef(null);
  const labelRef = useRef(null);
  const lineRef = useRef(null);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return undefined;
    }

    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // ignore storage quota errors
    }

    if (prefersReduced) {
      setVisible(false);
      onComplete?.();
      return undefined;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setVisible(false);
          onComplete?.();
        },
      });

      tl.fromTo(
        logoRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }
      )
        .fromTo(
          labelRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.3, ease: 'power2.out' },
          '-=0.2'
        )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.72, ease: 'expo.inOut' },
          '-=0.15'
        )
        .to(
          [logoRef.current, labelRef.current, lineRef.current],
          { opacity: 0, y: -10, duration: 0.28, ease: 'power2.in' },
          '+=0.06'
        )
        .to(
          containerRef.current,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.52,
            ease: 'expo.inOut',
          },
          '-=0.1'
        );
    }, containerRef);

    // Safety ceiling at 1.85s so preloader can never linger
    const guard = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1850);

    return () => {
      clearTimeout(guard);
      ctx.revert();
    };
  }, [visible, prefersReduced, onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-crema px-6"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      <div className="flex w-full max-w-xs flex-col items-center">
        <img
          ref={logoRef}
          src="/images/logo-coffee-2.png"
          alt="Coffeeshop Company"
          className="logo-espresso h-10 w-auto object-contain opacity-0 sm:h-12"
        />
        <span
          ref={labelRef}
          className="editorial-label mt-5 opacity-0"
        >
          Vienna · India
        </span>
        <div className="mt-6 h-[1px] w-48 overflow-hidden bg-brass/25">
          <div
            ref={lineRef}
            className="h-full w-full origin-left scale-x-0 bg-brass"
          />
        </div>
      </div>
    </div>
  );
}
