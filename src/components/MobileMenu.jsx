import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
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
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-espresso px-6 pb-8 pt-24 text-crema sm:px-10"
        >
          <div className="flex items-center justify-between border-b border-brass/25 pb-5">
            <img
              src="/images/logo-coffee-2.png"
              alt="Coffeeshop Company"
              className="h-7 w-auto object-contain"
            />
            <span className="editorial-label">Vienna · India</span>
          </div>

          <nav className="my-8 flex flex-col gap-2" aria-label="Mobile links">
            {NAV_LINKS.map((item, idx) => (
              <motion.div
                key={item.to}
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 14 }}
                transition={{
                  duration: 0.55,
                  delay: 0.12 + idx * 0.055,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    [
                      'group flex items-baseline justify-between border-b border-crema/10 py-3 font-serif text-4xl font-light tracking-tight transition-colors sm:text-5xl',
                      isActive ? 'text-brass italic' : 'text-crema hover:text-brass',
                    ].join(' ')
                  }
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-[11px] tracking-[0.2em] text-brass/70">
                    0{idx + 1}
                  </span>
                </NavLink>
              </motion.div>
            ))}
          </nav>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.45 }}
            className="grid gap-4 border-t border-brass/25 pt-6 text-sm text-crema/75 sm:grid-cols-2"
          >
            <div>
              <p className="editorial-label mb-1.5">Direct Line</p>
              <a href={SITE_INFO.phoneHref} className="block text-crema hover:text-brass">
                {SITE_INFO.phoneDisplay}
              </a>
              <a href={SITE_INFO.emailHref} className="block text-crema/75 hover:text-brass">
                {SITE_INFO.email}
              </a>
            </div>
            <div>
              <p className="editorial-label mb-1.5">India Office</p>
              <p className="text-xs leading-relaxed text-crema/70">{SITE_INFO.shortAddress}</p>
              <p className="mt-1 text-xs text-brass">{SITE_INFO.hours}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
