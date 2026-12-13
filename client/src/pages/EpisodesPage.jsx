import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { IMAGES, portfolioData } from '../data/portfolioData';
import {
  EDITORIAL_EASE,
  BUTTON_SPRING,
  PageTransition,
  Reveal,
  StaggerContainer,
  StaggerItem,
  MotionExternalLink,
} from '../components/MotionPrimitives';

export default function EpisodesPage() {
  const { t, lang } = useApp();
  const { episodes } = portfolioData;
  const [activeTab, setActiveTab] = useState('latest');

  useEffect(() => {
    document.title = t(episodes.pageTitle);
  }, [lang, t, episodes.pageTitle]);

  const filteredVideos = episodes.videos.filter((v) => v.category === activeTab);
  const hasLead = filteredVideos.length === 4;
  const leadVideo = hasLead ? filteredVideos[0] : null;
  const gridVideos = hasLead ? filteredVideos.slice(1) : filteredVideos;

  return (
    <PageTransition>
      {/* YouTube Videos Showcase */}
      <section className="py-12 sm:py-14 border-b border-light-outline dark:border-dark-outline bg-light-background dark:bg-dark-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <div className="flex flex-col gap-2">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink"
              >
                {t(episodes.kicker)}
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.06, ease: EDITORIAL_EASE }}
                className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background dark:text-dark-on-background"
              >
                {t(episodes.title)}
              </motion.h1>
            </div>

            {/* Animated Tabs */}
            <div
              role="tablist"
              aria-label="Episode collections"
              className="inline-flex self-start md:self-auto items-center gap-1 p-1 rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline"
            >
              {['latest', 'popular'].map((tabKey) => {
                const selected = activeTab === tabKey;
                return (
                  <button
                    key={tabKey}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="videos-grid"
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveTab(tabKey)}
                    className={`relative px-4 py-2 rounded font-label text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
                      selected
                        ? 'text-light-on-primary dark:text-dark-on-primary'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="episodes-active-tab"
                        transition={BUTTON_SPRING}
                        className="absolute inset-0 rounded bg-light-primary dark:bg-dark-primary"
                      />
                    )}
                    <span className="relative z-10">{t(episodes.tabs[tabKey])}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Documentary Archive Banner */}
          <Reveal className="mb-10">
            <div className="rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-4 relative min-h-[180px] bg-dark-surface overflow-hidden">
                <img
                  src={IMAGES.archive}
                  alt={t(episodes.archiveBanner.title)}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-background/60 via-transparent to-transparent" />
              </div>
              <div className="lg:col-span-8 p-6 flex flex-col justify-center gap-2">
                <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
                  {t(episodes.archiveBanner.kicker)}
                </span>
                <h2 className="font-headline text-title-lg sm:text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  {t(episodes.archiveBanner.title)}
                </h2>
                <p className="font-body text-body-sm sm:text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {t(episodes.archiveBanner.desc)}
                </p>
              </div>
            </div>
          </Reveal>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              id="videos-grid"
              role="tabpanel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
            >
              {leadVideo && (
                <MotionExternalLink
                  href={leadVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group md:col-span-2 lg:col-span-3 rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-colors duration-state-change hover:border-light-primary dark:hover:border-dark-primary"
                >
                  <div className="lg:col-span-6 relative aspect-video lg:aspect-auto bg-dark-surface overflow-hidden">
                    <img
                      src={leadVideo.thumb}
                      alt={t(leadVideo.title)}
                      className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-dark-background/30 group-hover:bg-dark-background/20 transition-colors" />
                    <span
                      className="absolute bottom-3 end-3 px-2.5 py-1 rounded-sm bg-crimson text-on-crimson font-label text-label-sm tabular-nums"
                      dir="ltr"
                    >
                      {leadVideo.duration}
                    </span>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-dark-background/85 border border-dark-primary flex items-center justify-center text-dark-primary transition-transform duration-300 group-hover:scale-110">
                        <span
                          className="material-symbols-outlined text-headline-lg"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          play_arrow
                        </span>
                      </span>
                    </div>
                  </div>
                  <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2 text-light-primary-ink dark:text-dark-primary-ink">
                        <span className="font-label text-label-sm tabular-nums">{leadVideo.views}</span>
                        <span className="font-label text-label-sm">{t(leadVideo.date)}</span>
                      </div>
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface text-balance">
                        {t(leadVideo.title)}
                      </h2>
                      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                        {t(leadVideo.desc)}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-light-outline dark:border-dark-outline flex items-center justify-between gap-2">
                      <span className="font-label text-label-lg text-light-primary-ink dark:text-dark-primary-ink">
                        {t(episodes.watchLabel)}
                      </span>
                      <span
                        className="material-symbols-outlined text-light-primary-ink dark:text-dark-primary-ink text-title-md transition-transform duration-state-change group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      >
                        open_in_new
                      </span>
                    </div>
                  </div>
                </MotionExternalLink>
              )}

              {gridVideos.map((v, idx) => (
                <motion.div
                  key={v.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.06, ease: EDITORIAL_EASE }}
                  className="flex"
                >
                  <MotionExternalLink
                    href={v.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-full h-full rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline overflow-hidden flex flex-col justify-between transition-colors duration-state-change hover:border-light-primary dark:hover:border-dark-primary"
                  >
                    <div>
                      <div className="relative aspect-video bg-dark-surface overflow-hidden">
                        <img
                          src={v.thumb}
                          alt={t(v.title)}
                          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-dark-background/35 group-hover:bg-dark-background/20 transition-colors" />
                        <span
                          className="absolute bottom-3 end-3 px-2 py-0.5 rounded-sm bg-crimson text-on-crimson font-label text-label-sm tabular-nums"
                          dir="ltr"
                        >
                          {v.duration}
                        </span>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="w-12 h-12 rounded-full bg-dark-background/80 border border-dark-primary flex items-center justify-center text-dark-primary transition-transform duration-300 group-hover:scale-110">
                            <span
                              className="material-symbols-outlined text-headline-md"
                              style={{ fontVariationSettings: "'FILL' 1" }}
                            >
                              play_arrow
                            </span>
                          </span>
                        </div>
                      </div>
                      <div className="p-5 flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-2 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          <span className="font-label text-label-sm tabular-nums">{v.views}</span>
                          <span className="font-label text-label-sm">{t(v.date)}</span>
                        </div>
                        <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                          {t(v.title)}
                        </h2>
                        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2 text-pretty">
                          {t(v.desc)}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 py-3.5 border-t border-light-outline dark:border-dark-outline flex items-center justify-between gap-2">
                      <span className="font-label text-label-lg text-light-primary-ink dark:text-dark-primary-ink">
                        {t(episodes.watchLabel)}
                      </span>
                      <span
                        className="material-symbols-outlined text-light-primary-ink dark:text-dark-primary-ink text-title-md transition-transform duration-state-change group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      >
                        open_in_new
                      </span>
                    </div>
                  </MotionExternalLink>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          <Reveal className="mt-10 flex justify-center">
            <MotionExternalLink
              href="https://www.youtube.com/@walidelsisiofficial"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded border border-light-primary dark:border-dark-primary text-light-primary-ink dark:text-dark-primary-ink bg-light-surface dark:bg-dark-surface font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                smart_display
              </span>
              <span>{t(episodes.channelCta)}</span>
            </MotionExternalLink>
          </Reveal>
        </div>
      </section>

      {/* Official Social Platforms & Followers */}
      <section className="py-14 sm:py-16 bg-light-surface-variant/50 dark:bg-dark-surface/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-2 mb-10">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-background dark:text-dark-on-background">
              {t(episodes.platformsTitle)}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t(episodes.platformsSummary)}
            </p>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {episodes.platforms.map((item) => (
              <StaggerItem key={item.id} className="flex">
                <MotionExternalLink
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full h-full rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline p-6 flex flex-col justify-between gap-5 transition-colors duration-state-change hover:border-light-primary dark:hover:border-dark-primary"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-light-surface-variant dark:bg-dark-surface-variant flex items-center justify-center shrink-0 transition-transform duration-state-change group-hover:scale-105">
                        <span className="material-symbols-outlined text-light-primary-ink dark:text-dark-primary-ink text-title-lg">
                          {item.icon}
                        </span>
                      </div>
                      <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                        {t(item.name)}
                      </span>
                    </div>
                    <span
                      className="material-symbols-outlined text-light-on-surface-variant dark:text-dark-on-surface-variant text-title-md"
                      aria-hidden="true"
                    >
                      open_in_new
                    </span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      {item.followers}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {t(item.label)}
                    </span>
                  </div>

                  <div className="pt-3 border-t border-light-outline dark:border-dark-outline flex items-center justify-between gap-2">
                    <span
                      className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                      dir="ltr"
                    >
                      {item.handle}
                    </span>
                    <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
                      {t(episodes.externalIndicator)}
                    </span>
                  </div>
                </MotionExternalLink>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </PageTransition>
  );
}
