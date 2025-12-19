
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Background } from './components/Background';
import { Navigation } from './components/Navigation';
import { HomeView } from './views/HomeView';
import { EssenciaView } from './views/EssenciaView';
import { ManifestoView } from './views/ManifestoView';
import { PortfolioView } from './views/PortfolioView';
import { ContatoView } from './views/ContatoView';
import { ViewType } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewType>('home');

  const handleNavigate = (target: ViewType) => {
    if (view === target) return;
    window.scrollTo(0, 0);
    setView(target);
  };

  const renderView = () => {
    switch (view) {
      case 'home': return <HomeView />;
      case 'essencia': return <EssenciaView />;
      case 'manifesto': return <ManifestoView />;
      case 'portfolio': return <PortfolioView />;
      case 'contato': return <ContatoView />;
      default: return <HomeView />;
    }
  };

  return (
    <div className="relative min-h-screen bg-pimenta-deep selection:bg-pimenta-teal/30">
      <Background view={view === 'home' || view === 'contato' ? 'home' : 'essencia'} />
      
      <Navigation currentView={view} onNavigate={handleNavigate} />

      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {renderView()}
        </motion.div>
      </AnimatePresence>

      <motion.div 
        className="fixed top-8 left-8 z-50 mix-blend-difference pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1.5 }}
      >
        <div className="flex flex-col gap-0.5">
          <span className="font-headline text-[10px] md:text-xs tracking-[0.4em] uppercase opacity-50 text-pimenta-light">
            Arte com Pimenta
          </span>
          <div className="h-[1px] w-full bg-pimenta-teal/40 scale-x-0 origin-left animate-[scaleX_1.5s_ease-out_forwards_delay-1s]" />
        </div>
      </motion.div>
      
      <style>{`
        @keyframes scaleX { to { transform: scaleX(1); } }
      `}</style>
    </div>
  );
};

export default App;
