import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage, walkthroughHref } from './LanguageContext';
import { LogoMark } from './LogoMark';

interface HeroProps {
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenContact }) => {
  const { t, language } = useLanguage();
  const reduce = useReducedMotion();

  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="pointer-events-none absolute inset-0 cyber-grid opacity-70" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-cyan-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-fuchsia-600/20 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] gap-12 lg:gap-8 items-center">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="mb-4 text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-cyan-300">
            Metaverse Professional
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05] text-balance">
            <span className="bg-gradient-to-r from-white via-cyan-200 to-fuchsia-300 bg-clip-text text-transparent">
              {t.hero.headline}
            </span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-slate-200 leading-relaxed max-w-xl">
            {t.hero.description}
          </p>
          <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl">
            {t.hero.support}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
            <a
              href={walkthroughHref(language)}
              data-testid="walkthrough-cta"
              onClick={(event) => {
                event.preventDefault();
                onOpenContact();
              }}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 px-6 py-4 text-base font-semibold text-white text-center leading-snug shadow-[0_0_32px_rgba(34,211,238,0.35)] hover:shadow-[0_0_42px_rgba(217,70,239,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              {t.hero.ctaPrimary}
            </a>
            <a
              href="#connect"
              className="inline-flex items-center justify-center px-2 py-3 text-base font-medium text-cyan-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
        </motion.div>
        <div className="flex justify-center">
          <LogoMark look glow className="h-64 w-64 sm:h-80 sm:w-80" />
        </div>
      </div>
    </section>
  );
};
