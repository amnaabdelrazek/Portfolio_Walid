import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import { BUTTON_SPRING, EDITORIAL_EASE, MotionLinkButton } from './MotionPrimitives';

export default function Navbar() {
  const { theme, lang, toggleTheme, toggleLang, t } = useApp();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b border-light-outline dark:border-dark-outline transition-all duration-surface-enter ${
        scrolled
          ? 'bg-light-background/90 dark:bg-dark-background/90 backdrop-blur-md shadow-sm'
          : 'bg-light-background/95 dark:bg-dark-background/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-3 shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
        >
          <motion.div
            whileHover={{ rotate: [0, -6, 6, 0], scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="w-10 h-10 rounded bg-light-secondary dark:bg-dark-secondary border border-light-primary dark:border-dark-primary flex items-center justify-center shrink-0"
          >
            <span
              className="material-symbols-outlined text-light-on-secondary dark:text-dark-primary text-title-lg"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              local_police
            </span>
          </motion.div>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface leading-tight group-hover:text-light-primary-ink dark:group-hover:text-dark-primary-ink transition-colors duration-state-change">
              {t(portfolioData.brand.title)}
            </span>
            <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
              {t(portfolioData.brand.subtitle)}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {portfolioData.nav.links.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.key}
                to={item.path}
                className={`relative py-2 font-label text-label-lg transition-colors duration-state-change ${
                  active
                    ? 'text-light-primary-ink dark:text-dark-primary-ink'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary-ink dark:hover:text-dark-primary-ink'
                }`}
              >
                {t(item.label)}
                {active && (
                  <motion.span
                    layoutId="active-nav-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-light-primary dark:bg-dark-primary"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Theme Toggle */}
          <motion.button
            type="button"
            onClick={toggleTheme}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            transition={BUTTON_SPRING}
            aria-label="Toggle Dark/Light Theme"
            className="inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change hover:border-light-primary dark:hover:border-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -60, opacity: 0, scale: 0.6 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 60, opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.18 }}
                className="material-symbols-outlined text-title-md"
              >
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          {/* Language Switcher */}
          <motion.button
            type="button"
            onClick={toggleLang}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.93 }}
            transition={BUTTON_SPRING}
            aria-label="Switch Language"
            className="inline-flex items-center justify-center h-10 px-4 min-w-[54px] rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-label text-label-lg transition-colors duration-state-change hover:border-light-primary dark:hover:border-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={lang}
                initial={{ y: 6, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -6, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {lang === 'ar' ? 'EN' : 'عربي'}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          {/* Direct Contact CTA */}
          <MotionLinkButton
            to="/seminars-contact#contact"
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2 rounded border border-light-primary dark:border-dark-primary text-light-primary-ink dark:text-dark-primary-ink bg-transparent font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
          >
            <span>{t(portfolioData.nav.cta)}</span>
          </MotionLinkButton>

          {/* Mobile Menu Button */}
          <motion.button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            whileTap={{ scale: 0.92 }}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-drawer"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface"
          >
            <span className="material-symbols-outlined text-title-md">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </motion.button>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
            className="overflow-hidden lg:hidden border-t border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface"
          >
            <nav aria-label="Mobile Navigation" className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1.5">
              {portfolioData.nav.links.map((item, idx) => {
                const active = isActive(item.path);
                return (
                  <motion.div
                    key={item.key}
                    initial={{ opacity: 0, x: lang === 'ar' ? 12 : -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.22 }}
                  >
                    <Link
                      to={item.path}
                      className={`flex items-center justify-between px-3 py-2.5 rounded font-label text-label-lg transition-colors ${
                        active
                          ? 'bg-light-surface-variant dark:bg-dark-surface-variant text-light-primary-ink dark:text-dark-primary-ink'
                          : 'text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-variant/60 dark:hover:bg-dark-surface-variant/60'
                      }`}
                    >
                      <span>{t(item.label)}</span>
                      {active && (
                        <span className="w-2 h-2 rounded-full bg-light-primary dark:bg-dark-primary" />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
              <Link
                to="/seminars-contact#contact"
                className="sm:hidden mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg"
              >
                {t(portfolioData.nav.cta)}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
