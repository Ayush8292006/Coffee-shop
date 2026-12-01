import { Link } from 'react-router-dom';
import { NAV_LINKS, SITE_INFO } from '../data/content';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-espresso pt-20 text-crema sm:pt-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Statement */}
        <div className="flex flex-col justify-between gap-8 border-b border-brass/25 pb-14 lg:flex-row lg:items-end lg:pb-20">
          <div>
            <span className="editorial-label block">{SITE_INFO.heritageLabel}</span>
            <h2 className="editorial-display mt-4 text-[clamp(2.75rem,7vw,6.5rem)] text-crema">
              Your daily <em className="editorial-italic text-brass">ME</em> moment.
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <img
              src="/images/logo.png"
              alt="Coffeeshop Company"
              loading="lazy"
              className="h-10 w-auto object-contain opacity-90 sm:h-11"
            />
            <p className="max-w-xs text-sm leading-relaxed text-crema/65 lg:text-right">
              Viennese coffeehouse culture, handcrafted recipes, and turnkey franchise partnerships across India.
            </p>
          </div>
        </div>

        {/* Columns */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-3">
            <p className="editorial-label mb-5">Pages</p>
            <ul className="space-y-3 text-sm text-crema/80">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="editorial-link transition-colors hover:text-brass"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <p className="editorial-label mb-5">Contact — India Office</p>
            <address className="not-italic text-sm leading-relaxed text-crema/80">
              <p className="max-w-sm text-crema/75">{SITE_INFO.address}</p>
              <div className="mt-5 flex flex-col gap-2">
                <a
                  href={SITE_INFO.phoneHref}
                  className="editorial-link w-fit text-crema hover:text-brass"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
                <a
                  href={SITE_INFO.emailHref}
                  className="editorial-link w-fit text-crema/80 hover:text-brass"
                >
                  {SITE_INFO.email}
                </a>
              </div>
            </address>
          </div>

          <div className="lg:col-span-4">
            <p className="editorial-label mb-5">Office Hours</p>
            <p className="text-sm text-crema/80">{SITE_INFO.hours}</p>
            <p className="mt-4 text-xs leading-relaxed text-crema/55">
              For franchise evaluations, territory discussions, or press enquiries, schedule a call with our Faridabad franchise desk.
            </p>
            <Link
              to="/franchise"
              className="mt-6 inline-flex items-center gap-2 border border-brass/50 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-crema transition-colors duration-300 hover:border-brass hover:bg-brass hover:text-espresso"
            >
              Franchise Enquiry
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Legal strip */}
        <div className="flex flex-col gap-3 border-t border-brass/20 py-6 text-xs text-crema/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE_INFO.legalLine}</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => {
                try {
                  window.sessionStorage.removeItem('csc_india_welcome_seen_v2');
                } catch {
                  // ignore
                }
                window.location.href = '/';
              }}
              className="text-[11px] uppercase tracking-[0.18em] text-brass/80 transition-colors hover:text-crema"
            >
              Replay Welcome
            </button>
            <p>© {new Date().getFullYear()} {SITE_INFO.brandName} India. All rights reserved.</p>
          </div>
        </div>
      </div>

      {/* Huge faded wordmark at bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden pt-2 text-center"
      >
        <p className="font-serif text-[clamp(4.4rem,16.2vw,16.5rem)] font-light leading-[0.76] tracking-[-0.04em] text-crema/[0.06] whitespace-nowrap">
          COFFEESHOP
        </p>
      </div>
    </footer>
  );
}
