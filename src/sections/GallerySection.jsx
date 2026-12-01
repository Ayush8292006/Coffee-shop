import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { GALLERY_ITEMS } from '../data/content';
import { SplitHeading } from '../components/EditorialPrimitives';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function GallerySection() {
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return undefined;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(min-width: 1024px)', () => {
        const items = sectionRef.current?.querySelectorAll('[data-parallax-speed]');
        items?.forEach((el) => {
          const speed = Number(el.getAttribute('data-parallax-speed') || 0);
          gsap.fromTo(
            el,
            { y: -speed },
            {
              y: speed,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (activeIdx === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowRight') {
        setActiveIdx((prev) => (prev + 1) % GALLERY_ITEMS.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIdx((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIdx]);

  // Split into 3 asymmetric masonry columns on desktop
  const col1 = [GALLERY_ITEMS[0], GALLERY_ITEMS[3]];
  const col2 = [GALLERY_ITEMS[1], GALLERY_ITEMS[4]];
  const col3 = [GALLERY_ITEMS[2], GALLERY_ITEMS[5]];

  const getIndex = (item) => GALLERY_ITEMS.indexOf(item);

  return (
    <section ref={sectionRef} className="overflow-x-clip bg-crema py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="editorial-label block">06 — Atmosphere</span>
            <SplitHeading
              as="h2"
              className="editorial-h2 mt-3 text-[clamp(2.4rem,5vw,4.5rem)] text-espresso"
              lines={[
                <>
                  Light, wood &amp; <em className="editorial-italic">porcelain.</em>
                </>,
              ]}
            />
          </div>
          <p className="max-w-xs text-xs uppercase tracking-[0.18em] text-brass">
            Select any photograph to inspect
          </p>
        </div>

        {/* Staggered Asymmetric Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {[col1, col2, col3].map((col, colIdx) => (
            <div
              key={colIdx}
              className={[
                'flex flex-col gap-6 lg:gap-8',
                colIdx === 1 ? 'lg:mt-16' : colIdx === 2 ? 'lg:mt-6' : '',
              ].join(' ')}
            >
              {col.map((item) => {
                const idx = getIndex(item);
                return (
                  <figure
                    key={item.src}
                    data-parallax-speed={item.speed}
                    className="group will-change-transform"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      data-cursor="view"
                      aria-label={`Open gallery image: ${item.caption}`}
                      className="photo-warm-hover block w-full overflow-hidden rounded-[6px] border border-brass/25 bg-roast/10 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                    >
                      <div className={`${item.aspect} overflow-hidden`}>
                        <img
                          src={item.src}
                          alt={item.alt}
                          loading="lazy"
                          className="photo-warm h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                        />
                      </div>
                    </button>
                    <figcaption className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-ink/60">
                      <span>{item.caption}</span>
                      <span className="text-brass">0{idx + 1}</span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Editorial Lightbox */}
      <AnimatePresence>
        {activeIdx !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Gallery Lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setActiveIdx(null)}
            className="fixed inset-0 z-[115] flex items-center justify-center bg-espresso/95 p-5 sm:p-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col"
            >
              <div className="mb-4 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-crema/75">
                <span>
                  0{activeIdx + 1} / 0{GALLERY_ITEMS.length} — {GALLERY_ITEMS[activeIdx].caption}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIdx(null)}
                  className="border border-brass/40 px-3 py-1.5 text-[11px] text-crema transition-colors hover:border-brass hover:bg-brass hover:text-espresso"
                >
                  Close ✕
                </button>
              </div>

              <div className="overflow-hidden rounded-[4px] border border-brass/25 bg-roast/40">
                <img
                  src={GALLERY_ITEMS[activeIdx].src}
                  alt={GALLERY_ITEMS[activeIdx].alt}
                  className="max-h-[72vh] w-full object-contain"
                />
              </div>

              <div className="mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
                  }
                  className="editorial-link text-xs uppercase tracking-[0.2em] text-crema/85 hover:text-brass"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((prev) => (prev + 1) % GALLERY_ITEMS.length)}
                  className="editorial-link text-xs uppercase tracking-[0.2em] text-crema/85 hover:text-brass"
                >
                  Next →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
