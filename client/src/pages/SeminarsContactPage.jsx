import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { portfolioData } from '../data/portfolioData';
import {
  EDITORIAL_EASE,
  PageTransition,
  Reveal,
  StaggerContainer,
  StaggerItem,
  MotionButton,
  MotionExternalLink,
} from '../components/MotionPrimitives';

export default function SeminarsContactPage() {
  const { t, lang } = useApp();
  const location = useLocation();
  const { seminarsContact } = portfolioData;
  const { contact } = seminarsContact;

  const [formState, setFormState] = useState({
    fullName: '',
    contactInfo: '',
    purpose: '',
    message: '',
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = t(seminarsContact.pageTitle);
  }, [lang, t, seminarsContact.pageTitle]);

  useEffect(() => {
    if (location.hash === '#contact') {
      const el = document.getElementById('contact');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 120);
      }
    }
  }, [location.hash]);

  useEffect(() => {
    if (!showSuccessPopup) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShowSuccessPopup(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showSuccessPopup]);

  const handleChange = (field) => (e) => {
    setFormState((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });
      const payload = await res.json();

      if (!res.ok || !payload.success) {
        throw new Error(payload.error || t(contact.toastError));
      }

      setFormState({ fullName: '', contactInfo: '', purpose: '', message: '' });
      setShowSuccessPopup(true);
    } catch (err) {
      setErrorMsg(err.message || t(contact.toastError));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageTransition>
      {/* Seminars & Awareness Lectures */}
      <section className="py-12 sm:py-14 border-b border-light-outline dark:border-dark-outline bg-light-background dark:bg-dark-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 mb-8">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="font-label text-label-sm text-light-primary-ink dark:text-dark-primary-ink"
            >
              {t(seminarsContact.kicker)}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.06, ease: EDITORIAL_EASE }}
              className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-background dark:text-dark-on-background"
            >
              {t(seminarsContact.title)}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.12, ease: EDITORIAL_EASE }}
              className="font-title text-title-md sm:text-title-lg text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose"
            >
              {t(seminarsContact.subtitle)}
            </motion.p>

            {/* Featured Venues Strip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.18, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-2 pt-2"
            >
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant me-1">
                {t(seminarsContact.venuesLabel)}
              </span>
              {seminarsContact.venues.map((venue, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-surface-variant dark:bg-dark-surface-variant border border-light-outline dark:border-dark-outline font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
                >
                  <span className="material-symbols-outlined text-body-sm text-light-primary-ink dark:text-dark-primary-ink">
                    location_on
                  </span>
                  {t(venue)}
                </span>
              ))}
            </motion.div>
          </div>

          {/* 3 Core Seminar Pillars */}
          <div className="mb-12">
            <Reveal>
              <h2 className="font-headline text-headline-md text-light-on-background dark:text-dark-on-background mb-5">
                {t(seminarsContact.pillarsTitle)}
              </h2>
            </Reveal>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {seminarsContact.seminarPillars.map((pillar, idx) => (
                <StaggerItem key={idx} className="flex">
                  <article className="w-full h-full rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline p-6 flex flex-col gap-3 transition-all duration-state-change hover:-translate-y-0.5 hover:border-light-primary/60 dark:hover:border-dark-primary/60">
                    <div className="w-10 h-10 rounded bg-light-surface-variant dark:bg-dark-surface-variant flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-light-primary-ink dark:text-dark-primary-ink text-title-lg">
                        {pillar.icon}
                      </span>
                    </div>
                    <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                      {t(pillar.title)}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                      {t(pillar.desc)}
                    </p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Seminar Cards */}
          <div className="flex flex-col gap-6">
            {seminarsContact.seminars.map((seminar) => (
              <Reveal key={seminar.id}>
                <article className="group rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-colors duration-state-change hover:border-light-primary/70 dark:hover:border-dark-primary/70">
                  <div className="lg:col-span-5 aspect-video lg:aspect-auto bg-dark-surface overflow-hidden">
                    <img
                      src={seminar.thumb}
                      alt={t(seminar.title)}
                      className={`w-full h-full object-cover ${seminar.position || 'object-top'} transition-transform duration-500 ease-out group-hover:scale-105`}
                    />
                  </div>
                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-variant dark:bg-dark-surface-variant text-light-primary-ink dark:text-dark-primary-ink font-label text-label-sm">
                          <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                            location_on
                          </span>
                          {t(seminar.location)}
                        </span>
                        <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                          {t(seminar.date)}
                        </span>
                      </div>
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface text-balance">
                        {t(seminar.title)}
                      </h2>
                      <ul className="flex flex-col gap-2 pt-1">
                        {seminar.takeaways.map((takeaway, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant"
                          >
                            <span
                              className="material-symbols-outlined text-light-primary-ink dark:text-dark-primary-ink text-title-md shrink-0 mt-0.5"
                              aria-hidden="true"
                            >
                              check
                            </span>
                            <span>{t(takeaway)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <footer className="pt-2">
                      <MotionExternalLink
                        href={seminar.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded border border-light-primary dark:border-dark-primary text-light-primary-ink dark:text-dark-primary-ink font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-variant dark:hover:bg-dark-surface-variant"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          play_circle
                        </span>
                        <span>{t(seminarsContact.watchLabel)}</span>
                      </MotionExternalLink>
                    </footer>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Non-Commercial Direct Contact Section */}
      <section id="contact" className="py-14 sm:py-16 bg-light-surface-variant/50 dark:bg-dark-surface/40">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-lg bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline p-6 sm:p-10">
              <div className="text-center flex flex-col gap-3 mb-8">
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                  {t(contact.heading)}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-xl mx-auto text-pretty">
                  {t(contact.subtext)}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                      {t(contact.fullName.label)} <span className="text-crimson dark:text-dark-primary">*</span>
                    </span>
                    <input
                      type="text"
                      required
                      minLength={2}
                      value={formState.fullName}
                      onChange={handleChange('fullName')}
                      placeholder={t(contact.fullName.placeholder)}
                      className="w-full px-4 py-3 rounded bg-light-surface-variant dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary focus:outline-none transition-colors duration-state-change"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                      {t(contact.contactInfo.label)} <span className="text-crimson dark:text-dark-primary">*</span>
                    </span>
                    <input
                      type="tel"
                      inputMode="tel"
                      required
                      minLength={8}
                      maxLength={20}
                      pattern="[\d\s+\-()]{8,20}"
                      dir="ltr"
                      value={formState.contactInfo}
                      onChange={handleChange('contactInfo')}
                      placeholder={t(contact.contactInfo.placeholder)}
                      className="w-full px-4 py-3 rounded bg-light-surface-variant dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-md text-start focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary focus:outline-none transition-colors duration-state-change"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                    {t(contact.purpose.label)} <span className="text-crimson dark:text-dark-primary">*</span>
                  </span>
                  <select
                    required
                    value={formState.purpose}
                    onChange={handleChange('purpose')}
                    className="w-full px-4 py-3 rounded bg-light-surface-variant dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary focus:outline-none transition-colors duration-state-change"
                  >
                    <option value="" disabled>
                      {t(contact.purpose.placeholder)}
                    </option>
                    {contact.purpose.options.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {t(opt.label)}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                    {t(contact.message.label)} <span className="text-crimson dark:text-dark-primary">*</span>
                  </span>
                  <textarea
                    rows={4}
                    required
                    minLength={5}
                    value={formState.message}
                    onChange={handleChange('message')}
                    placeholder={t(contact.message.placeholder)}
                    className="w-full px-4 py-3 rounded bg-light-surface-variant dark:bg-dark-background border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:ring-1 focus:ring-light-primary dark:focus:ring-dark-primary focus:outline-none transition-colors duration-state-change"
                  />
                </label>

                <div className="pt-2 flex justify-end">
                  <MotionButton
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg transition-opacity duration-state-change hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    <span
                      className={`material-symbols-outlined text-title-md ${submitting ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    >
                      {submitting ? 'progress_activity' : 'send'}
                    </span>
                    <span>{submitting ? t(contact.submitting) : t(contact.submit)}</span>
                  </MotionButton>
                </div>
              </form>

              <AnimatePresence>
                {errorMsg && (
                  <motion.div
                    role="alert"
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.98 }}
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    className="mt-6 p-4 rounded-md border border-crimson bg-crimson/10 flex items-center gap-3"
                  >
                    <span className="material-symbols-outlined text-title-lg text-crimson dark:text-on-crimson" aria-hidden="true">
                      error
                    </span>
                    <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                      {errorMsg}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Success Confirmation Popup Modal */}
      <AnimatePresence>
        {showSuccessPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setShowSuccessPopup(false)}
            className="fixed inset-0 z-50 bg-[#14100D]/80 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-popup-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-xl bg-light-surface dark:bg-dark-surface border border-light-primary/50 dark:border-dark-primary/50 p-6 sm:p-8 shadow-2xl text-center flex flex-col items-center gap-4"
            >
              <div className="w-14 h-14 rounded-full bg-light-surface-variant dark:bg-dark-surface-variant border border-light-primary/40 dark:border-dark-primary/40 flex items-center justify-center">
                <span
                  className="material-symbols-outlined text-headline-lg text-light-primary-ink dark:text-dark-primary-ink"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  check_circle
                </span>
              </div>

              <h3
                id="contact-popup-title"
                className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
              >
                {t(contact.popupTitle)}
              </h3>

              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {t(contact.toastSuccess)}
              </p>

              <div className="pt-2 w-full">
                <MotionButton
                  type="button"
                  onClick={() => setShowSuccessPopup(false)}
                  className="w-full py-3 px-6 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
                >
                  {t(contact.popupConfirm)}
                </MotionButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
