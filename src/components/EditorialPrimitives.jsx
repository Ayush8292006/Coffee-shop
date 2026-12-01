import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Clean line-by-line mask reveal heading.
 */
export function SplitHeading({
  as: Tag = 'h2',
  lines = [],
  className = '',
  immediate = false,
  delay = 0.06,
}) {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      const innerLines = containerRef.current?.querySelectorAll('[data-split-line]');
      if (!innerLines?.length) return;

      const tweenVars = {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        delay: immediate ? delay : 0,
        clearProps: 'transform,opacity',
      };

      if (immediate) {
        gsap.fromTo(innerLines, { y: 32, opacity: 0 }, tweenVars);
      } else {
        gsap.fromTo(
          innerLines,
          { y: 28, opacity: 0 },
          {
            ...tweenVars,
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 94%',
              once: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReduced, immediate, delay]);

  return (
    <Tag ref={containerRef} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.14em] -mb-[0.1em]">
          <span data-split-line className="block will-change-transform">
            {line}
            {i < lines.length - 1 ? ' ' : ''}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * Crisp modern reveal image (gentle clip + subtle scale 1.08 -> 1, HD true-color).
 */
export function ClipRevealImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  cursorView = true,
  priority = false,
  onClick,
}) {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top 92%',
          once: true,
        },
      });

      tl.fromTo(
        wrapRef.current,
        { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.3 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 0.9,
          ease: 'expo.out',
          clearProps: 'clipPath,opacity',
        }
      ).fromTo(
        imgRef.current,
        { scale: 1.08 },
        {
          scale: 1,
          duration: 1.1,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0
      );
    }, wrapRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <div
      ref={wrapRef}
      onClick={onClick}
      data-cursor={cursorView ? 'view' : undefined}
      className={['group overflow-hidden bg-espresso/10', className].join(' ')}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        className={[
          'photo-crisp h-full w-full object-cover will-change-transform group-hover:scale-[1.03]',
          imgClassName,
        ].join(' ')}
      />
    </div>
  );
}

/**
 * Modern pill CTA button with subtle magnetic pull on desktop.
 */
export function MagneticButton({
  to,
  href,
  onClick,
  type = 'button',
  variant = 'espresso', // 'espresso' | 'white' | 'brass' | 'outline' | 'outlineLight'
  size = 'md',
  className = '',
  children,
  disabled = false,
}) {
  const btnRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || disabled) return undefined;
    const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isDesktop) return undefined;

    const el = btnRef.current;
    if (!el) return undefined;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      gsap.to(el, {
        x: relX * 0.14,
        y: relY * 0.18,
        duration: 0.38,
        ease: 'power3.out',
      });
    };

    const onLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.55,
        ease: 'power3.out',
      });
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [prefersReduced, disabled]);

  const variants = {
    espresso: 'bg-espresso text-white border border-espresso hover:bg-roast hover:border-roast shadow-soft',
    white: 'bg-white text-espresso border border-white hover:bg-brass hover:border-brass hover:text-espresso shadow-soft',
    crema: 'bg-white text-espresso border border-white hover:bg-brass hover:border-brass shadow-soft',
    brass: 'bg-brass text-espresso border border-brass hover:bg-white hover:border-white shadow-soft',
    outline: 'bg-transparent text-espresso border border-espresso/20 hover:border-espresso hover:bg-espresso hover:text-white',
    outlineLight: 'bg-transparent text-white border border-white/25 hover:border-white hover:bg-white hover:text-espresso',
  };

  const sizes = {
    sm: 'px-5 py-2.5 text-[12px] tracking-[0.04em]',
    md: 'px-7 py-3.5 text-[13px] tracking-[0.04em]',
    lg: 'px-8 py-4 text-[13.5px] tracking-[0.05em]',
  };

  const baseClasses = [
    'inline-flex items-center justify-center gap-2.5 rounded-full font-sans font-semibold transition-colors duration-300 ease-editorial will-change-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 disabled:opacity-50',
    variants[variant] || variants.espresso,
    sizes[size] || sizes.md,
    className,
  ].join(' ');

  if (to) {
    return (
      <Link ref={btnRef} to={to} className={baseClasses}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a ref={btnRef} href={href} className={baseClasses}>
        {children}
      </a>
    );
  }

  return (
    <button
      ref={btnRef}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {children}
    </button>
  );
}

/**
 * Custom thin-line architectural SVGs for Franchise support pillars.
 */
export function FranchiseLineIcon({ name, className = 'h-6 w-6 text-espresso' }) {
  const shared = {
    viewBox: '0 0 32 32',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.5',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
    'aria-hidden': 'true',
  };

  switch (name) {
    case 'supervisor':
      return (
        <svg {...shared}>
          <circle cx="16" cy="11" r="4.5" />
          <path d="M7.5 26c1.2-4.6 4.4-7 8.5-7s7.3 2.4 8.5 7" />
          <path d="M4 16h3M25 16h3" />
        </svg>
      );
    case 'seasonal':
      return (
        <svg {...shared}>
          <path d="M16 4v24M4 16h24" />
          <path d="M8.5 8.5l15 15M23.5 8.5l-15 15" />
          <circle cx="16" cy="16" r="3" />
        </svg>
      );
    case 'optimization':
      return (
        <svg {...shared}>
          <path d="M7 14h15v6.5A6.5 6.5 0 0 1 15.5 27h-2A6.5 6.5 0 0 1 7 20.5V14z" />
          <path d="M22 15.5h2.5a3 3 0 0 1 0 6H22" />
          <path d="M11.5 10c0-2 2-2.5 2-4.5M16.5 10c0-2 2-2.5 2-4.5" />
        </svg>
      );
    case 'software':
      return (
        <svg {...shared}>
          <rect x="4" y="6" width="24" height="16" rx="2" />
          <path d="M12 26h8M16 22v4" />
          <path d="M9 17l4-4 3.5 2.5L22 10" />
        </svg>
      );
    case 'manuals':
      return (
        <svg {...shared}>
          <path d="M5 7.5A2.5 2.5 0 0 1 7.5 5H16v21H7.5A2.5 2.5 0 0 0 5 28.5v-21z" />
          <path d="M27 7.5A2.5 2.5 0 0 0 24.5 5H16v21h8.5a2.5 2.5 0 0 1 2.5 2.5v-21z" />
          <path d="M9 11h3.5M9 15h3.5M19.5 11H23M19.5 15H23" />
        </svg>
      );
    case 'feedback':
    default:
      return (
        <svg {...shared}>
          <path d="M5 7h22v14H13l-5.5 4.5V21H5V7z" />
          <path d="M10.5 13h11M10.5 16.5h7" />
        </svg>
      );
  }
}
