import React from 'react';
import { Hero } from './Hero';
import { Services } from './Services';
import { ConnectionDemo } from './ConnectionDemo';
import { Walkthrough } from './Walkthrough';

interface HomeProps {
  onOpenContact: () => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenContact }) => {
  return (
    <div className="relative bg-[#05070f] text-white">
      <Hero onOpenContact={onOpenContact} />
      <Services />
      <ConnectionDemo />
      <Walkthrough onOpenContact={onOpenContact} />
    </div>
  );
};
