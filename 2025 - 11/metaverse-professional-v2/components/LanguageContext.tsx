import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { translations } from './translations';

type Language = 'en' | 'es';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: typeof translations.en;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function readLanguageFromLocation(): Language {
  if (typeof window === 'undefined') return 'en';
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const lang = new URLSearchParams(window.location.search).get('lang');
  if (path.includes('/pages/software-solutions')) return lang === 'es' ? 'es' : 'en';
  if (path.includes('soluciones-de-software')) return lang === 'en' ? 'en' : 'es';
  if (path === '/es' || path.startsWith('/es/')) return 'es';
  if (lang === 'es') return 'es';
  return 'en';
}

export function homePath(language: Language): string {
  return language === 'es' ? '/es' : '/';
}

export function walkthroughHref(language: Language): string {
  return `${homePath(language)}#walkthrough`;
}

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(readLanguageFromLocation);

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'en' ? 'es' : 'en'));
  };

  const t = translations[language];

  useEffect(() => {
    const sync = () => setLanguage(readLanguageFromLocation());
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === 'es' ? 'es' : 'en';
    document.title = t.seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.seo.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', t.seo.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', t.seo.description);
  }, [language, t]);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
