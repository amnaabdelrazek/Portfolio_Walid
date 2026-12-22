import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import { BUTTON_SPRING } from './MotionPrimitives';

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="border-t border-light-outline dark:border-dark-outline bg-light-background dark:bg-dark-background py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-headline text-title-lg text-light-on-background dark:text-dark-on-background">
              {t(portfolioData.brand.title)}
            </span>
            <span className="font-body text-body-sm text-light-primary-ink dark:text-dark-primary-ink">
              {t(portfolioData.brand.subtitle)}
            </span>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-5">
            {portfolioData.nav.links.map((item) => (
              <Link
                key={item.key}
                to={item.path}
                className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary-ink dark:hover:text-dark-primary-ink transition-colors duration-state-change"
              >
                {t(item.label)}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {portfolioData.episodes.platforms.map((platform) => (
              <motion.a
                key={platform.id}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={platform.shortName}
                whileHover={{ y: -2, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                transition={BUTTON_SPRING}
                className="w-9 h-9 rounded border border-light-outline dark:border-dark-outline flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:border-light-primary dark:hover:border-dark-primary hover:text-light-primary-ink dark:hover:text-dark-primary-ink transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md">{platform.icon}</span>
              </motion.a>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-light-outline dark:border-dark-outline flex flex-wrap items-center justify-between gap-4">
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {t(portfolioData.footer.copyright)}
          </p>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary-ink dark:hover:text-dark-primary-ink transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              admin_panel_settings
            </span>
            <span>{t(portfolioData.footer.adminLink)}</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
