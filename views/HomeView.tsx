
import React, { useRef } from 'react';
import { useScroll, useSpring, motion, useTransform } from 'framer-motion';
import { ScrollStage } from '../components/ScrollSystem';

export const HomeView: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  // Slower, more dampened spring for a "heavy", premium feel
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 35, damping: 30 });

  // Scene 2: Massive scale
  const marketingScale = useTransform(smoothProgress, [0.14, 0.28], [1, 12]);
  const marketingOpacity = useTransform(smoothProgress, [0.14, 0.24, 0.28], [1, 0.2, 0]);

  // Scene 3: Rupture scale and clip
  const ruptureScale = useTransform(smoothProgress, [0.28, 0.42], [0.8, 1.5]);

  return (
    <div ref={containerRef} className="relative h-[1400vh]">
      <main className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden px-8 md:px-24">
        
        {/* CENA 1 — DECLARAÇÃO DE POSTURA */}
        <ScrollStage progress={smoothProgress} range={[0, 0.14]}>
          <h1 className="font-headline text-5xl md:text-[12rem] text-pimenta-light tracking-tighter">
            Marketing.
          </h1>
        </ScrollStage>

        {/* CENA 2 — TENSÃO CONCEITUAL */}
        <ScrollStage progress={smoothProgress} range={[0.14, 0.28]}>
          <div className="relative w-full h-full flex items-center justify-center">
            <motion.span 
              style={{ scale: marketingScale, opacity: marketingOpacity }}
              className="font-headline text-5xl md:text-[12rem] text-pimenta-light tracking-tighter absolute"
            >
              Marketing.
            </motion.span>
            <div className="relative z-10 text-center">
              <p className="font-conceptual text-2xl md:text-5xl text-pimenta-teal tracking-[0.4em] uppercase">
                Não é comunicação.
              </p>
            </div>
          </div>
        </ScrollStage>

        {/* CENA 3 — RUPTURA */}
        <ScrollStage progress={smoothProgress} range={[0.28, 0.42]}>
          <motion.div style={{ scale: ruptureScale }} className="text-center">
            <h2 className="font-headline text-6xl md:text-[18rem] text-pimenta-light tracking-tighter leading-none">
              É <span className="text-pimenta-teal">decisão.</span>
            </h2>
          </motion.div>
        </ScrollStage>

        {/* CENA 4 — CLAREZA ESTRUTURAL */}
        <ScrollStage progress={smoothProgress} range={[0.42, 0.56]}>
          <div className="max-w-4xl text-center">
            <p className="font-conceptual text-2xl md:text-4xl text-pimenta-light leading-relaxed">
              Atuamos onde o improviso termina e a <span className="text-pimenta-teal">clareza</span> começa. Estruturamos crescimento como sistema.
            </p>
          </div>
        </ScrollStage>

        {/* CENA 5 — OPERAÇÃO DO PENSAMENTO */}
        <ScrollStage progress={smoothProgress} range={[0.56, 0.70]}>
          <div className="relative w-full h-full">
             <Keyword word="Estratégia" progress={smoothProgress} range={[0.56, 0.61]} />
             <Keyword word="Sistema" progress={smoothProgress} range={[0.61, 0.66]} />
             <Keyword word="Evolução" progress={smoothProgress} range={[0.66, 0.70]} />
          </div>
        </ScrollStage>

        {/* CENA 6 — AUTORIDADE CONTIDA */}
        <ScrollStage progress={smoothProgress} range={[0.70, 0.84]}>
          <div className="flex flex-col items-center gap-16">
            <p className="font-conceptual text-xl md:text-3xl text-pimenta-light/60 max-w-2xl text-center">
              Operamos conectados ao ecossistema Centriu.
            </p>
            <div className="w-12 h-[1px] bg-pimenta-teal/40" />
          </div>
        </ScrollStage>

        {/* CENA 7 — DISSOLUÇÃO */}
        <ScrollStage progress={smoothProgress} range={[0.84, 1.0]}>
          <div className="text-center">
            <h3 className="font-headline text-4xl md:text-8xl text-pimenta-teal tracking-tighter">
              Pensar vem antes.
            </h3>
          </div>
        </ScrollStage>

      </main>
    </div>
  );
};

const Keyword: React.FC<{ word: string, progress: any, range: [number, number] }> = ({ word, progress, range }) => {
  const stageProgress = useTransform(progress, range, [0, 1]);
  const opacity = useTransform(stageProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(stageProgress, [0, 1], [0.9, 1.1]);
  
  return (
    <motion.div 
      style={{ opacity, scale }}
      className="absolute inset-0 flex items-center justify-center font-headline text-5xl md:text-[15rem] text-pimenta-light/10 uppercase tracking-tighter pointer-events-none"
    >
      {word}
    </motion.div>
  );
};
