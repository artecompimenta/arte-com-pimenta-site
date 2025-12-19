
import React, { useRef } from 'react';
import { useScroll, useSpring, motion, useTransform } from 'framer-motion';
import { ScrollStage } from '../components/ScrollSystem';

export const EssenciaView: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 35, damping: 30 });

  // Custom transforms
  const s2Scale = useTransform(smoothProgress, [0.11, 0.22], [1, 8]);
  const s5Scale = useTransform(smoothProgress, [0.44, 0.55], [0.8, 1.5]);

  return (
    <div ref={containerRef} className="relative h-[1600vh]">
      <main className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden px-8 md:px-24">
        
        {/* CENA 1 — SILÊNCIO */}
        <ScrollStage progress={smoothProgress} range={[0, 0.11]}>
          <div className="text-center">
            <p className="font-headline text-3xl md:text-7xl text-pimenta-light">
              Uma forma de pensar.
            </p>
          </div>
        </ScrollStage>

        {/* CENA 2 — TENSÃO */}
        <ScrollStage progress={smoothProgress} range={[0.11, 0.22]}>
          <motion.div style={{ scale: s2Scale }} className="text-center opacity-10">
            <span className="font-headline text-5xl md:text-[15vw] text-pimenta-light whitespace-nowrap">ESTRUTURA</span>
          </motion.div>
        </ScrollStage>

        {/* CENA 3 — RUPTURA */}
        <ScrollStage progress={smoothProgress} range={[0.22, 0.33]}>
          <div className="text-center max-w-5xl">
            <h2 className="font-headline text-5xl md:text-[10vw] text-pimenta-teal tracking-tighter leading-none">
              Não somos uma agência.
            </h2>
          </div>
        </ScrollStage>

        {/* CENA 4 — CLAREZA */}
        <ScrollStage progress={smoothProgress} range={[0.33, 0.44]}>
          <div className="max-w-4xl text-center">
            <p className="font-conceptual text-2xl md:text-5xl text-pimenta-light leading-snug">
              Somos um <span className="text-pimenta-teal">sistema de decisão</span> para o crescimento.
            </p>
          </div>
        </ScrollStage>

        {/* CENA 5 — MISSÃO */}
        <ScrollStage progress={smoothProgress} range={[0.44, 0.55]}>
          <motion.div style={{ scale: s5Scale }} className="text-center px-6">
            <p className="font-headline text-2xl md:text-6xl text-pimenta-light leading-tight">
              Transformar decisões dispersas em sistemas claros.
            </p>
          </motion.div>
        </ScrollStage>

        {/* CENA 6 — VALORES (SINGLE FOCUS) */}
        <ScrollStage progress={smoothProgress} range={[0.55, 0.77]}>
          <div className="relative w-full h-full flex items-center justify-center">
             <SingleValue word="Clareza antes da escala." progress={smoothProgress} range={[0.55, 0.605]} />
             <SingleValue word="Processo antes da promessa." progress={smoothProgress} range={[0.605, 0.66]} />
             <SingleValue word="Pensamento antes da execução." progress={smoothProgress} range={[0.66, 0.715]} />
             <SingleValue word="Responsabilidade antes do volume." progress={smoothProgress} range={[0.715, 0.77]} />
          </div>
        </ScrollStage>

        {/* CENA 7 — AXIOMAS (TENSÃO) */}
        <ScrollStage progress={smoothProgress} range={[0.77, 0.88]}>
          <div className="text-center">
            <p className="font-headline text-3xl md:text-8xl text-pimenta-light/20 tracking-tighter uppercase">
              O simples exige inteligência.
            </p>
          </div>
        </ScrollStage>

        {/* CENA 8 — DISSOLUÇÃO */}
        <ScrollStage progress={smoothProgress} range={[0.88, 1.0]}>
          <div className="text-center">
            <h2 className="font-headline text-4xl md:text-8xl text-pimenta-teal tracking-tighter">
              Pensar bem muda tudo.
            </h2>
          </div>
        </ScrollStage>

      </main>
    </div>
  );
};

const SingleValue: React.FC<{ word: string, progress: any, range: [number, number] }> = ({ word, progress, range }) => {
  const stageProgress = useTransform(progress, range, [0, 1]);
  const opacity = useTransform(stageProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(stageProgress, [0, 1], [20, -20]);

  return (
    <motion.div 
      style={{ opacity, y }}
      className="absolute font-headline text-4xl md:text-7xl text-pimenta-light text-center max-w-4xl tracking-tighter"
    >
      {word}
    </motion.div>
  );
};
