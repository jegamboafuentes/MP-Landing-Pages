import React from 'react';
import { IntroPage, IntroPageContent } from './IntroPage';
import { useLanguage, walkthroughHref } from './LanguageContext';

interface SoftwareSolutionsProps {
  onOpenContact: () => void;
}

const content: IntroPageContent = {
  kicker: 'Metaverse Professional',
  title: 'Your business needs AI?',
  lead: 'We connect your business to the AI you prefer. We can build a simple system from scratch, or automate the software you already use.',
  support: 'Bring one task you still do by hand. We’ll suggest a simpler way to do it. No commitment.',
  whatTitle: 'What we do',
  ways: [
    {
      title: 'Need new software?',
      body: 'We can build a simple system for the work you do every day, such as customer tracking, booking, payments, or something made for your business.',
    },
    {
      title: 'Already have software?',
      body: 'We connect the tools you already use and automate the repetitive work between them.',
    },
  ],
  whoTitle: 'Who you will talk with',
  whoLead: 'Enrique works with clients in English. Elias works with clients in Spanish.',
  people: [
    {
      name: 'Enrique Gamboa',
      role: 'AI & Cloud',
      audience: 'Clients in English',
      bio: 'Enrique designs how your tools connect to the AI you prefer, and he is the person English-speaking clients talk with.',
      image: '/assets/enrique-gamboa.jpg',
      imagePosition: 'object-[68%_16%] bg-white',
      links: [
        { href: 'https://enriquegamboa.info', label: 'enriquegamboa.info', kind: 'site' },
        { href: 'https://www.linkedin.com/in/jegamboafuentes/', label: 'LinkedIn', kind: 'linkedin' },
        { href: 'https://github.com/jegamboafuentes', label: 'GitHub', kind: 'github' },
      ],
    },
    {
      name: 'Elias Ordaz',
      role: 'Backend & Frontend',
      audience: 'Clients in Spanish',
      bio: 'Elias builds the systems clients use, and he is the person Spanish-speaking clients talk with.',
      image: '/assets/elias-ordaz.jpg',
      imagePosition: 'object-[center_68%]',
      links: [
        { href: 'https://www.linkedin.com/in/el%C3%ADas-ordaz-s%C3%A1nchez-5905881a0', label: 'LinkedIn', kind: 'linkedin' },
        { href: 'https://github.com/Elias0109', label: 'GitHub', kind: 'github' },
      ],
    },
  ],
  ctaTitle: 'Request a free 15-minute walkthrough',
  ctaBody: 'Tell us one task you still do by hand. We’ll reply by email with a simpler way to do it.',
  cta: 'Request a free 15-minute walkthrough',
  note: 'This sends a request. It does not confirm a time.',
};

export const SoftwareSolutions: React.FC<SoftwareSolutionsProps> = ({ onOpenContact }) => {
  const { language } = useLanguage();
  return <IntroPage content={content} ctaHref={walkthroughHref(language)} onOpenContact={onOpenContact} />;
};
