import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../data/content';
import { MagneticButton } from './EditorialPrimitives';
import MobileMenu from './MobileMenu';

const DARK_HERO_ROUTES = ['/', '/about', '/franchise'];

export default function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastYRef = useRef(0);

  const isDarkHero = DARK_HERO_ROUTES.includes(pathname);
  const useLightText = isDarkHero && !scrolled && !menuOpen;

  useEffect(() => {
    setMenuOpen(false);
    setHidden(false);
    setScrolled(window.scrollY > 40);
    lastYRef.current = window.scrollY;
  }, [pathname]);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastYRef.current;

        setScrolled(y > 40);

        if (y < 140 || menuOpen) {
          setHidden(false);
        } else if (delta > 14) {
          setHidden(true);
        } else if (delta < -8) {
          setHidden(false);
        }

        lastYRef.current = y;
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  return (
    <>
      <header
        className={[
          'fixed inset-x-0 top-0 z-50 transition-all duration-400 ease-editorial',
          hidden ? '-translate-y-full' : 'translate-y-0',
          scrolled
            ? 'border-b border-espresso/10 bg-white text-ink shadow-soft'
            : useLightText
              ? 'border-b border-white/10 bg-transparent text-white'
              : 'border-b border-espresso/8 bg-crema text-ink',
        ].join(' ')}
      >
        <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-[82px] lg:px-12">
          <Link
            to="/"
            aria-label="Coffeeshop Company India — Home"
            className="relative z-10 flex items-center"
          >
            <img
              src="/images/logo-coffee-2.png"
              alt="Coffeeshop Company"
              className={[
                'h-8 w-auto object-contain transition-all duration-300 sm:h-9',
                useLightText ? '' : 'logo-espresso',
              ].join(' ')}
            />
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  [
                    'rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-250',
                    useLightText
                      ? isActive
                        ? 'bg-white/15 text-white'
                        : 'text-white/75 hover:bg-white/10 hover:text-white'
                      : isActive
                        ? 'bg-espresso text-white'
                        : 'text-ink/70 hover:bg-sand hover:text-espresso',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center lg:flex">
            <MagneticButton
              to="/franchise"
              variant={useLightText ? 'white' : 'espresso'}
              size="sm"
            >
              Own a Franchise
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full border border-current/15 lg:hidden"
          >
            <div className="flex w-5 flex-col items-end gap-1.5">
              <span
                className={[
                  'block h-[1.5px] transition-all duration-300',
                  menuOpen
                    ? 'w-5 translate-y-[3.75px] rotate-45 bg-white'
                    : useLightText
                      ? 'w-5 bg-white'
                      : 'w-5 bg-espresso',
                ].join(' ')}
              />
              <span
                className={[
                  'block h-[1.5px] transition-all duration-300',
                  menuOpen
                    ? 'w-5 -translate-y-[3.75px] -rotate-45 bg-white'
                    : 'w-3.5 bg-brass',
                ].join(' ')}
              />
            </div>
          </button>
        </div>
      </header>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
