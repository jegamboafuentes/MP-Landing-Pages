
import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';
import { Home } from './components/Home';
import { Details } from './components/Details';
import { PrivacyPolicy } from './components/PrivacyPolicy';
import { TermsOfService } from './components/TermsOfService';
import { LanguageProvider } from './components/LanguageContext';
import { SoftwareSolutions } from './components/SoftwareSolutions';
import { SoftwareSolutionsEs } from './components/SoftwareSolutionsEs';

type Page = 'home' | 'details' | 'privacy' | 'terms' | 'softwareSolutions' | 'softwareSolutionsEs';

const getInitialPage = (): Page => {
  if (typeof window !== 'undefined') {
    const path = window.location.pathname.toLowerCase();
    if (path.includes('/pages/software-solutions')) return 'softwareSolutions';
    if (path.includes('/pages/soluciones-de-software-innovadoras-para-un-mundo-web-3-0')) return 'softwareSolutionsEs';
    if (path.includes('/privacy')) return 'privacy';
    if (path.includes('/terms')) return 'terms';
  }
  return 'home';
};

const AppContent: React.FC = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>(getInitialPage);
  const [targetSection, setTargetSection] = useState<string | null>(null);

  const openWalkthrough = () => {
    setCurrentPage('home');
    const next = '/#walkthrough';
    if (`${window.location.pathname}${window.location.hash}` !== next) {
      window.history.pushState(null, '', next);
    }
    setIsContactOpen(true);
  };
  const handleCloseContact = () => setIsContactOpen(false);

  useEffect(() => {
    const syncWalkthrough = () => {
      if (window.location.pathname === '/' && window.location.hash === '#walkthrough') {
        setCurrentPage('home');
        setIsContactOpen(true);
      }
    };
    syncWalkthrough();
    window.addEventListener('hashchange', syncWalkthrough);
    window.addEventListener('popstate', syncWalkthrough);
    return () => {
      window.removeEventListener('hashchange', syncWalkthrough);
      window.removeEventListener('popstate', syncWalkthrough);
    };
  }, []);

  const handleNavigate = (page: Page, sectionId?: string) => {
    setCurrentPage(page);
    if (page !== 'home') setIsContactOpen(false);
    if (page === 'home' || page === 'privacy' || page === 'terms' || page === 'softwareSolutions' || page === 'softwareSolutionsEs') {
      setTargetSection(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setTargetSection(sectionId || null);
    }
  };

  useEffect(() => {
    const pathMap: Record<Page, string> = {
      home: '/',
      details: '/',
      privacy: '/privacy',
      terms: '/terms',
      softwareSolutions: '/pages/software-solutions',
      softwareSolutionsEs: '/pages/soluciones-de-software-innovadoras-para-un-mundo-web-3-0',
    };
    const targetPath = pathMap[currentPage];
    const keepWalkthrough = currentPage === 'home' && window.location.hash === '#walkthrough';
    const next = `${targetPath}${keepWalkthrough ? '#walkthrough' : ''}`;
    const current = `${window.location.pathname}${window.location.hash}`;
    if (current !== next) {
      window.history.replaceState(null, '', next);
    }
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-cyan-500/30 selection:text-cyan-100 flex flex-col">
      <Navbar onOpenContact={openWalkthrough} onNavigate={handleNavigate} currentPage={currentPage as 'home' | 'details'} />
      
      <main className="flex-grow">
        {currentPage === 'softwareSolutions' && (
          <SoftwareSolutions onOpenContact={openWalkthrough} />
        )}
        {currentPage === 'softwareSolutionsEs' && (
          <SoftwareSolutionsEs onOpenContact={openWalkthrough} />
        )}
        {currentPage === 'home' && (
          <Home onOpenContact={openWalkthrough} />
        )}
        {currentPage === 'details' && (
          <Details scrollToSection={targetSection} />
        )}
        {currentPage === 'privacy' && (
          <PrivacyPolicy />
        )}
        {currentPage === 'terms' && (
          <TermsOfService />
        )}
      </main>

      <Footer promo={currentPage !== 'home'} onOpenContact={openWalkthrough} onNavigate={handleNavigate} />
      
      <ContactModal isOpen={isContactOpen} onClose={handleCloseContact} />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;
