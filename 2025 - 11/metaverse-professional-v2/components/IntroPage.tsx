import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Github, Globe, Linkedin } from 'lucide-react';

export interface IntroLink {
  href: string;
  label: string;
  kind: 'site' | 'linkedin' | 'github';
}

export interface IntroPerson {
  name: string;
  role: string;
  bio: string;
  image: string;
  imagePosition: string;
  links: IntroLink[];
}

export interface IntroPageContent {
  kicker: string;
  title: string;
  lead: string;
  support: string;
  whatTitle: string;
  ways: { title: string; body: string }[];
  person: IntroPerson;
  ctaTitle: string;
  ctaBody: string;
  cta: string;
  note: string;
}

const linkIcon = {
  site: Globe,
  linkedin: Linkedin,
  github: Github,
};

interface IntroPageProps {
  content: IntroPageContent;
  ctaHref: string;
  onOpenContact: () => void;
}

export const IntroPage: React.FC<IntroPageProps> = ({ content, ctaHref, onOpenContact }) => {
  const reduce = useReducedMotion();
  const person = content.person;

  return (
    <div className="bg-[#05070f] text-white min-h-screen pt-28 pb-20">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="order-2 lg:order-1">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase text-cyan-300">{content.kicker}</p>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold leading-[1.05] text-balance">
              <span className="bg-gradient-to-r from-white via-cyan-200 to-fuchsia-300 bg-clip-text text-transparent">
                {person.name}
              </span>
            </h1>
            <p className="mt-3 text-sm font-mono text-fuchsia-300">{person.role}</p>
            <p className="mt-5 text-lg text-slate-200 leading-relaxed">{person.bio}</p>
            <div className="mt-5 flex flex-wrap gap-4 text-slate-300">
              {person.links.map((link) => {
                const Icon = linkIcon[link.kind];
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-cyan-300"
                  >
                    <Icon size={18} />
                    <span className="text-sm">{link.label}</span>
                  </a>
                );
              })}
            </div>
            <h2 className="mt-8 text-2xl sm:text-3xl font-bold text-balance">{content.title}</h2>
            <p className="mt-4 text-slate-200 leading-relaxed">{content.lead}</p>
            <p className="mt-3 text-slate-400 leading-relaxed">{content.support}</p>
          </div>

          <motion.img
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            src={person.image}
            alt={person.name}
            className={`order-1 lg:order-2 w-full h-80 sm:h-[28rem] object-cover rounded-3xl border border-white/10 ${person.imagePosition}`}
          />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <h2 className="text-2xl sm:text-3xl font-bold">{content.whatTitle}</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-4">
          {content.ways.map((way) => (
            <div key={way.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-xl font-semibold text-white">{way.title}</h3>
              <p className="mt-3 text-slate-300 leading-relaxed">{way.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 text-center">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-950/80 via-[#0b1020] to-fuchsia-950/70 px-6 py-12">
          <h2 className="text-3xl font-bold text-balance">{content.ctaTitle}</h2>
          <p className="mt-4 text-slate-200 leading-relaxed">{content.ctaBody}</p>
          <a
            href={ctaHref}
            onClick={(event) => {
              event.preventDefault();
              onOpenContact();
            }}
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3 font-semibold text-slate-950 hover:bg-cyan-100"
          >
            {content.cta}
            <ArrowRight size={18} />
          </a>
          <p className="mt-4 text-sm text-slate-300">{content.note}</p>
        </div>
      </section>
    </div>
  );
};
