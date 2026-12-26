import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const AppContext = createContext(null);

function safeStorageGet(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => safeStorageGet('walid_theme', 'dark'));
  const lang = 'ar';

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle('dark', theme === 'dark');
    safeStorageSet('walid_theme', theme);
  }, [theme]);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = 'ar';
    html.dir = 'rtl';
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const t = useCallback((entry) => {
    if (entry && typeof entry === 'object' && ('ar' in entry || 'en' in entry)) {
      return entry.ar ?? entry.en ?? '';
    }
    return entry ?? '';
  }, []);

  return (
    <AppContext.Provider value={{ theme, lang, toggleTheme, t }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
