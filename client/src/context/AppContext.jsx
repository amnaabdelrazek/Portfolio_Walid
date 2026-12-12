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
  const [lang, setLang] = useState(() => safeStorageGet('walid_lang', 'ar'));

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle('dark', theme === 'dark');
    safeStorageSet('walid_theme', theme);
  }, [theme]);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    safeStorageSet('walid_lang', lang);
  }, [lang]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }, []);

  const t = useCallback(
    (entry) => {
      if (entry && typeof entry === 'object' && ('ar' in entry || 'en' in entry)) {
        return entry[lang] ?? entry.ar ?? entry.en ?? '';
      }
      return entry ?? '';
    },
    [lang]
  );

  return (
    <AppContext.Provider value={{ theme, lang, toggleTheme, toggleLang, t }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
