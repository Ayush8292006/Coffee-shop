import { Link } from 'react-router-dom';
import { PRODUCTS_SHOWCASE } from '../data/content';
import { MagneticButton, SplitHeading } from '../components/EditorialPrimitives';

export default function ProductsSection() {
  return (
    <section className="relative bg-espresso py-24 text-crema sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-brass/25 pb-12 lg:flex-row lg:items-end">
          <div>
            <span className="editorial-label block">{PRODUCTS_SHOWCASE.label}</span>
            <SplitHeading
              as="h2"
              className="editorial-display mt-4 text-[clamp(2.8rem,6.5vw,5.8rem)] text-crema"
              lines={[
                <>
                  {PRODUCTS_SHOWCASE.heading}{' '}
                  <em className="editorial-italic text-brass">
                    {PRODUCTS_SHOWCASE.headingItalic}
                  </em>
                </>,
              ]}
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-crema/70 lg:text-right">
            {PRODUCTS_SHOWCASE.subcopy}
          </p>
        </div>

        {/* Two Large Editorial Tiles */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-10">
          {PRODUCTS_SHOWCASE.tiles.map((tile, index) => (
            <Link
              key={tile.title}
              to={tile.to}
              data-cursor="view"
              className="group relative block overflow-hidden rounded-[6px] border border-brass/25 bg-roast"
            >
              <div className="aspect-[4/5] overflow-hidden sm:aspect-[16/13] lg:aspect-[5/6]">
                <img
                  src={tile.image}
                  alt={tile.alt}
                  loading="lazy"
                  className="photo-warm h-full w-full object-cover transition-transform duration-1000 ease-editorial group-hover:scale-[1.06]"
                />
              </div>

              {/* Warm editorial gradient legibility veil */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/45 to-espresso/10 transition-opacity duration-500 group-hover:via-espresso/60"
              />

              {/* Tile Index */}
              <div className="absolute left-6 top-6 flex items-center gap-3 sm:left-8 sm:top-8">
                <span className="font-serif text-sm text-brass">0{index + 1}</span>
                <span className="h-[1px] w-6 bg-brass/60" />
                <span className="editorial-label text-crema/80">{tile.subtitle}</span>
              </div>

              {/* Bottom Overlay Copy — slides up smoothly on hover, always legible on mobile */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10">
                <div className="transition-transform duration-500 ease-editorial lg:translate-y-6 lg:group-hover:translate-y-0">
                  <h3 className="editorial-h2 text-[clamp(2rem,3.4vw,3.2rem)] text-crema">
                    {tile.title}
                  </h3>

                  <ul className="mt-4 space-y-1.5 border-t border-brass/30 pt-4 text-sm text-crema/85 transition-opacity duration-500 lg:opacity-0 lg:group-hover:opacity-100">
                    {tile.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span className="h-1 w-1 rounded-full bg-brass" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Section CTA */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-brass/25 pt-10 sm:flex-row sm:items-center">
          <p className="font-serif text-lg italic text-crema/75">
            Featuring our Dark Choco Late, Cappuccino, and Blueberry Burst Muffin.
          </p>
          <MagneticButton to="/menu" variant="crema" size="lg">
            <span>See full menu</span>
            <span aria-hidden="true">→</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
