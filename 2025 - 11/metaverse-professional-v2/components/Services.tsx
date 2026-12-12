import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLanguage } from './LanguageContext';
import { NeonIcon } from './NeonIcon';

export const Services: React.FC = () => {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const cards = [
    { icon: 'new-software', title: t.services.newTitle, body: t.services.newBody, examples: t.services.newExamples },
    { icon: 'existing-software', title: t.services.existingTitle, body: t.services.existingBody, examples: [] as string[] },
  ];

  return (
    <section id="ways" className="relative py-16 sm:py-24 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <NeonIcon name="section-ways" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white text-balance">{t.services.heading}</h2>
        </div>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card, index) => (
            <motion.article
              key={card.title}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8 backdrop-blur-md shadow-[0_0_0_1px_rgba(255,255,255,0.03)] hover:border-cyan-400/50 hover:shadow-[0_0_40px_rgba(34,211,238,0.12)] transition-shadow"
            >
              <div className="flex items-center gap-3">
                <NeonIcon name={card.icon} />
                <h3 className="text-2xl font-bold text-white">{card.title}</h3>
              </div>
              <p className="mt-3 text-base text-slate-300 leading-relaxed">{card.body}</p>
              {card.examples.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {card.examples.map((example, exampleIndex) => (
                    <li key={example} className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-sm text-cyan-100">
                      <NeonIcon name={`example-${exampleIndex}`} size="xs" active />
                      {example}
                    </li>
                  ))}
                </ul>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
