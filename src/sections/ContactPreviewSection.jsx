import { Link } from 'react-router-dom';
import { SITE_INFO } from '../data/content';
import { SplitHeading } from '../components/EditorialPrimitives';

export default function ContactPreviewSection() {
  return (
    <section className="bg-crema py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="modern-eyebrow block">08 — India Office</span>
            <SplitHeading
              as="h2"
              className="modern-h2 mt-3 text-[clamp(2.1rem,4.2vw,3.6rem)] text-espresso"
              lines={[
                <>
                  Connect with <span className="accent-italic text-brass">our desk.</span>
                </>,
              ]}
            />
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-espresso/15 bg-white px-5 py-2.5 text-xs font-semibold text-espresso transition-colors hover:bg-espresso hover:text-white"
          >
            <span>Open contact page</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Modern 2-Column Split: Clean Cards + Full-Color Crisp Map */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="rounded-2xl border border-espresso/8 bg-white p-6 shadow-soft">
              <p className="modern-eyebrow">Address</p>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/80">
                {SITE_INFO.address}
              </p>
            </div>

            <div className="rounded-2xl border border-espresso/8 bg-white p-6 shadow-soft">
              <p className="modern-eyebrow">Direct Desk</p>
              <a
                href={SITE_INFO.phoneHref}
                className="mt-2 block text-xl font-semibold tracking-tight text-espresso transition-colors hover:text-brass"
              >
                {SITE_INFO.phoneDisplay}
              </a>
              <a
                href={SITE_INFO.emailHref}
                className="mt-1 block text-sm text-ink/70 transition-colors hover:text-brass"
              >
                {SITE_INFO.email}
              </a>
            </div>

            <div className="rounded-2xl border border-espresso/8 bg-white p-6 shadow-soft">
              <p className="modern-eyebrow">Office Hours</p>
              <p className="mt-2 text-lg font-semibold text-espresso">{SITE_INFO.hours}</p>
              <p className="mt-1 text-xs text-ink/55">
                Closed Sundays &amp; national holidays.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-espresso/10 bg-white p-2 shadow-soft lg:col-span-7">
            <iframe
              title="Coffeeshop Company India Office — Pinnacle Business Tower, Faridabad"
              src={SITE_INFO.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full rounded-xl border-0 lg:h-full lg:min-h-[380px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
