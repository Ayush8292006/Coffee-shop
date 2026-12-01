import { Link } from 'react-router-dom';
import { SITE_INFO } from '../data/content';
import { SplitHeading } from '../components/EditorialPrimitives';

export default function ContactPreviewSection() {
  return (
    <section className="border-t border-brass/25 bg-crema py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="editorial-label block">08 — India Office</span>
            <SplitHeading
              as="h2"
              className="editorial-h2 mt-3 text-[clamp(2.2rem,4.5vw,3.9rem)] text-espresso"
              lines={[
                <>
                  Visit or write to <em className="editorial-italic">our desk.</em>
                </>,
              ]}
            />
          </div>

          <Link
            to="/contact"
            className="editorial-link text-xs font-medium uppercase tracking-[0.18em] text-espresso hover:text-berry"
          >
            <span>Open contact page</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* 3-Column Editorial Contact Strip */}
        <div className="mt-12 grid border-y border-brass/35 md:grid-cols-3">
          <div className="py-8 md:pr-8">
            <p className="editorial-label">Address</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/85">
              {SITE_INFO.address}
            </p>
          </div>

          <div className="border-t border-brass/35 py-8 md:border-l md:border-t-0 md:px-8">
            <p className="editorial-label">Direct Desk</p>
            <div className="mt-3 flex flex-col gap-1.5 text-sm">
              <a
                href={SITE_INFO.phoneHref}
                className="font-serif text-xl text-espresso transition-colors hover:text-berry"
              >
                {SITE_INFO.phoneDisplay}
              </a>
              <a
                href={SITE_INFO.emailHref}
                className="text-ink/80 transition-colors hover:text-berry"
              >
                {SITE_INFO.email}
              </a>
            </div>
          </div>

          <div className="border-t border-brass/35 py-8 md:border-l md:border-t-0 md:pl-8">
            <p className="editorial-label">Hours</p>
            <p className="mt-3 font-serif text-xl text-espresso">{SITE_INFO.hours}</p>
            <p className="mt-1.5 text-xs text-ink/65">
              Closed Sundays &amp; national holidays.
            </p>
          </div>
        </div>

        {/* Warm Greyscale Google Map Embed */}
        <div className="mt-10 overflow-hidden rounded-[6px] border border-brass/30 bg-milk">
          <iframe
            title="Coffeeshop Company India Office — Pinnacle Business Tower, Faridabad"
            src={SITE_INFO.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="map-warm h-[320px] w-full border-0 sm:h-[380px]"
          />
        </div>
      </div>
    </section>
  );
}
