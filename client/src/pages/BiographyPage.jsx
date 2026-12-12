import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import {
  EDITORIAL_EASE,
  PageTransition,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';

export default function BiographyPage() {
  const { t, lang } = useApp();
  const { biography } = portfolioData;

  useEffect(() => {
    document.title = t(biography.pageTitle);
  }, [lang, t, biography.pageTitle]);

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
            {t(biography.kicker)}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.06, ease: EDITORIAL_EASE }}
            className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background dark:text-dark-on-background"
          >
            {t(biography.title)}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.12, ease: EDITORIAL_EASE }}
            className="font-title text-title-md sm:text-title-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose"
          >
            {t(biography.lead)}
          </motion.p>
        </div>
      </section>

      {/* Biography & Core Pillars */}
      <section className="py-14 sm:py-16 border-b border-light-outline dark:border-dark-outline bg-light-background dark:bg-dark-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-5 flex flex-col gap-6">
            <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
              {t(biography.text)}
            </p>

            <blockquote className="p-6 rounded-md bg-light-surface dark:bg-dark-surface border border-light-primary/40 dark:border-dark-primary/40 flex flex-col gap-2">
              <span className="material-symbols-outlined text-light-primary-ink dark:text-dark-primary-ink text-headline-md">
                format_quote
              </span>
              <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface text-pretty">
                {t(biography.quote)}
              </p>
            </blockquote>
          </Reveal>

          <StaggerContainer className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
            {biography.pillars.map((pillar, idx) => (
              <StaggerItem key={idx} className="flex">
                <article className="w-full h-full rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline p-6 flex flex-col gap-3 transition-all duration-state-change hover:-translate-y-0.5 hover:border-light-primary/60 dark:hover:border-dark-primary/60">
                  <div className="w-10 h-10 rounded bg-light-surface-variant dark:bg-dark-surface-variant flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-light-primary-ink dark:text-dark-primary-ink text-title-lg">
                      {pillar.icon}
                    </span>
                  </div>
                  <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                    {t(pillar.title)}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {t(pillar.desc)}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Career Timeline */}
      <section className="py-14 sm:py-16 bg-light-surface-variant/40 dark:bg-dark-surface/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-background dark:text-dark-on-background mb-10">
              {t(biography.timelineTitle)}
            </h2>
          </Reveal>

          <StaggerContainer
            staggerDelay={0.1}
            className="relative border-s-2 border-light-primary/40 dark:border-dark-primary/40 ps-6 sm:ps-8 flex flex-col gap-8"
          >
            {biography.timeline.map((milestone, idx) => (
              <StaggerItem key={idx}>
                <div className="relative flex flex-col gap-1.5 rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline p-6 transition-all duration-state-change hover:-translate-y-0.5 hover:border-light-primary/60 dark:hover:border-dark-primary/60">
                  <span className="absolute -start-[32px] sm:-start-[40px] top-7 w-3.5 h-3.5 rounded-full bg-light-primary dark:bg-dark-primary ring-4 ring-light-background dark:ring-dark-background" />
                  <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
                    {t(milestone.period)}
                  </span>
                  <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                    {t(milestone.title)}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
                    {t(milestone.desc)}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </PageTransition>
  );
}
