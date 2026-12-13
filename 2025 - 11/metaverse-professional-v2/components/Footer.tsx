
import React from 'react';
import { useLanguage, walkthroughHref } from './LanguageContext';
import { LogoMark } from './LogoMark';

interface FooterProps {
  onOpenContact: () => void;
  onNavigate: (page: 'home' | 'details' | 'privacy' | 'terms', sectionId?: string) => void;
  light?: boolean;
  promo?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContact, onNavigate, light = false, promo = true }) => {
  const { t, language } = useLanguage();

  return (
    <footer id="contact" className={light ? 'bg-white pt-4 pb-10 border-t border-slate-200' : 'bg-zinc-950 pt-20 pb-10 border-t border-white/10'}>
      <div className={`mx-auto px-4 text-center ${light ? 'max-w-6xl' : 'max-w-5xl'}`}>

        {!light && promo && (
        <div className="mb-20 p-8 md:p-12 bg-gradient-to-b from-zinc-900 to-black rounded-3xl border border-zinc-800 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-fuchsia-500 to-cyan-500" />

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 text-balance leading-tight">
            {t.footer.ctaTitle}
          </h2>
          <p className="text-base sm:text-xl text-gray-200 mb-10 max-w-2xl mx-auto leading-relaxed">
            {t.footer.ctaSubtitle}
          </p>

          <a
            href={walkthroughHref(language)}
            onClick={(event) => {
              event.preventDefault();
              onOpenContact();
            }}
            className="inline-block w-full sm:w-auto px-8 sm:px-10 py-5 bg-white text-black font-bold text-base sm:text-lg leading-snug rounded-full hover:bg-cyan-400 hover:scale-[1.02] transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)] cursor-pointer"
          >
            {t.footer.ctaButton}
          </a>
        </div>
        )}

        <div className={`flex flex-col md:flex-row items-center justify-between pt-10 gap-6 ${light ? 'border-t border-slate-200' : 'border-t border-white/5'}`}>
          <div className="mb-4 md:mb-0 text-left flex flex-col md:items-start items-center">
            {/* Matching Header Logo Style */}
            <div className="flex items-center gap-2 group mb-2 cursor-pointer" onClick={() => onNavigate('home')}>
              <LogoMark className="h-8 w-8 transform group-hover:scale-110 transition-transform duration-500" alt="" />
              <span className={`font-['Orbitron'] font-bold text-lg tracking-wider ${light ? 'text-slate-900' : 'text-white'}`}>
                METAVERSE <span className={light ? 'text-teal-700' : 'text-cyan-400'}>PROFESSIONAL</span>
              </span>
            </div>
            <p className="text-sm text-gray-500">{t.footer.tagline}</p>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-sm text-gray-500">
            <button onClick={() => onNavigate('privacy')} className={light ? 'hover:text-teal-800 transition-colors' : 'hover:text-white transition-colors'}>{t.footer.links.privacy}</button>
            <button onClick={() => onNavigate('terms')} className={light ? 'hover:text-teal-800 transition-colors' : 'hover:text-white transition-colors'}>{t.footer.links.terms}</button>
            <span className="opacity-50">© 2025</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
