import React from 'react';
import { useLanguage, walkthroughHref } from './LanguageContext';
import { NeonIcon } from './NeonIcon';

interface WalkthroughProps {
  onOpenContact: () => void;
}

export const Walkthrough: React.FC<WalkthroughProps> = ({ onOpenContact }) => {
  const { t, language } = useLanguage();

  return (
    <section id="walkthrough" className="relative scroll-mt-24 px-4 sm:px-6 lg:px-8 pb-20">
      <div className="max-w-6xl mx-auto overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-950/80 via-[#0b1020] to-fuchsia-950/70 px-6 py-12 sm:px-12 sm:py-16 text-center shadow-[0_0_80px_rgba(34,211,238,0.12)]">
        <div className="flex justify-center">
          <NeonIcon name="walkthrough" />
        </div>
        <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white text-balance">{t.walkthrough.heading}</h2>
        <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto">{t.walkthrough.body}</p>
        <a
          href={walkthroughHref(language)}
          onClick={(event) => {
            event.preventDefault();
            onOpenContact();
          }}
          className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-6 py-4 text-base font-semibold text-slate-950 leading-snug hover:bg-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {t.hero.ctaPrimary}
        </a>
        <p className="mt-4 text-sm text-slate-300">{t.walkthrough.note}</p>
      </div>
    </section>
  );
};
