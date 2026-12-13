import React, { useState, useEffect } from 'react';
import { LogoMark } from './LogoMark';
import { Menu, X, Globe, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage, walkthroughHref } from './LanguageContext';

interface NavbarProps {
  onOpenContact: () => void;
  onNavigate: (page: 'home' | 'details' | 'softwareSolutions' | 'softwareSolutionsEs' | 'privacy' | 'terms', sectionId?: string) => void;
  currentPage: 'home' | 'details' | 'softwareSolutions' | 'softwareSolutionsEs' | 'privacy' | 'terms';
  light?: boolean;
}

type NavItem =
  | { name: string; href: string; external: true }
  | { name: string; page: 'home' | 'details'; section?: string; external?: false };

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact, onNavigate, currentPage, light = false }) => {
  const { t, language, toggleLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: 'home' | 'details', section?: string) => {
    onNavigate(page, section);
    setIsOpen(false);
  };

  const navItems: NavItem[] = [
    { name: t.nav.home, page: 'home' },
    { name: t.nav.process, page: 'details', section: 'process' },
    { name: t.nav.technologies, page: 'details', section: 'technologies' },
    { name: t.nav.team, page: 'details', section: 'team' },
    { name: t.nav.findUs, page: 'details', section: 'find-us' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 top-0 start-0 transition-all duration-300 ${
        light
          ? scrolled || isOpen
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200'
            : 'bg-white/80'
          : scrolled || isOpen
            ? 'bg-black/90 backdrop-blur-md border-b border-white/10'
            : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="flex items-center gap-2 group">
              <LogoMark className="h-10 w-10 transform group-hover:scale-110 transition-transform duration-500" alt="Metaverse Professional Logo" />
              <span className={`font-['Orbitron'] font-bold text-lg md:text-xl tracking-wider ${light ? 'text-slate-900' : 'text-white'}`}>
                METAVERSE <span className={light ? 'text-teal-700' : 'text-cyan-400'}><br></br>PROFESSIONAL</span>
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-6">
              {navItems.map((item) => (
                item.external ? (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`relative px-2 py-2 rounded-md text-sm font-medium transition-colors group flex items-center gap-1 ${light ? 'text-slate-600 hover:text-slate-900' : 'text-gray-300 hover:text-white'}`}
                  >
                    {item.name}
                    <ExternalLink size={12} className="opacity-50 group-hover:opacity-100" />
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full" />
                  </a>
                ) : (
                  <button
                    key={item.name}
                    onClick={() => handleNavClick(item.page, item.section)}
                    className={`relative px-2 py-2 rounded-md text-sm font-medium transition-colors group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                      light
                        ? currentPage === item.page && !item.section
                          ? 'text-slate-900'
                          : 'text-slate-600 hover:text-slate-900'
                        : currentPage === item.page && !item.section
                          ? 'text-white'
                          : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    {item.name}
                    <span className={`absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${light ? 'bg-teal-700' : 'bg-cyan-400'}`} />
                  </button>
                )
              ))}

              <button
                onClick={toggleLanguage}
                className={`flex items-center gap-1 transition-colors px-2 font-mono text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${light ? 'text-slate-700 hover:text-teal-800' : 'text-gray-300 hover:text-cyan-400'}`}
              >
                <Globe size={16} />
                <span>{language === 'en' ? 'ES' : 'EN'}</span>
              </button>

              <a
                href={walkthroughHref(language)}
                onClick={(event) => {
                  event.preventDefault();
                  onOpenContact();
                }}
                className={light
                  ? 'bg-teal-700 hover:bg-teal-800 text-white px-5 py-2 rounded-full font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700'
                  : 'bg-gradient-to-r from-cyan-600 to-fuchsia-600 hover:from-cyan-500 hover:to-fuchsia-500 text-white px-5 py-2 rounded font-medium transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(217,70,239,0.5)] cursor-pointer'}
              >
                {t.nav.contact}
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className={`flex items-center gap-1 transition-colors px-2 font-mono text-sm ${light ? 'text-slate-700 hover:text-teal-800' : 'text-gray-300 hover:text-cyan-400'}`}
            >
              <Globe size={18} />
              <span>{language === 'en' ? 'ES' : 'EN'}</span>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 relative z-50 ${light ? 'text-slate-800 hover:text-teal-800' : 'text-gray-300 hover:text-white'}`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Full Screen Height Fix */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className={`md:hidden fixed top-20 left-0 w-full z-40 h-[calc(100vh-5rem)] overflow-y-auto border-b ${light ? 'bg-white border-slate-200' : 'bg-black border-white/10'}`}
          >
            <div className="px-4 pt-2 pb-20 space-y-2">
              {navItems.map((item) => (
                item.external ? (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block w-full text-left px-3 py-4 rounded-md text-lg font-medium flex items-center gap-2 border-b ${light ? 'text-slate-800 hover:bg-teal-50 border-slate-100' : 'text-gray-300 hover:text-white hover:bg-white/10 border-white/5'}`}
                  >
                    {item.name} <ExternalLink size={16} />
                  </a>
                ) : (
                  <button
                    key={item.name}
                    onClick={() => handleNavClick(item.page, item.section)}
                    className={`block w-full text-left px-3 py-4 rounded-md text-lg font-medium border-b ${light ? 'text-slate-800 hover:bg-teal-50 border-slate-100' : 'text-gray-300 hover:text-white hover:bg-white/10 border-white/5'}`}
                  >
                    {item.name}
                  </button>
                )
              ))}
              <div className="pt-8 px-3">
                <a
                  href={walkthroughHref(language)}
                  onClick={(event) => {
                    event.preventDefault();
                    setIsOpen(false);
                    onOpenContact();
                  }}
                  className={`block w-full text-center text-white px-5 py-4 rounded-lg font-bold text-base leading-snug ${light ? 'bg-teal-700' : 'bg-gradient-to-r from-cyan-600 to-fuchsia-600 shadow-lg'}`}
                >
                  {t.nav.requestAudit}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
