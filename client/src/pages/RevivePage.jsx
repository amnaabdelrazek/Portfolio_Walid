import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import {
  EDITORIAL_EASE,
  PageTransition,
  Reveal,
  MotionExternalLink,
} from '../components/MotionPrimitives';

export default function RevivePage() {
  const { t } = useApp();
  const { revive } = portfolioData;

  useEffect(() => {
    document.title = t(revive.pageTitle);
  }, [t, revive.pageTitle]);

  return (
    <PageTransition>
      {/* Page Header */}
      <section className="border-b border-light-outline dark:border-dark-outline bg-light-surface-variant/40 dark:bg-dark-surface/40 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-3">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink"
          >
            {t(revive.kicker)}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.06, ease: EDITORIAL_EASE }}
            className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background dark:text-dark-on-background"
          >
            {t(revive.title)}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.12, ease: EDITORIAL_EASE }}
            className="font-title text-title-md sm:text-title-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose"
          >
            {t(revive.lead)}
          </motion.p>
        </div>
      </section>

      {/* Featured Revive Session Excerpt (1-Minute Clip + Link to Revive Website) */}
      <section className="py-14 sm:py-16 bg-light-background dark:bg-dark-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <Reveal>
            <div className="rounded-xl bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-sm">
              {/* Video Player */}
              <div className="lg:col-span-6 bg-[#0D0A08] flex items-center justify-center relative">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  src={revive.videoSrc}
                  className="w-full h-full max-h-[540px] object-contain bg-[#0D0A08]"
                >
                  متصفحك لا يدعم تشغيل الفيديو.
                </video>
              </div>

              {/* Session Description & Official Revive Link */}
              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <div className="inline-flex self-start items-center gap-2 px-3 py-1 rounded-full bg-light-surface-variant dark:bg-dark-surface-variant border border-light-primary/40 dark:border-dark-primary/40">
                    <span className="material-symbols-outlined text-light-primary-ink dark:text-dark-primary-ink text-[18px]">
                      play_circle
                    </span>
                    <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
                      {t(revive.clipBadge)}
                    </span>
                  </div>

                  <h2 className="font-headline text-headline-md sm:text-headline-lg-mobile text-light-on-surface dark:text-dark-on-surface">
                    {t(revive.clipTitle)}
                  </h2>

                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed text-pretty">
                    {t(revive.clipDesc)}
                  </p>

                  <ul className="flex flex-col gap-2.5 pt-1">
                    {revive.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 font-body text-body-sm sm:text-body-md text-light-on-surface dark:text-dark-on-surface"
                      >
                        <span
                          className="material-symbols-outlined text-light-primary-ink dark:text-dark-primary-ink text-title-md shrink-0 mt-0.5"
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span className="leading-relaxed">{t(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-light-outline dark:border-dark-outline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
                      {t(revive.websiteLabel)}
                    </span>
                    <span
                      dir="ltr"
                      className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-start"
                    >
                      reviveeg.com
                    </span>
                  </div>

                  <MotionExternalLink
                    href={revive.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity shrink-0"
                  >
                    <span>{t(revive.websiteCta)}</span>
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      open_in_new
                    </span>
                  </MotionExternalLink>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
