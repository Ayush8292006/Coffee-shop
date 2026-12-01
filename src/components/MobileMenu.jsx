import { useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_LINKS, SITE_INFO } from '../data/content';

export default function MobileMenu({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (window.__lenis) window.__lenis.stop();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      if (window.__lenis) window.__lenis.start();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-espresso px-6 pb-8 pt-24 text-white sm:px-10"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <img
              src="/images/logo-coffee-2.png"
              alt="Coffeeshop Company"
              className="h-7 w-auto object-contain"
            />
            <span className="modern-eyebrow">Vienna · India</span>
          </div>

          <nav className="my-6 flex flex-col gap-1" aria-label="Mobile links">
            {NAV_LINKS.map((item, idx) => (
              <motion.div
                key={item.to}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{
                  duration: 0.45,
                  delay: 0.08 + idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    [
                      'flex items-center justify-between border-b border-white/10 py-3.5 text-3xl font-semibold tracking-tight transition-colors sm:text-4xl',
                      isActive ? 'text-brass' : 'text-white hover:text-brass',
                    ].join(' ')
                  }
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-medium tracking-[0.2em] text-white/35">
                    0{idx + 1}
                  </span>
                </NavLink>
              </motion.div>
            ))}
          </nav>

          <div className="space-y-5 border-t border-white/10 pt-6">
            <Link
              to="/franchise"
              onClick={onClose}
              className="flex w-full items-center justify-center rounded-full bg-white py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-espresso"
            >
              Own a Franchise →
            </Link>

            <div className="grid gap-4 text-xs text-white/65 sm:grid-cols-2">
              <div>
                <p className="modern-eyebrow mb-1">Direct Desk</p>
                <a href={SITE_INFO.phoneHref} className="block text-sm text-white">
                  {SITE_INFO.phoneDisplay}
                </a>
                <a href={SITE_INFO.emailHref} className="block text-white/70">
                  {SITE_INFO.email}
                </a>
              </div>
              <div>
                <p className="modern-eyebrow mb-1">Office</p>
                <p className="leading-relaxed">{SITE_INFO.shortAddress}</p>
                <p className="mt-1 text-brass">{SITE_INFO.hours}</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
