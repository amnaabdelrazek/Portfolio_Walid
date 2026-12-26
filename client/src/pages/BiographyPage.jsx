import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import {
  EDITORIAL_EASE,
  PageTransition,
  Reveal,
  StaggerContainer,
  StaggerItem,
  MotionExternalLink,
} from '../components/MotionPrimitives';

function ExpandableStoryBlock({ isOpen, onToggle, moreText, readMoreLabel, readLessLabel }) {
  return (
    <div className="mt-auto pt-2 flex flex-col gap-3">
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="overflow-hidden"
          >
            <p className="pt-3 border-t border-light-outline dark:border-dark-outline font-body text-body-sm text-light-on-surface dark:text-dark-on-surface leading-relaxed text-pretty">
              {moreText}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="inline-flex items-center self-start gap-1.5 font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded"
      >
        <span>{isOpen ? readLessLabel : readMoreLabel}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="material-symbols-outlined text-title-md"
        >
          expand_more
        </motion.span>
      </button>
    </div>
  );
}

export default function BiographyPage() {
  const { t, lang } = useApp();
  const { biography } = portfolioData;
  const [expandedCards, setExpandedCards] = useState({});

  useEffect(() => {
    document.title = t(biography.pageTitle);
  }, [lang, t, biography.pageTitle]);

  const toggleCard = (id) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const readMoreLabel = t(biography.readMore);
  const readLessLabel = t(biography.readLess);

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

      {/* 3 Core Career Divs: Police Career • Podcast Influencer • Authorship & TV */}
      <section className="py-14 sm:py-16 border-b border-light-outline dark:border-dark-outline bg-light-background dark:bg-dark-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <Reveal>
            <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
              {t(biography.tracksKicker)}
            </span>
          </Reveal>

          <div className="flex flex-col gap-8">
            {biography.careerTracks.map((track, idx) => {
              const cardId = `track-${track.id}`;
              const reverseOnDesktop = idx % 2 === 1;
              return (
                <Reveal key={track.id} delay={idx * 0.06}>
                  <div className="group rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline overflow-hidden grid grid-cols-1 lg:grid-cols-12 lg:min-h-[460px] transition-colors duration-state-change hover:border-light-primary/70 dark:hover:border-dark-primary/70">
                    <div
                      className={`lg:col-span-5 relative h-[260px] sm:h-[320px] lg:h-full bg-dark-surface overflow-hidden ${
                        reverseOnDesktop ? 'lg:order-2' : ''
                      }`}
                    >
                      <img
                        src={track.image}
                        alt={t(track.title)}
                        className={`absolute inset-0 w-full h-full object-cover ${track.position || 'object-top'} transition-transform duration-700 ease-out group-hover:scale-105`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-background/70 via-transparent to-transparent" />
                      <div className="absolute bottom-3 start-3 inline-flex items-center gap-1.5 px-3 py-1 rounded bg-light-surface/95 dark:bg-dark-surface/95 border border-light-primary/40 dark:border-dark-primary/40">
                        <span className="material-symbols-outlined text-light-primary-ink dark:text-dark-primary-ink text-title-md">
                          {track.icon}
                        </span>
                        <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
                          {t(track.badge)}
                        </span>
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-4 ${
                        reverseOnDesktop ? 'lg:order-1' : ''
                      }`}
                    >
                      <div className="flex flex-col gap-4">
                        <h3 className="font-headline text-[26px] leading-[36px] sm:text-headline-lg font-extrabold text-light-on-surface dark:text-dark-on-surface">
                          {t(track.title)}
                        </h3>
                        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed text-pretty">
                          {t(track.desc)}
                        </p>
                        {Array.isArray(track.points) && track.points.length > 0 && (
                          <ul className="flex flex-col gap-2.5 pt-1">
                            {track.points.map((pt, pIdx) => (
                              <li
                                key={pIdx}
                                className="flex items-start gap-2.5 font-body text-body-sm sm:text-body-md text-light-on-surface dark:text-dark-on-surface"
                              >
                                <span
                                  className="material-symbols-outlined text-light-primary-ink dark:text-dark-primary-ink text-title-md shrink-0 mt-0.5"
                                  aria-hidden="true"
                                >
                                  check_circle
                                </span>
                                <span className="leading-relaxed text-pretty">{t(pt)}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                      {track.more && (
                        <ExpandableStoryBlock
                          isOpen={Boolean(expandedCards[cardId])}
                          onToggle={() => toggleCard(cardId)}
                          moreText={t(track.more)}
                          readMoreLabel={readMoreLabel}
                          readLessLabel={readLessLabel}
                        />
                      )}
                      {track.url && (
                        <div className="pt-3 border-t border-light-outline dark:border-dark-outline flex flex-wrap items-center justify-start">
                          <MotionExternalLink
                            href={track.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-light-primary dark:border-dark-primary text-light-primary-ink dark:text-dark-primary-ink bg-light-surface-variant/40 dark:bg-dark-background font-label text-label-sm sm:text-label-lg hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant transition-colors"
                          >
                            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                              {track.ctaIcon || 'play_circle'}
                            </span>
                            <span>{t(track.ctaLabel)}</span>
                            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                              open_in_new
                            </span>
                          </MotionExternalLink>
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Storytelling Themes in Waqad Kan (Compact size at rest + Read More) */}
      <section className="py-14 sm:py-16 border-b border-light-outline dark:border-dark-outline bg-light-surface-variant/35 dark:bg-dark-surface/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-2 mb-10">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-background dark:text-dark-on-background">
              {t(biography.storyPillarsTitle)}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t(biography.storyPillarsSubtitle)}
            </p>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {biography.storyPillars.map((pillar, idx) => {
              const cardId = `pillar-${idx}`;
              return (
                <StaggerItem key={cardId}>
                  <article className="group w-full rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline overflow-hidden flex flex-col transition-all duration-state-change hover:-translate-y-1 hover:border-light-primary/70 dark:hover:border-dark-primary/70">
                    <div className="relative aspect-[16/10] bg-dark-surface overflow-hidden">
                      <img
                        src={pillar.image}
                        alt={t(pillar.title)}
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-background/70 via-transparent to-transparent" />
                      <div className="absolute bottom-3 start-3 w-9 h-9 rounded bg-light-surface/90 dark:bg-dark-surface/90 border border-light-primary/40 dark:border-dark-primary/40 flex items-center justify-center">
                        <span className="material-symbols-outlined text-light-primary-ink dark:text-dark-primary-ink text-title-md">
                          {pillar.icon}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col gap-2.5 flex-1 min-h-[210px]">
                      <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                        {t(pillar.title)}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                        {t(pillar.desc)}
                      </p>
                      {pillar.more && (
                        <ExpandableStoryBlock
                          isOpen={Boolean(expandedCards[cardId])}
                          onToggle={() => toggleCard(cardId)}
                          moreText={t(pillar.more)}
                          readMoreLabel={readMoreLabel}
                          readLessLabel={readLessLabel}
                        />
                      )}
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Career & Media Photo Gallery */}
      <section className="py-14 sm:py-16 border-b border-light-outline dark:border-dark-outline bg-light-background dark:bg-dark-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-2 mb-10">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-background dark:text-dark-on-background">
              {t(biography.galleryTitle)}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t(biography.gallerySubtitle)}
            </p>
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-stretch">
            {biography.gallery.map((photo, idx) => (
              <StaggerItem key={idx} className="flex">
                <figure className="group w-full rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline overflow-hidden flex flex-col justify-between transition-all duration-state-change hover:-translate-y-1 hover:border-light-primary/70 dark:hover:border-dark-primary/70">
                  <div className="relative aspect-[4/4.5] bg-dark-surface overflow-hidden">
                    <img
                      src={photo.src}
                      alt={t(photo.caption)}
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-background/55 via-transparent to-transparent" />
                  </div>
                  <figcaption className="p-3.5 font-label text-label-sm text-light-on-surface dark:text-dark-on-surface text-center leading-snug">
                    {t(photo.caption)}
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Career Timeline (Compact size at rest + Read More) */}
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
            {biography.timeline.map((milestone, idx) => {
              const cardId = `timeline-${idx}`;
              return (
                <StaggerItem key={cardId}>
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
                    {milestone.more && (
                      <ExpandableStoryBlock
                        isOpen={Boolean(expandedCards[cardId])}
                        onToggle={() => toggleCard(cardId)}
                        moreText={t(milestone.more)}
                        readMoreLabel={readMoreLabel}
                        readLessLabel={readLessLabel}
                      />
                    )}
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>
    </PageTransition>
  );
}
