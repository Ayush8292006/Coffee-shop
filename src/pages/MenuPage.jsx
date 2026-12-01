import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MENU_CATEGORIES } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { MagneticButton, SplitHeading } from '../components/EditorialPrimitives';

export default function MenuPage() {
  usePageMeta(
    'Menu — Coffeeshop Company® India | Coffee, Teas, Lemonades & Delicacies',
    'Browse Coffeeshop Company India signature pours and Viennese delicacies including Dark Choco Late, Cappuccino, Blueberry Burst Muffin, organic lemonades, and natural teas.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category');
  const validInitial = MENU_CATEGORIES.some((c) => c.id === initialCat)
    ? initialCat
    : MENU_CATEGORIES[0].id;

  const [activeId, setActiveId] = useState(validInitial);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && MENU_CATEGORIES.some((c) => c.id === paramCat)) {
      setActiveId(paramCat);
    }
  }, [searchParams]);

  const activeCategory =
    MENU_CATEGORIES.find((c) => c.id === activeId) || MENU_CATEGORIES[0];

  const handleSelectTab = (id) => {
    setActiveId(id);
    setSearchParams({ category: id }, { replace: true });
  };

  return (
    <main className="bg-crema pb-24 pt-28 sm:pb-32 sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Modern Header */}
        <div className="grid items-end gap-8 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="modern-eyebrow block">House Menu · Viennese Bar &amp; Bakery</span>
            <SplitHeading
              as="h1"
              immediate
              delay={0.08}
              className="modern-display mt-3 text-[clamp(2.8rem,6.8vw,6rem)] text-espresso"
              lines={[
                <>
                  Crafted to <span className="accent-italic text-brass">order.</span>
                </>,
              ]}
            />
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-sm leading-relaxed text-ink/70 sm:text-base">
              Self-roasted 100% highland Arabica, natural whole-leaf teas, organic lemonades, and traditional Viennese delicacies.
            </p>
          </div>
        </div>

        {/* Modern Segmented Pill Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu Categories"
          className="inline-flex flex-wrap gap-2 rounded-2xl border border-espresso/10 bg-white p-2 shadow-soft"
        >
          {MENU_CATEGORIES.map((cat) => {
            const isActive = cat.id === activeId;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleSelectTab(cat.id)}
                className={[
                  'relative rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors',
                  isActive ? 'text-white' : 'text-ink/70 hover:text-espresso',
                ].join(' ')}
              >
                {isActive && (
                  <motion.span
                    layoutId="menu-active-pill"
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 rounded-xl bg-espresso"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modern Menu Layout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10"
          >
            {/* Left Category Visual Card */}
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-2xl border border-espresso/8 bg-white p-3 shadow-soft">
                <div className="aspect-[4/4] overflow-hidden rounded-xl sm:aspect-[4/5]">
                  <img
                    src={activeCategory.image}
                    alt={activeCategory.label}
                    loading="lazy"
                    className="photo-crisp h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <span className="modern-eyebrow">{activeCategory.label}</span>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">
                    {activeCategory.intro}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Clean Modern Menu Grid */}
            <div className="lg:col-span-8">
              <div className="grid gap-4 sm:grid-cols-2">
                {activeCategory.items.map((item) => (
                  <div
                    key={item.name}
                    className={[
                      'flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-elevated',
                      item.signature
                        ? 'border-brass/50 bg-espresso text-white shadow-soft'
                        : 'border-espresso/8 bg-white text-espresso shadow-soft',
                    ].join(' ')}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h2
                          className={[
                            'text-lg font-semibold tracking-tight',
                            item.signature ? 'text-white' : 'text-espresso',
                          ].join(' ')}
                        >
                          {item.name}
                        </h2>
                        {item.signature && (
                          <span className="flex-shrink-0 rounded-full bg-brass px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-espresso">
                            Signature
                          </span>
                        )}
                      </div>

                      <p
                        className={[
                          'mt-2.5 text-sm leading-relaxed',
                          item.signature ? 'text-white/75' : 'text-ink/70',
                        ].join(' ')}
                      >
                        {item.description}
                      </p>
                    </div>

                    <div
                      className={[
                        'mt-5 flex items-center justify-between border-t pt-3.5 text-xs font-semibold uppercase tracking-[0.14em]',
                        item.signature
                          ? 'border-white/15 text-brass'
                          : 'border-espresso/10 text-brass',
                      ].join(' ')}
                    >
                      <span>Availability</span>
                      <span>Ask in store</span>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-xs leading-relaxed text-ink/55">
                Seasonal specialties and regional pairings rotate across the year. Allergen details and plant-based milk alternatives are available at the counter.
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Franchise Callout Card */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-espresso/10 bg-white p-7 shadow-soft sm:flex-row sm:items-center sm:p-10">
          <div>
            <span className="modern-eyebrow">Turnkey Menu &amp; R&amp;D</span>
            <p className="mt-2 text-xl font-semibold tracking-tight text-espresso sm:text-2xl">
              Interested in bringing our full Viennese menu to your city?
            </p>
          </div>
          <MagneticButton to="/franchise" variant="espresso" size="md">
            Explore Franchise →
          </MagneticButton>
        </div>
      </div>
    </main>
  );
}
