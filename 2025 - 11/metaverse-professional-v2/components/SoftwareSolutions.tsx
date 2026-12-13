import React from 'react';
import { IntroPage, IntroPageContent } from './IntroPage';
import { useLanguage, walkthroughHref } from './LanguageContext';

interface SoftwareSolutionsProps {
  onOpenContact: () => void;
}

const copy: Record<'en' | 'es', IntroPageContent> = {
  en: {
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
    person: {
      name: 'Enrique Gamboa',
      role: 'AI & Cloud',
      bio: 'Enrique designs how your tools connect to the AI you prefer.',
      image: '/assets/enrique-gamboa.jpg',
      imagePosition: 'object-[68%_16%] bg-white',
      links: [
        { href: 'https://enriquegamboa.info', label: 'enriquegamboa.info', kind: 'site' },
        { href: 'https://www.linkedin.com/in/jegamboafuentes/', label: 'LinkedIn', kind: 'linkedin' },
        { href: 'https://github.com/jegamboafuentes', label: 'GitHub', kind: 'github' },
      ],
    },
    ctaTitle: 'Request a free 15-minute walkthrough',
    ctaBody: 'Tell us one task you still do by hand. We’ll reply by email with a simpler way to do it.',
    cta: 'Request a free 15-minute walkthrough',
    note: 'This sends a request. It does not confirm a time.',
  },
  es: {
    kicker: 'Metaverse Professional',
    title: '¿Tu negocio necesita IA?',
    lead: 'Conectamos tu negocio con la IA que prefieras. Podemos construir un sistema simple desde cero, o automatizar el software que ya usas.',
    support: 'Trae una tarea que todavía haces a mano. Te proponemos una forma más simple de hacerla. Sin compromiso.',
    whatTitle: 'Qué hacemos',
    ways: [
      {
        title: '¿Necesitas software nuevo?',
        body: 'Podemos construir un sistema simple para el trabajo de todos los días, como el seguimiento de clientes, las reservas, los pagos, o algo hecho para tu negocio.',
      },
      {
        title: '¿Ya tienes software?',
        body: 'Conectamos las herramientas que ya usas y automatizamos el trabajo repetido entre ellas.',
      },
    ],
    person: {
      name: 'Enrique Gamboa',
      role: 'IA y nube',
      bio: 'Enrique diseña cómo se conectan tus herramientas con la IA que prefieres.',
      image: '/assets/enrique-gamboa.jpg',
      imagePosition: 'object-[68%_16%] bg-white',
      links: [
        { href: 'https://enriquegamboa.info', label: 'enriquegamboa.info', kind: 'site' },
        { href: 'https://www.linkedin.com/in/jegamboafuentes/', label: 'LinkedIn', kind: 'linkedin' },
        { href: 'https://github.com/jegamboafuentes', label: 'GitHub', kind: 'github' },
      ],
    },
    ctaTitle: 'Solicita una asesoría gratis de 15 minutos',
    ctaBody: 'Cuéntanos una tarea que todavía haces a mano. Te respondemos por correo con una forma más simple de hacerla.',
    cta: 'Solicita una asesoría gratis de 15 minutos',
    note: 'Esto envía una solicitud. No confirma una cita.',
  },
};

export const SoftwareSolutions: React.FC<SoftwareSolutionsProps> = ({ onOpenContact }) => {
  const { language } = useLanguage();
  return <IntroPage content={copy[language]} ctaHref={walkthroughHref(language)} onOpenContact={onOpenContact} />;
};
