import { Link } from 'react-router-dom';
import { PRODUCTS_SHOWCASE } from '../data/content';
import { MagneticButton, SplitHeading } from '../components/EditorialPrimitives';

export default function ProductsSection() {
  return (
    <section className="relative bg-espresso py-24 text-white sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <span className="modern-eyebrow block">{PRODUCTS_SHOWCASE.label}</span>
            <SplitHeading
              as="h2"
              className="modern-display mt-3 text-[clamp(2.5rem,5.5vw,4.8rem)] text-white"
              lines={[
                <>
                  {PRODUCTS_SHOWCASE.heading}{' '}
                  <span className="accent-italic text-brass">
                    {PRODUCTS_SHOWCASE.headingItalic}
                  </span>
                </>,
              ]}
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/65 lg:text-right">
            {PRODUCTS_SHOWCASE.subcopy}
          </p>
        </div>

        {/* Two Modern Full-Bleed Visual Showcase Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {PRODUCTS_SHOWCASE.tiles.map((tile, index) => (
            <Link
              key={tile.title}
              to={tile.to}
              data-cursor="view"
              className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-roast shadow-dark"
            >
              <div className="aspect-[4/5] overflow-hidden sm:aspect-[16/12] lg:aspect-[5/5.4]">
                <img
                  src={tile.image}
                  alt={tile.alt}
                  loading="lazy"
                  className="photo-crisp h-full w-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-105"
                />
              </div>

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/40 to-transparent transition-opacity duration-500 group-hover:via-espresso/55"
              />

              {/* Top pill badge */}
              <div className="absolute left-6 top-6 flex items-center gap-2.5 sm:left-8 sm:top-8">
                <span className="rounded-full bg-espresso/80 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brass border border-white/15">
                  0{index + 1} · {tile.subtitle}
                </span>
              </div>

              {/* Bottom Interactive Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10">
                <div className="flex items-end justify-between gap-4">
                  <h3 className="modern-h2 text-[clamp(1.85rem,3vw,2.85rem)] text-white">
                    {tile.title}
                  </h3>
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-white text-espresso transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-brass">
                    →
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {tile.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/15 bg-espresso/75 px-3.5 py-1.5 text-xs font-medium text-white/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-roast/70 p-6 sm:flex-row sm:items-center sm:px-8">
          <p className="text-sm text-white/80 sm:text-base">
            Featuring our signature <strong className="text-white">Dark Choco Late</strong>,{' '}
            <strong className="text-white">Cappuccino</strong>, and{' '}
            <strong className="text-white">Blueberry Burst Muffin</strong>.
          </p>
          <MagneticButton to="/menu" variant="white" size="md">
            <span>See full menu</span>
            <span aria-hidden="true">→</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
