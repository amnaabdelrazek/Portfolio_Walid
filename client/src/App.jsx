import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import HomePage from './pages/HomePage';
import BiographyPage from './pages/BiographyPage';
import EpisodesPage from './pages/EpisodesPage';
import SeminarsContactPage from './pages/SeminarsContactPage';
import RevivePage from './pages/RevivePage';
import AdminDashboardPage from './pages/AdminDashboardPage';

function ScrollToTopOnRoute() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/biography" element={<BiographyPage />} />
        <Route path="/episodes" element={<EpisodesPage />} />
        <Route path="/seminars-contact" element={<SeminarsContactPage />} />
        <Route path="/revive" element={<RevivePage />} />
        <Route path="/admin" element={<AdminDashboardPage />} />
        <Route path="/dashboard" element={<Navigate to="/admin" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <BrowserRouter>
          <ScrollToTopOnRoute />
          <div className="min-h-screen flex flex-col bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background transition-colors duration-surface-enter ease-surface-enter">
            <Navbar />
            <main className="flex-1 flex flex-col">
              <AnimatedRoutes />
            </main>
            <Footer />
            <BackToTop />
          </div>
        </BrowserRouter>
      </AppProvider>
    </MotionConfig>
  );
}
