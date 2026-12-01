import { Link } from 'react-router-dom';
import { NAV_LINKS, SITE_INFO } from '../data/content';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-espresso pt-20 text-white sm:pt-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Row */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-end lg:pb-20">
          <div>
            <span className="modern-eyebrow block">{SITE_INFO.heritageLabel}</span>
            <h2 className="modern-display mt-4 text-[clamp(2.6rem,6.5vw,5.8rem)] text-white">
              Your daily <span className="accent-italic text-brass">ME</span> moment.
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <img
              src="/images/logo.png"
              alt="Coffeeshop Company"
              loading="lazy"
              className="h-10 w-auto object-contain opacity-95 sm:h-11"
            />
            <p className="max-w-xs text-sm leading-relaxed text-white/60 lg:text-right">
              Modern Viennese coffeehouse culture, self-roasted highland Arabica, and complete franchise partnerships in India.
            </p>
          </div>
        </div>

        {/* Columns */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-3">
            <p className="modern-eyebrow mb-5">Navigation</p>
            <ul className="space-y-3 text-sm text-white/75">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="transition-colors hover:text-brass"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <p className="modern-eyebrow mb-5">India Office</p>
            <address className="not-italic text-sm leading-relaxed text-white/70">
              <p className="max-w-sm">{SITE_INFO.address}</p>
              <div className="mt-5 flex flex-col gap-2">
                <a
                  href={SITE_INFO.phoneHref}
                  className="w-fit text-base font-semibold text-white transition-colors hover:text-brass"
                >
                  {SITE_INFO.phoneDisplay}
                </a>
                <a
                  href={SITE_INFO.emailHref}
                  className="w-fit text-white/75 transition-colors hover:text-brass"
                >
                  {SITE_INFO.email}
                </a>
              </div>
            </address>
          </div>

          <div className="lg:col-span-4">
            <p className="modern-eyebrow mb-5">Office Hours</p>
            <p className="text-base font-medium text-white">{SITE_INFO.hours}</p>
            <p className="mt-3 text-xs leading-relaxed text-white/55">
              Connect with our Faridabad franchise desk for territory discussions, financial modeling, and store formats.
            </p>
            <Link
              to="/franchise"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-espresso transition-colors duration-300 hover:bg-brass"
            >
              Become a Franchise Partner
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Legal Strip */}
        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE_INFO.legalLine}</p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => {
                try {
                  window.sessionStorage.removeItem('csc_india_welcome_seen_v3');
                } catch {
                  // ignore
                }
                window.location.href = '/';
              }}
              className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brass transition-colors hover:text-white"
            >
              Replay Welcome
            </button>
            <p>© {new Date().getFullYear()} {SITE_INFO.brandName} India. All rights reserved.</p>
          </div>
        </div>
      </div>

      {/* Modern Architectural Oversized Wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden pt-2 text-center"
      >
        <p className="font-sans text-[clamp(4.4rem,16vw,16.5rem)] font-bold leading-[0.76] tracking-[-0.05em] text-white/[0.045] whitespace-nowrap">
          COFFEESHOP
        </p>
      </div>
    </footer>
  );
}
