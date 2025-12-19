
import React from 'react';
import { ViewType } from '../types';

interface NavigationProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, onNavigate }) => {
  const links: { id: ViewType; label: string }[] = [
    { id: 'home', label: 'Início' },
    { id: 'essencia', label: 'Essência' },
    { id: 'manifesto', label: 'Manifesto' },
    { id: 'portfolio', label: 'Portfólio' },
    { id: 'contato', label: 'Contato' },
  ];

  return (
    <nav className="fixed top-8 right-8 z-50 flex gap-4 md:gap-8 items-center bg-pimenta-deep/50 backdrop-blur-md px-4 py-2 rounded-full border border-pimenta-light/5">
      {links.map((link) => (
        <button 
          key={link.id}
          onClick={() => onNavigate(link.id)}
          className={`font-conceptual text-[9px] md:text-xs tracking-[0.2em] uppercase transition-all duration-700 whitespace-nowrap ${
            currentView === link.id ? 'text-pimenta-teal opacity-100' : 'text-pimenta-light opacity-30 hover:opacity-100'
          }`}
        >
          {link.label}
        </button>
      ))}
    </nav>
  );
};
