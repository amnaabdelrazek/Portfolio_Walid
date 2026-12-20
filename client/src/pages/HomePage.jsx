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
  const { officialBanner, careerPreview, albumPreview, spotlight, reach, gateways } = home;

  useEffect(() => {
    document.title = t(home.pageTitle);
  }, [lang, t, home.pageTitle]);

  return (
    <PageTransition>
      {/* Clean, Uncluttered Full-Width Documentary Cover Hero */}
      <section className="relative w-full min-h-[520px] sm:min-h-[580px] lg:min-h-[620px] flex items-center justify-center border-b border-light-outline dark:border-dark-outline bg-dark-background overflow-hidden">
        {/* Full-bleed background image */}
        <motion.div
          initial={{ scale: 1.05, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: EDITORIAL_EASE }}
          className="absolute inset-0"
        >
          <img
            src={IMAGES.archive}
            alt="أرشيف ملفات وكتاب اللواء وليد السيسي — وقد كان"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        {/* Balanced atmospheric overlay */}
        <div className="absolute inset-0 bg-[#14100D]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14100D]/90 via-transparent to-[#14100D]/55" />

        {/* Minimal Centered Cover Content */}
        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center flex flex-col items-center gap-5 sm:gap-6">
          {/* Official Business Management Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1D1713]/75 backdrop-blur-sm border border-dark-primary/45"
          >
            <span
              className="material-symbols-outlined text-dark-primary text-title-md"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              verified
            </span>
            <span className="font-label text-label-sm sm:text-label-lg text-dark-primary">
              {t(officialBanner.kicker)}
            </span>
          </motion.div>

          {/* Main Name Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EDITORIAL_EASE }}
            className="font-display text-[34px] leading-[44px] sm:text-display-lg lg:text-[54px] lg:leading-[66px] font-extrabold text-[#F2E2D9] text-balance"
          >
            {t(home.heading)}
          </motion.h1>

          {/* Concise Single-Line Role Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EDITORIAL_EASE }}
            className="font-title text-body-lg sm:text-title-lg text-[#F2E2D9]/85 max-w-2xl text-pretty"
          >
            {t(home.subtitle)}
          </motion.p>

          {/* Clean Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EDITORIAL_EASE }}
            className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2"
          >
            <MotionLinkButton
              to="/episodes"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg transition-opacity duration-state-change hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary shadow-lg"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                play_circle
              </span>
              <span>{t(home.primaryCta)}</span>
            </MotionLinkButton>

            <MotionLinkButton
              to="/seminars-contact#contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded border border-dark-primary/60 text-[#F2E2D9] bg-[#1D1713]/70 backdrop-blur-sm font-label text-label-lg transition-colors duration-state-change hover:bg-dark-surface-variant hover:border-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                mail
              </span>
              <span>{t(home.secondaryCta)}</span>
            </MotionLinkButton>
          </motion.div>
        </div>
      </section>

      {/* Clean Editorial Metrics Strip */}
      <section className="border-b border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 divide-y sm:divide-y-0 sm:divide-x sm:rtl:divide-x-reverse divide-light-outline dark:divide-dark-outline">
            {home.metrics.map((metric, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center pt-4 sm:pt-0 first:pt-0 gap-1"
              >
                <span className="font-headline text-headline-md sm:text-headline-lg-mobile text-light-primary-ink dark:text-dark-primary-ink tabular-nums">
                  {typeof metric.value === 'string' ? metric.value : t(metric.value)}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t(metric.label)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portrait, Career & Authorship Feature */}
      <section className="py-14 sm:py-16 border-b border-light-outline dark:border-dark-outline bg-light-background dark:bg-dark-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Official Portrait + Book Card */}
          <Reveal className="lg:col-span-5 flex">
            <div className="group w-full rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline overflow-hidden flex flex-col justify-between p-3 gap-4">
              <div className="relative rounded-md overflow-hidden aspect-[4/4.4] bg-dark-surface">
                <img
                  src={IMAGES.portrait}
                  alt="اللواء وليد السيسي — Maj. Gen. Walid El-Sisi"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-dark-background/95 via-dark-background/45 to-transparent" />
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

              <div className="px-2 pb-2 flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
                  {t(careerPreview.bookCard.kicker)} • {t(careerPreview.bookCard.title)}
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {t(careerPreview.bookCard.desc)}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Interview & Career Narrative */}
          <Reveal delay={0.08} className="lg:col-span-7 flex">
            <div className="w-full rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline overflow-hidden flex flex-col justify-between">
              <div className="grid grid-cols-1 sm:grid-cols-12 flex-1">
                <div className="sm:col-span-5 relative min-h-[240px] bg-dark-surface overflow-hidden group">
                  <img
                    src={IMAGES.interview}
                    alt={t(careerPreview.title)}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-background/50 via-transparent to-transparent" />
                </div>

                <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-center gap-3">
                  <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
                    {t(careerPreview.kicker)}
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface text-balance">
                    {t(careerPreview.title)}
                  </h2>
                  <p className="font-body text-body-sm sm:text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {t(careerPreview.summary)}
                  </p>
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
        </div>
      </section>

      {/* Album Preview Strip */}
      <section className="py-14 sm:py-16 border-b border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
                {t(albumPreview.kicker)}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-md text-light-on-surface dark:text-dark-on-surface">
                {t(albumPreview.title)}
              </h2>
            </div>

            <MotionLinkButton
              to="/album"
              className="inline-flex items-center self-start sm:self-auto gap-2 px-5 py-2.5 rounded border border-light-primary dark:border-dark-primary text-light-primary-ink dark:text-dark-primary-ink font-label text-label-lg hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant transition-colors"
            >
              <span className="material-symbols-outlined text-title-md">photo_library</span>
              <span>{t(albumPreview.cta)}</span>
            </MotionLinkButton>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {albumPreview.items.map((item, idx) => (
              <StaggerItem key={idx} className="flex">
                <Link
                  to="/album"
                  className="group w-full rounded-lg bg-light-background dark:bg-dark-background border border-light-outline dark:border-dark-outline overflow-hidden flex flex-col transition-all duration-state-change hover:-translate-y-1 hover:border-light-primary dark:hover:border-dark-primary"
                >
                  <div className="relative aspect-[4/3.2] bg-dark-surface overflow-hidden">
                    <img
                      src={item.src}
                      alt={t(item.label)}
                      loading="lazy"
                      className={`w-full h-full object-cover ${item.position} transition-transform duration-700 ease-out group-hover:scale-105`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-background/60 via-transparent to-transparent" />
                  </div>
                  <div className="p-3.5 text-center font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
                    {t(item.label)}
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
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

          {/* 4-Column Page Gateways */}
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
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
