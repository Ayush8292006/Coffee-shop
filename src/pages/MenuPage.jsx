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
    <main className="bg-crema pb-24 pt-32 sm:pb-32 sm:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Page Header */}
        <div className="grid items-end gap-8 border-b border-brass/30 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="editorial-label block">House Carte · Viennese Bar &amp; Bakery</span>
            <SplitHeading
              as="h1"
              immediate
              delay={0.1}
              className="editorial-display mt-4 text-[clamp(3rem,7.8vw,7rem)] text-espresso"
              lines={[
                <>
                  Crafted to <em className="editorial-italic">order.</em>
                </>,
              ]}
            />
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-sm leading-relaxed text-ink/75">
              Self-roasted 100% highland Arabica, natural whole-leaf teas, organic lemonades, and oven-baked Viennese specialties.
            </p>
          </div>
        </div>

        {/* Category Tabs with Sliding Brass Underline */}
        <div
          role="tablist"
          aria-label="Menu Categories"
          className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-b border-brass/25 pb-4"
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
                  'relative pb-3 font-serif text-xl font-light transition-colors sm:text-2xl',
                  isActive ? 'text-espresso' : 'text-ink/50 hover:text-espresso',
                ].join(' ')}
              >
                {cat.label}
                {isActive && (
                  <motion.span
                    layoutId="menu-tab-underline"
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-brass"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Menu Spread */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 grid items-start gap-12 lg:grid-cols-12 lg:gap-16"
          >
            {/* Left Category Visual & Note */}
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-[6px] border border-brass/25 bg-milk">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={activeCategory.image}
                    alt={activeCategory.label}
                    loading="lazy"
                    className="photo-warm h-full w-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="editorial-label">{activeCategory.label}</span>
                  <p className="mt-3 text-sm leading-relaxed text-ink/75">
                    {activeCategory.intro}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Restaurant-Style Dotted Leader List */}
            <div className="lg:col-span-8">
              <div className="rounded-[6px] border border-brass/30 bg-milk px-6 py-8 sm:px-10 sm:py-12">
                <div className="mb-8 flex items-baseline justify-between border-b border-brass/30 pb-4">
                  <h2 className="font-serif text-3xl font-light text-espresso">
                    {activeCategory.label}
                  </h2>
                  <span className="editorial-label">In-Store Selection</span>
                </div>

                <ul className="divide-y divide-brass/20">
                  {activeCategory.items.map((item) => (
                    <li
                      key={item.name}
                      className={[
                        'py-6 first:pt-2 last:pb-2',
                        item.signature ? 'relative' : '',
                      ].join(' ')}
                    >
                      <div className="flex items-baseline gap-2">
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="font-serif text-xl font-normal text-espresso sm:text-2xl">
                            {item.name}
                          </h3>
                          {item.signature && (
                            <span className="rounded-[3px] border border-berry/35 bg-berry/10 px-2.5 py-0.5 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-berry">
                              House Signature
                            </span>
                          )}
                        </div>

                        <span className="menu-leader hidden sm:block" aria-hidden="true" />

                        <span className="ml-auto flex-shrink-0 font-sans text-xs uppercase tracking-[0.16em] text-brass">
                          Ask in store
                        </span>
                      </div>

                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/75">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 border-t border-brass/25 pt-6 text-xs leading-relaxed text-ink/60">
                  Seasonal specialties and regional pairings rotate across the year. Allergen details and plant-based milk alternatives are available at the counter.
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Franchise Prompt */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-brass/30 pt-10 sm:flex-row sm:items-center">
          <div>
            <span className="editorial-label">Turnkey Menu &amp; R&amp;D</span>
            <p className="mt-2 font-serif text-2xl font-light text-espresso">
              Interested in bringing our full Viennese menu to your city?
            </p>
          </div>
          <MagneticButton to="/franchise" variant="espresso" size="md">
            Explore Franchise
          </MagneticButton>
        </div>
      </div>
    </main>
  );
}
