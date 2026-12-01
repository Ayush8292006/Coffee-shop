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
            { y: -speed * 0.7 },
            {
              y: speed * 0.7,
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

  const col1 = [GALLERY_ITEMS[0], GALLERY_ITEMS[3]];
  const col2 = [GALLERY_ITEMS[1], GALLERY_ITEMS[4]];
  const col3 = [GALLERY_ITEMS[2], GALLERY_ITEMS[5]];
  const getIndex = (item) => GALLERY_ITEMS.indexOf(item);

  return (
    <section ref={sectionRef} className="overflow-x-clip bg-crema py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="modern-eyebrow block">06 — Atmosphere</span>
            <SplitHeading
              as="h2"
              className="modern-h2 mt-3 text-[clamp(2.2rem,4.6vw,4rem)] text-espresso"
              lines={[
                <>
                  Inside the <span className="accent-italic text-brass">coffeehouse.</span>
                </>,
              ]}
            />
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink/50">
            Click any photo to view full screen
          </p>
        </div>

        {/* Modern Bento Masonry Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {[col1, col2, col3].map((col, colIdx) => (
            <div
              key={colIdx}
              className={[
                'flex flex-col gap-6 lg:gap-7',
                colIdx === 1 ? 'lg:mt-12' : colIdx === 2 ? 'lg:mt-5' : '',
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
                      className="relative block w-full overflow-hidden rounded-2xl bg-white p-2 shadow-soft transition-shadow duration-300 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass"
                    >
                      <div className={`${item.aspect} overflow-hidden rounded-xl`}>
                        <img
                          src={item.src}
                          alt={item.alt}
                          loading="lazy"
                          className="photo-crisp h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                        />
                      </div>
                      <div className="flex items-center justify-between px-2.5 pb-1 pt-3 text-xs font-medium text-ink/70">
                        <span>{item.caption}</span>
                        <span className="font-semibold text-brass">0{idx + 1}</span>
                      </div>
                    </button>
                  </figure>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Sleek Full-Screen Lightbox */}
      <AnimatePresence>
        {activeIdx !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Gallery Lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveIdx(null)}
            className="fixed inset-0 z-[115] flex items-center justify-center bg-espresso/95 p-5 sm:p-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col"
            >
              <div className="mb-4 flex items-center justify-between text-xs font-medium uppercase tracking-[0.16em] text-white/80">
                <span>
                  0{activeIdx + 1} / 0{GALLERY_ITEMS.length} — {GALLERY_ITEMS[activeIdx].caption}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIdx(null)}
                  className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-espresso"
                >
                  Close ✕
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-white/10 bg-roast/50">
                <img
                  src={GALLERY_ITEMS[activeIdx].src}
                  alt={GALLERY_ITEMS[activeIdx].alt}
                  className="max-h-[72vh] w-full object-contain"
                />
              </div>

              <div className="mt-5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
                  }
                  className="rounded-full border border-white/20 px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-espresso"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((prev) => (prev + 1) % GALLERY_ITEMS.length)}
                  className="rounded-full border border-white/20 px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-espresso"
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
