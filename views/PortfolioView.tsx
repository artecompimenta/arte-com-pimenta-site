
import React, { useRef } from 'react';
import { useScroll, useSpring, motion, useTransform } from 'framer-motion';
import { ScrollStage } from '../components/ScrollSystem';

export const PortfolioView: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 35, damping: 30 });

  return (
    <div ref={containerRef} className="relative h-[1200vh]">
      <main className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden px-8 md:px-24">
        
        {/* CENA 1 — DECLARAÇÃO */}
        <ScrollStage progress={smoothProgress} range={[0, 0.16]}>
          <div className="text-center">
            <h1 className="font-headline text-4xl md:text-8xl text-pimenta-light tracking-tighter">
              Resolvemos problemas.
            </h1>
          </div>
        </ScrollStage>

        {/* CENA 2 — ESCALA */}
        <ScrollStage progress={smoothProgress} range={[0.16, 0.32]}>
          <div className="text-center">
            <p className="font-headline text-3xl md:text-7xl text-pimenta-teal tracking-tighter">
              Crescer com controle é raro.
            </p>
          </div>
        </ScrollStage>

        {/* CENA 3 — POSICIONAMENTO */}
        <ScrollStage progress={smoothProgress} range={[0.32, 0.48]}>
          <div className="text-center max-w-4xl">
            <p className="font-conceptual text-2xl md:text-5xl text-pimenta-light leading-snug">
              Onde todos falam, <br/> quem pensa se destaca.
            </p>
          </div>
        </ScrollStage>

        {/* CENA 4 — PERFORMANCE */}
        <ScrollStage progress={smoothProgress} range={[0.48, 0.64]}>
          <div className="text-center max-w-4xl">
            <p className="font-conceptual text-2xl md:text-5xl text-pimenta-light leading-snug">
              Crescimento que se sustenta <br/> sem depender de fôlego.
            </p>
          </div>
        </ScrollStage>

        {/* CENA 5 — OPERAÇÃO */}
        <ScrollStage progress={smoothProgress} range={[0.64, 0.82]}>
          <div className="text-center">
            <h2 className="font-headline text-5xl md:text-[12vw] text-pimenta-light/10 uppercase tracking-tighter">
              SISTEMA.
            </h2>
          </div>
        </ScrollStage>

        {/* CENA 6 — FECHAMENTO */}
        <ScrollStage progress={smoothProgress} range={[0.82, 1.0]}>
          <div className="text-center">
            <p className="font-headline text-3xl md:text-7xl text-pimenta-teal tracking-tighter">
              É aí que atuamos.
            </p>
          </div>
        </ScrollStage>

      </main>
    </div>
  );
};
