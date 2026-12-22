import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import {
  EDITORIAL_EASE,
  BUTTON_SPRING,
  Reveal,
  MotionButton,
} from './MotionPrimitives';

const DEFAULT_LINK_LABEL = {
  ar: 'فتح الرابط',
  en: 'Open Link',
};

export default function VisualChronicleSection() {
  const { t, lang } = useApp();
  const { album } = portfolioData;
  const [config, setConfig] = useState({
    kicker: album.kicker,
    title: album.title,
    lead: album.lead,
    showMore: album.showMore,
    showLess: album.showLess,
    categories: album.categories,
  });
  const [photos, setPhotos] = useState(album.photos);
  const [activeCategory, setActiveCategory] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    fetch('/api/chronicle', { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (data.config) {
          setConfig(data.config);
          setActiveCategory((prev) =>
            data.config.categories?.some((c) => c.key === prev) ? prev : 'all'
          );
        }
        if (Array.isArray(data.items)) {
          setPhotos(data.items);
        }
      })
      .catch(() => {
        // Keep bundled fallback items cleanly if network/DB is unavailable
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const filteredPhotos =
    activeCategory === 'all'
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  const visiblePhotos =
    activeCategory === 'all' && !showAll ? filteredPhotos.slice(0, 6) : filteredPhotos;

  const selectedPhoto = selectedIndex !== null ? visiblePhotos[selectedIndex] : null;

  const getCategoryLabel = (catKey) => {
    const found = config.categories.find((c) => c.key === catKey);
    return found ? t(found.label) : '';
  };

  const getLinkText = (photo) => {
    const custom = t(photo?.linkLabel);
    return custom || t(DEFAULT_LINK_LABEL);
  };

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % visiblePhotos.length));
  }, [visiblePhotos.length]);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
    );
  }, [visiblePhotos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        if (lang === 'ar') handlePrev();
        else handleNext();
      }
      if (e.key === 'ArrowLeft') {
        if (lang === 'ar') handleNext();
        else handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, lang, handleNext, handlePrev]);

  const handleCategoryChange = (key) => {
    setSelectedIndex(null);
    setActiveCategory(key);
  };

  return (
    <section className="py-14 sm:py-16 border-b border-light-outline dark:border-dark-outline bg-light-background dark:bg-dark-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        {/* Section Header + Category Filters */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink">
              {t(config.kicker)}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              {t(config.title)}
            </h2>
            <p className="font-body text-body-sm sm:text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {t(config.lead)}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Visual Chronicle Categories"
            className="inline-flex self-start lg:self-auto flex-wrap items-center gap-1 p-1 rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline"
          >
            {config.categories.map((cat) => {
              const selected = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleCategoryChange(cat.key)}
                  className={`relative px-3.5 py-2 rounded font-label text-label-sm sm:text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
                    selected
                      ? 'text-light-on-primary dark:text-dark-on-primary'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="home-chronicle-filter"
                      transition={BUTTON_SPRING}
                      className="absolute inset-0 rounded bg-light-primary dark:bg-dark-primary"
                    />
                  )}
                  <span className="relative z-10">{t(cat.label)}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Curated Editorial Photo Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${showAll}-${photos.length}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            {visiblePhotos.map((photo, idx) => (
              <motion.article
                key={photo.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: Math.min(idx * 0.04, 0.28), ease: EDITORIAL_EASE }}
                whileHover={{ y: -4 }}
                className="group text-start rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline overflow-hidden flex flex-col justify-between transition-colors duration-state-change hover:border-light-primary dark:hover:border-dark-primary"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="text-start flex flex-col flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                >
                  <div className="relative aspect-[4/3.6] w-full bg-dark-surface overflow-hidden">
                    <img
                      src={photo.src}
                      alt={t(photo.title)}
                      loading="lazy"
                      className={`w-full h-full object-cover ${photo.position || 'object-top'} transition-transform duration-700 ease-out group-hover:scale-105`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-background/75 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                    {getCategoryLabel(photo.category) && (
                      <span className="absolute top-3 start-3 px-2.5 py-1 rounded-full bg-[#14100D]/80 backdrop-blur-sm border border-dark-primary/40 font-label text-label-sm text-dark-primary">
                        {getCategoryLabel(photo.category)}
                      </span>
                    )}

                    <span className="absolute top-3 end-3 w-8 h-8 rounded-full bg-[#14100D]/75 backdrop-blur-sm border border-dark-primary/40 flex items-center justify-center text-[#F2E2D9] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <span className="material-symbols-outlined text-title-md">zoom_in</span>
                    </span>
                  </div>

                  <div className="p-5 flex flex-col gap-1.5 flex-1">
                    <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {t(photo.title)}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2 text-pretty">
                      {t(photo.caption)}
                    </p>
                  </div>
                </button>

                {photo.linkUrl && (
                  <div className="px-5 pb-4 pt-1 flex items-center justify-between border-t border-light-outline/50 dark:border-dark-outline/50">
                    <a
                      href={photo.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink hover:underline py-1"
                    >
                      <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                        open_in_new
                      </span>
                      <span>{getLinkText(photo)}</span>
                    </a>
                  </div>
                )}
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Expand / Collapse Toggle when on Featured ("all") */}
        {activeCategory === 'all' && filteredPhotos.length > 6 && (
          <div className="flex justify-center pt-2">
            <MotionButton
              type="button"
              onClick={() => {
                setSelectedIndex(null);
                setShowAll((v) => !v);
              }}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded border border-light-primary dark:border-dark-primary text-light-primary-ink dark:text-dark-primary-ink bg-light-surface dark:bg-dark-surface font-label text-label-lg hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant transition-colors"
            >
              <span className="material-symbols-outlined text-title-md">
                {showAll ? 'expand_less' : 'photo_library'}
              </span>
              <span>
                {showAll
                  ? t(config.showLess)
                  : `${t(config.showMore)} (${filteredPhotos.length})`}
              </span>
            </MotionButton>
          </div>
        )}
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-[#14100D]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={t(selectedPhoto.title)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-xl bg-dark-surface border border-dark-outline overflow-hidden shadow-2xl flex flex-col"
            >
              <div className="px-4 sm:px-6 py-3.5 border-b border-dark-outline flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  {getCategoryLabel(selectedPhoto.category) && (
                    <span className="px-2.5 py-0.5 rounded-full bg-dark-surface-variant border border-dark-primary/40 font-label text-label-sm text-dark-primary shrink-0">
                      {getCategoryLabel(selectedPhoto.category)}
                    </span>
                  )}
                  <span
                    className="font-label text-label-sm text-dark-on-surface-variant tabular-nums shrink-0"
                    dir="ltr"
                  >
                    {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                    {String(visiblePhotos.length).padStart(2, '0')}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close lightbox"
                  className="w-9 h-9 rounded border border-dark-outline bg-dark-background text-dark-on-surface hover:border-dark-primary flex items-center justify-center transition-colors"
                >
                  <span className="material-symbols-outlined text-title-md">close</span>
                </button>
              </div>

              <div className="relative bg-[#0D0A08] flex items-center justify-center min-h-[280px] max-h-[70vh] p-2 sm:p-4">
                <img
                  src={selectedPhoto.src}
                  alt={t(selectedPhoto.title)}
                  className="max-h-[65vh] w-auto max-w-full object-contain rounded"
                />

                {visiblePhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous photo"
                      className="absolute start-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#14100D]/80 border border-dark-primary/50 text-[#F2E2D9] hover:bg-dark-primary hover:text-dark-on-primary flex items-center justify-center transition-colors"
                    >
                      <span className="material-symbols-outlined text-title-lg">
                        {lang === 'ar' ? 'chevron_right' : 'chevron_left'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next photo"
                      className="absolute end-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#14100D]/80 border border-dark-primary/50 text-[#F2E2D9] hover:bg-dark-primary hover:text-dark-on-primary flex items-center justify-center transition-colors"
                    >
                      <span className="material-symbols-outlined text-title-lg">
                        {lang === 'ar' ? 'chevron_left' : 'chevron_right'}
                      </span>
                    </button>
                  </>
                )}
              </div>

              <div className="px-5 sm:px-6 py-4 border-t border-dark-outline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-title-lg text-[#F2E2D9]">
                    {t(selectedPhoto.title)}
                  </h3>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    {t(selectedPhoto.caption)}
                  </p>
                </div>

                {selectedPhoto.linkUrl && (
                  <a
                    href={selectedPhoto.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-sm hover:opacity-90 transition-opacity shrink-0"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      open_in_new
                    </span>
                    <span>{getLinkText(selectedPhoto)}</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
