import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import {
  EDITORIAL_EASE,
  BUTTON_SPRING,
  PageTransition,
} from '../components/MotionPrimitives';

export default function AlbumPage() {
  const { t, lang } = useApp();
  const { album } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    document.title = t(album.pageTitle);
  }, [lang, t, album.pageTitle]);

  const filteredPhotos =
    activeCategory === 'all'
      ? album.photos
      : album.photos.filter((p) => p.category === activeCategory);

  const selectedPhoto = selectedIndex !== null ? filteredPhotos[selectedIndex] : null;

  const getCategoryLabel = (catKey) => {
    const found = album.categories.find((c) => c.key === catKey);
    return found ? t(found.label) : '';
  };

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % filteredPhotos.length));
  }, [filteredPhotos.length]);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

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
    <PageTransition>
      {/* Page Header */}
      <section className="border-b border-light-outline dark:border-dark-outline bg-light-surface-variant/40 dark:bg-dark-surface/40 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink"
            >
              {t(album.kicker)}
            </motion.span>

            <motion.span
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums"
            >
              <span className="material-symbols-outlined text-body-sm text-light-primary-ink dark:text-dark-primary-ink">
                photo_library
              </span>
              <span>
                {filteredPhotos.length} {lang === 'ar' ? 'صورة' : 'Photos'}
              </span>
            </motion.span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.06, ease: EDITORIAL_EASE }}
            className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background dark:text-dark-on-background"
          >
            {t(album.title)}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.12, ease: EDITORIAL_EASE }}
            className="font-title text-title-md sm:text-title-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose"
          >
            {t(album.lead)}
          </motion.p>

          {/* Animated Category Filters */}
          <div className="pt-2">
            <div
              role="tablist"
              aria-label="Album Categories"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline"
            >
              {album.categories.map((cat) => {
                const selected = activeCategory === cat.key;
                const count =
                  cat.key === 'all'
                    ? album.photos.length
                    : album.photos.filter((p) => p.category === cat.key).length;

                return (
                  <button
                    key={cat.key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleCategoryChange(cat.key)}
                    className={`relative px-3.5 sm:px-4 py-2 rounded font-label text-label-sm sm:text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary ${
                      selected
                        ? 'text-light-on-primary dark:text-dark-on-primary'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="album-active-filter"
                        transition={BUTTON_SPRING}
                        className="absolute inset-0 rounded bg-light-primary dark:bg-dark-primary"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      <span>{t(cat.label)}</span>
                      <span className="opacity-75 text-label-sm tabular-nums">({count})</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Curated Photo Grid */}
      <section className="py-12 sm:py-16 bg-light-background dark:bg-dark-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
            >
              {filteredPhotos.map((photo, idx) => (
                <motion.button
                  key={photo.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.32), ease: EDITORIAL_EASE }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.99 }}
                  className="group text-start rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline overflow-hidden flex flex-col justify-between transition-colors duration-state-change hover:border-light-primary dark:hover:border-dark-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary"
                >
                  <div className="relative aspect-[4/3.6] w-full bg-dark-surface overflow-hidden">
                    <img
                      src={photo.src}
                      alt={t(photo.title)}
                      loading="lazy"
                      className={`w-full h-full object-cover ${photo.position || 'object-top'} transition-transform duration-700 ease-out group-hover:scale-105`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-background/75 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                    {/* Top Category Tag */}
                    <span className="absolute top-3 start-3 px-2.5 py-1 rounded-full bg-[#14100D]/80 backdrop-blur-sm border border-dark-primary/40 font-label text-label-sm text-dark-primary">
                      {getCategoryLabel(photo.category)}
                    </span>

                    {/* Zoom Hint Icon */}
                    <span className="absolute top-3 end-3 w-8 h-8 rounded-full bg-[#14100D]/75 backdrop-blur-sm border border-dark-primary/40 flex items-center justify-center text-[#F2E2D9] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <span className="material-symbols-outlined text-title-md">zoom_in</span>
                    </span>
                  </div>

                  <div className="p-5 flex flex-col gap-1.5 flex-1">
                    <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                      {t(photo.title)}
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2 text-pretty">
                      {t(photo.caption)}
                    </p>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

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
              {/* Top Bar */}
              <div className="px-4 sm:px-6 py-3.5 border-b border-dark-outline flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="px-2.5 py-0.5 rounded-full bg-dark-surface-variant border border-dark-primary/40 font-label text-label-sm text-dark-primary shrink-0">
                    {getCategoryLabel(selectedPhoto.category)}
                  </span>
                  <span className="font-label text-label-sm text-dark-on-surface-variant tabular-nums shrink-0" dir="ltr">
                    {String(selectedIndex + 1).padStart(2, '0')} / {String(filteredPhotos.length).padStart(2, '0')}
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

              {/* Image Viewport */}
              <div className="relative bg-[#0D0A08] flex items-center justify-center min-h-[280px] max-h-[70vh] p-2 sm:p-4">
                <img
                  src={selectedPhoto.src}
                  alt={t(selectedPhoto.title)}
                  className="max-h-[65vh] w-auto max-w-full object-contain rounded"
                />

                {filteredPhotos.length > 1 && (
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

              {/* Caption Footer */}
              <div className="px-5 sm:px-6 py-4 border-t border-dark-outline flex flex-col gap-1">
                <h3 className="font-headline text-title-lg text-[#F2E2D9]">
                  {t(selectedPhoto.title)}
                </h3>
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  {t(selectedPhoto.caption)}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
