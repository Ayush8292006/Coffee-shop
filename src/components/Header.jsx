import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../data/content';
import { MagneticButton } from './EditorialPrimitives';
import MobileMenu from './MobileMenu';

const DARK_HERO_ROUTES = ['/about', '/franchise'];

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
    setScrolled(window.scrollY > 36);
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

        setScrolled(y > 36);

        if (y < 90 || menuOpen) {
          setHidden(false);
        } else if (delta > 8) {
          setHidden(true);
        } else if (delta < -6) {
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
          'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-editorial',
          hidden ? '-translate-y-full' : 'translate-y-0',
          scrolled
            ? 'border-b border-brass/30 bg-crema text-ink'
            : useLightText
              ? 'border-b border-transparent bg-transparent text-crema'
              : 'border-b border-transparent bg-transparent text-ink',
        ].join(' ')}
      >
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-[84px] lg:px-12">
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
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  [
                    'relative py-1 text-[13px] tracking-[0.06em] transition-colors duration-300',
                    useLightText
                      ? isActive
                        ? 'text-crema'
                        : 'text-crema/75 hover:text-crema'
                      : isActive
                        ? 'text-espresso'
                        : 'text-ink/70 hover:text-espresso',
                  ].join(' ')
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      className={[
                        'absolute inset-x-0 -bottom-0.5 h-[1px] bg-brass transition-transform duration-300 origin-left',
                        isActive ? 'scale-x-100' : 'scale-x-0',
                      ].join(' ')}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center lg:flex">
            <MagneticButton
              to="/franchise"
              variant={useLightText ? 'crema' : 'espresso'}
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
            className="relative z-50 flex h-11 w-11 items-center justify-center lg:hidden"
          >
            <div className="flex w-6 flex-col items-end gap-1.5">
              <span
                className={[
                  'block h-[1.5px] transition-all duration-300',
                  menuOpen
                    ? 'w-6 translate-y-[3.75px] rotate-45 bg-crema'
                    : useLightText
                      ? 'w-6 bg-crema'
                      : 'w-6 bg-espresso',
                ].join(' ')}
              />
              <span
                className={[
                  'block h-[1.5px] transition-all duration-300',
                  menuOpen
                    ? 'w-6 -translate-y-[3.75px] -rotate-45 bg-crema'
                    : useLightText
                      ? 'w-4 bg-brass'
                      : 'w-4 bg-brass',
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
