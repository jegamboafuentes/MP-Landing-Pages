import React from 'react';
import { IntroPage, IntroPageContent } from './IntroPage';
import { useLanguage, walkthroughHref } from './LanguageContext';

interface SoftwareSolutionsEsProps {
  onOpenContact: () => void;
}

const content: IntroPageContent = {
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
  whoTitle: 'Con quién vas a hablar',
  whoLead: 'Enrique atiende a los clientes en inglés. Elias atiende a los clientes en español.',
  people: [
    {
      name: 'Enrique Gamboa',
      role: 'IA y nube',
      audience: 'Clientes en inglés',
      bio: 'Enrique diseña cómo se conectan tus herramientas con la IA que prefieres, y es quien habla con los clientes en inglés.',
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
      role: 'Backend y frontend',
      audience: 'Clientes en español',
      bio: 'Elias construye los sistemas que usan los clientes, y es quien habla con los clientes en español.',
      image: '/assets/elias-ordaz.jpg',
      imagePosition: 'object-[center_68%]',
      links: [
        { href: 'https://www.linkedin.com/in/el%C3%ADas-ordaz-s%C3%A1nchez-5905881a0', label: 'LinkedIn', kind: 'linkedin' },
        { href: 'https://github.com/Elias0109', label: 'GitHub', kind: 'github' },
      ],
    },
  ],
  ctaTitle: 'Solicita una asesoría gratis de 15 minutos',
  ctaBody: 'Cuéntanos una tarea que todavía haces a mano. Te respondemos por correo con una forma más simple de hacerla.',
  cta: 'Solicita una asesoría gratis de 15 minutos',
  note: 'Esto envía una solicitud. No confirma una cita.',
};

export const SoftwareSolutionsEs: React.FC<SoftwareSolutionsEsProps> = ({ onOpenContact }) => {
  const { language } = useLanguage();
  return <IntroPage content={content} ctaHref={walkthroughHref(language)} onOpenContact={onOpenContact} />;
};
