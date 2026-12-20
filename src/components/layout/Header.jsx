import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../data/landing';
import { useScrolled } from '../../hooks/useScrolled';
import { BrandLogo } from '../ui/BrandLogo';
import { Button } from '../ui/Button';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled(18);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Close mobile menu on Escape key and lock background scroll when open
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 border-b ${
        scrolled || menuOpen
          ? 'bg-ivory/96 backdrop-blur-sm border-rule'
          : 'bg-ivory border-rule/75'
      }`}
    >
      <div className="container-editorial flex h-[72px] items-center justify-between gap-6">
        <Link
          to="/"
          className="shrink-0 focus-visible:outline-offset-4"
          aria-label="StudyAlign home"
        >
          <BrandLogo theme="light" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-[0.875rem] font-semibold transition-colors duration-200 whitespace-nowrap ${
                  isActive
                    ? 'text-indigo'
                    : 'text-charcoal/80 hover:text-indigo'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-[2px] h-[1.5px] bg-indigo transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <Button to="/courses?mode=evaluate" variant="primary" size="sm">
            <span>Find My Fit</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-gold transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Button>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-[2px] border border-rule text-aubergine hover:bg-ivory-warm transition-colors"
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile navigation drawer with tap-to-close backdrop */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
              className="lg:hidden absolute left-0 right-0 top-[72px] h-[calc(100vh-72px)] bg-plum/40"
            />
            <motion.div
              key="mobile-drawer"
              id="mobile-navigation"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden absolute left-0 right-0 top-[72px] bg-ivory border-b border-rule shadow-[0_18px_36px_-24px_rgba(33,28,53,0.32)]"
            >
              <nav aria-label="Mobile" className="container-editorial py-6 flex flex-col">
                <div className="divide-y divide-rule/80">
                  {NAV_LINKS.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `flex items-center justify-between py-4 text-[1.02rem] font-display font-semibold tracking-[-0.015em] transition-colors ${
                          isActive ? 'text-indigo' : 'text-aubergine hover:text-indigo'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{item.label}</span>
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isActive ? 'bg-indigo' : 'bg-transparent'
                            }`}
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </NavLink>
                  ))}
                </div>

                <div className="pt-6 border-t border-rule/80 flex flex-col gap-3">
                  <Button to="/courses?mode=evaluate" variant="primary" size="lg" className="w-full justify-between">
                    <span>Find My Fit</span>
                    <ArrowUpRight className="h-4 w-4 text-gold" aria-hidden="true" />
                  </Button>
                  <p className="text-[0.75rem] text-ink-muted text-center">
                    Discover your future. Find your fit.
                  </p>
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
