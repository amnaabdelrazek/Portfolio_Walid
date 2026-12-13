import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { IMAGES, portfolioData } from '../data/portfolioData';
import {
  EDITORIAL_EASE,
  BUTTON_SPRING,
  PageTransition,
  Reveal,
  StaggerContainer,
  StaggerItem,
  MotionLinkButton,
  MotionExternalLink,
} from '../components/MotionPrimitives';

export default function HomePage() {
  const { t, lang } = useApp();
  const { home } = portfolioData;
  const { careerPreview, spotlight, reach, gateways } = home;

  useEffect(() => {
    document.title = t(home.pageTitle);
  }, [lang, t, home.pageTitle]);

  return (
    <PageTransition>
      {/* Editorial Hero Section */}
      <section className="relative border-b border-light-outline dark:border-dark-outline bg-gradient-to-b from-light-surface-variant/60 via-light-background to-light-background dark:from-dark-surface-variant/35 dark:via-dark-background dark:to-dark-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Text Side */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-surface dark:bg-dark-surface border border-light-primary/50 dark:border-dark-primary/50 text-light-primary-ink dark:text-dark-primary-ink font-label text-label-sm">
                  {t(home.badge)}
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08, ease: EDITORIAL_EASE }}
                className="flex flex-col gap-3"
              >
                <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background dark:text-dark-on-background text-balance">
                  {t(home.heading)}
                </h1>
                <p className="font-title text-title-md sm:text-title-lg text-light-primary-ink dark:text-dark-primary-ink">
                  {t(home.subtitle)}
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16, ease: EDITORIAL_EASE }}
                className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty border-s-2 border-light-primary/60 dark:border-dark-primary/60 ps-4"
              >
                {t(home.bio)}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.24, ease: EDITORIAL_EASE }}
                className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1"
              >
                <MotionLinkButton
                  to="/episodes"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-opacity duration-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    play_circle
                  </span>
                  <span>{t(home.primaryCta)}</span>
                </MotionLinkButton>

                <MotionLinkButton
                  to="/biography"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-light-primary dark:border-dark-primary text-light-primary-ink dark:text-dark-primary-ink bg-transparent font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                >
                  <span>{t(home.secondaryCta)}</span>
                </MotionLinkButton>
              </motion.div>

              {/* Editorial Metrics Strip */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.32, ease: EDITORIAL_EASE }}
                className="grid grid-cols-3 gap-3 sm:gap-4 pt-4 border-t border-light-outline dark:border-dark-outline"
              >
                {home.metrics.map((metric, idx) => (
                  <div key={idx} className="flex flex-col">
                    <span className="font-headline text-title-lg sm:text-headline-md text-light-primary-ink dark:text-dark-primary-ink tabular-nums">
                      {typeof metric.value === 'string' ? metric.value : t(metric.value)}
                    </span>
                    <span className="font-body text-label-sm sm:text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {t(metric.label)}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Portrait Side */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EDITORIAL_EASE }}
              className="lg:col-span-5"
            >
              <div className="relative max-w-md mx-auto">
                <div className="group rounded-lg overflow-hidden border-2 border-light-primary/60 dark:border-dark-primary/70 bg-light-surface dark:bg-dark-surface p-2.5">
                  <div className="relative rounded-md overflow-hidden aspect-[4/4.6] bg-dark-surface">
                    <img
                      src={IMAGES.portrait}
                      alt="اللواء وليد السيسي — Maj. Gen. Walid El-Sisi"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-dark-background/90 via-dark-background/40 to-transparent" />
                    <div className="absolute bottom-3 inset-x-3 flex items-center justify-between bg-light-surface/95 dark:bg-dark-surface/95 backdrop-blur-sm border border-light-primary/40 dark:border-dark-primary/40 px-3 py-1.5 rounded">
                      <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
                        {t(home.portraitCaption)}
                      </span>
                      <span
                        className="material-symbols-outlined text-light-primary-ink dark:text-dark-primary-ink text-title-md"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        verified
                      </span>
                    </div>
                  </div>
                </div>

                {/* Stat Card */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.42, ease: EDITORIAL_EASE }}
                  whileHover={{ y: -3 }}
                  className="mt-4 rounded-md bg-light-surface dark:bg-dark-surface border border-light-primary/60 dark:border-dark-primary/70 px-5 py-3.5 flex items-center gap-4 shadow-md"
                >
                  <div className="w-10 h-10 rounded bg-light-surface-variant dark:bg-dark-surface-variant flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-light-primary-ink dark:text-dark-primary-ink text-title-lg">
                      visibility
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-headline text-title-lg text-light-primary-ink dark:text-dark-primary-ink tabular-nums leading-tight">
                      +3.3M
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {t(home.statLabel)}
                    </span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Career, Interview & Authorship Visual Feature */}
      <section className="py-14 sm:py-16 border-b border-light-outline dark:border-dark-outline bg-light-background dark:bg-dark-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interview & Career Narrative */}
          <Reveal className="lg:col-span-7 flex">
            <div className="w-full rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline overflow-hidden flex flex-col justify-between">
              <div className="grid grid-cols-1 sm:grid-cols-12">
                <div className="sm:col-span-5 relative min-h-[220px] bg-dark-surface overflow-hidden group">
                  <img
                    src={IMAGES.interview}
                    alt={t(careerPreview.title)}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-background/50 via-transparent to-transparent" />
                </div>

                <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
                      {t(careerPreview.kicker)}
                    </span>
                    <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface text-balance">
                      {t(careerPreview.title)}
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                      {t(careerPreview.summary)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-4 border-t border-light-outline dark:border-dark-outline bg-light-surface-variant/30 dark:bg-dark-background/40 flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {careerPreview.highlights.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline"
                    >
                      <span className="material-symbols-outlined text-light-primary-ink dark:text-dark-primary-ink text-title-md shrink-0 mt-0.5">
                        {item.icon}
                      </span>
                      <span className="font-body text-label-sm text-light-on-surface dark:text-dark-on-surface leading-snug">
                        {t(item.label)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end">
                  <MotionLinkButton
                    to="/biography"
                    className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary-ink dark:text-dark-primary-ink hover:opacity-80"
                  >
                    <span>{t(careerPreview.cta)}</span>
                    <span className="material-symbols-outlined text-title-md">arrow_forward</span>
                  </MotionLinkButton>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Book & Archive Visual Card */}
          <Reveal delay={0.1} className="lg:col-span-5 flex">
            <div className="group w-full rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline overflow-hidden flex flex-col justify-between">
              <div className="relative aspect-[16/10] bg-dark-surface overflow-hidden">
                <img
                  src={IMAGES.archive}
                  alt={t(careerPreview.bookCard.title)}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-background/85 via-dark-background/30 to-transparent" />
                <div className="absolute bottom-4 inset-x-5 flex flex-col gap-1">
                  <span className="font-label text-label-sm text-dark-primary">
                    {t(careerPreview.bookCard.kicker)}
                  </span>
                  <h3 className="font-headline text-headline-md text-dark-on-background">
                    {t(careerPreview.bookCard.title)}
                  </h3>
                </div>
              </div>
              <div className="p-6 flex flex-col gap-2">
                <span className="font-title text-title-md text-light-primary-ink dark:text-dark-primary-ink">
                  {t(careerPreview.bookCard.subtitle)}
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {t(careerPreview.bookCard.desc)}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Creative Bento Hub: Documentary Spotlight & Reach */}
      <section className="py-14 sm:py-16 border-b border-light-outline dark:border-dark-outline bg-light-surface-variant/50 dark:bg-dark-surface/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Featured Documentary Card */}
            <Reveal className="lg:col-span-7 flex">
              <MotionExternalLink
                href={spotlight.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-full rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline overflow-hidden grid grid-cols-1 sm:grid-cols-12 transition-colors duration-state-change hover:border-light-primary dark:hover:border-dark-primary"
              >
                <div className="sm:col-span-5 relative aspect-video sm:aspect-auto bg-dark-surface overflow-hidden">
                  <img
                    src={spotlight.thumb}
                    alt={t(spotlight.title)}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-dark-background/25 group-hover:bg-dark-background/15 transition-colors" />
                  <span
                    className="absolute bottom-3 end-3 px-2 py-0.5 rounded-sm bg-crimson text-on-crimson font-label text-label-sm tabular-nums"
                    dir="ltr"
                  >
                    {spotlight.duration}
                  </span>
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-2">
                    <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
                      {t(spotlight.kicker)}
                    </span>
                    <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                      {t(spotlight.title)}
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                      {t(spotlight.desc)}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-light-outline dark:border-dark-outline">
                    <span className="font-label text-label-lg text-light-primary-ink dark:text-dark-primary-ink">
                      {t(spotlight.cta)}
                    </span>
                    <span className="material-symbols-outlined text-light-primary-ink dark:text-dark-primary-ink text-title-md transition-transform duration-state-change group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">
                      open_in_new
                    </span>
                  </div>
                </div>
              </MotionExternalLink>
            </Reveal>

            {/* Digital Reach Summary Bento */}
            <Reveal delay={0.1} className="lg:col-span-5 flex">
              <div className="w-full rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline p-6 flex flex-col justify-between gap-5">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
                    {t(reach.kicker)}
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile text-light-on-surface dark:text-dark-on-surface tabular-nums">
                    {reach.total}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {t(reach.sub)}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {portfolioData.episodes.platforms.map((platform) => (
                    <motion.a
                      key={platform.id}
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2, scale: 1.02 }}
                      whileTap={{ scale: 0.97 }}
                      transition={BUTTON_SPRING}
                      className="p-3 rounded bg-light-surface-variant dark:bg-dark-background border border-light-outline dark:border-dark-outline hover:border-light-primary dark:hover:border-dark-primary flex items-center justify-between transition-colors duration-state-change"
                    >
                      <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {platform.shortName}
                      </span>
                      <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                        {platform.followers}
                      </span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* 3-Column Page Gateways */}
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {gateways.map((gate) => (
              <StaggerItem key={gate.path} className="flex">
                <Link
                  to={gate.path}
                  className="group w-full h-full rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline p-6 flex flex-col justify-between gap-4 transition-all duration-state-change hover:-translate-y-1 hover:border-light-primary dark:hover:border-dark-primary"
                >
                  <div className="flex flex-col gap-3">
                    <div className="w-10 h-10 rounded bg-light-surface-variant dark:bg-dark-surface-variant flex items-center justify-center transition-transform duration-state-change group-hover:scale-105">
                      <span className="material-symbols-outlined text-light-primary-ink dark:text-dark-primary-ink text-title-lg">
                        {gate.icon}
                      </span>
                    </div>
                    <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                      {t(gate.title)}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {t(gate.desc)}
                    </p>
                  </div>
                  <span className="font-label text-label-lg text-light-primary-ink dark:text-dark-primary-ink inline-flex items-center gap-1 transition-transform duration-state-change group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                    {t(gate.cta)}
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </PageTransition>
  );
}
