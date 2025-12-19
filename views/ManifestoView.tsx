
import React, { useRef } from 'react';
import { useScroll, useSpring, motion, useTransform } from 'framer-motion';
import { ScrollStage } from '../components/ScrollSystem';

export const ManifestoView: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 35, damping: 30 });

  // Scene 1: Aggressive clip
  const s1X = useTransform(smoothProgress, [0, 0.125], ["10vw", "-80vw"]);
  
  // Scene 3: Confronto (Slower, heavier)
  const s3Scale = useTransform(smoothProgress, [0.25, 0.375], [0.9, 1.2]);

  return (
    <div ref={containerRef} className="relative h-[1300vh]">
      <main className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* CENA 1 — INTERRUPÇÃO */}
        <ScrollStage progress={smoothProgress} range={[0, 0.125]}>
          <motion.h1 
            style={{ x: s1X }}
            className="font-headline text-[20vw] md:text-[25vw] text-pimenta-light whitespace-nowrap"
          >
            Marketing não é entretenimento.
          </motion.h1>
        </ScrollStage>

        {/* CENA 2 — TENSÃO */}
        <ScrollStage progress={smoothProgress} range={[0.125, 0.25]}>
          <div className="text-center px-8">
            <p className="font-headline text-4xl md:text-8xl text-pimenta-teal tracking-tighter">
              Não é sobre atenção.
            </p>
          </div>
        </ScrollStage>

        {/* CENA 3 — CONFRONTO */}
        <ScrollStage progress={smoothProgress} range={[0.25, 0.375]}>
          <motion.div style={{ scale: s3Scale }} className="text-center px-8">
            <h2 className="font-headline text-5xl md:text-9xl text-pimenta-light tracking-tighter">
              É sobre decisões.
            </h2>
          </motion.div>
        </ScrollStage>

        {/* CENA 4 — DECLARAÇÃO */}
        <ScrollStage progress={smoothProgress} range={[0.375, 0.5]}>
          <div className="max-w-4xl text-center px-8">
            <p className="font-conceptual text-2xl md:text-5xl text-pimenta-light leading-tight">
              Marketing é clareza. <br className="hidden md:block"/> O resto é ruído.
            </p>
          </div>
        </ScrollStage>

        {/* CENA 5 — ATAQUE AO ÓBVIO */}
        <ScrollStage progress={smoothProgress} range={[0.5, 0.75]}>
          <div className="relative w-full h-full">
            <AxiomSlide text="Fórmulas não escalam." progress={smoothProgress} range={[0.5, 0.58]} />
            <AxiomSlide text="Promessas não sustentam." progress={smoothProgress} range={[0.58, 0.66]} />
            <AxiomSlide text="Volume não substitui método." progress={smoothProgress} range={[0.66, 0.75]} />
          </div>
        </ScrollStage>

        {/* CENA 6 — POSICIONAMENTO */}
        <ScrollStage progress={smoothProgress} range={[0.75, 0.875]}>
          <div className="text-center px-8">
            <p className="font-headline text-3xl md:text-7xl text-pimenta-teal tracking-tighter">
              Pensar antes de acelerar.
            </p>
          </div>
        </ScrollStage>

        {/* CENA 7 — DISSOLUÇÃO */}
        <ScrollStage progress={smoothProgress} range={[0.875, 1.0]}>
          <div className="text-center px-8">
            <p className="font-conceptual text-2xl md:text-4xl text-pimenta-light opacity-40 uppercase tracking-[0.5em]">
              Toda empresa precisa decidir.
            </p>
          </div>
        </ScrollStage>

      </main>
    </div>
  );
};

const AxiomSlide: React.FC<{ text: string, progress: any, range: [number, number] }> = ({ text, progress, range }) => {
  const stageProgress = useTransform(progress, range, [0, 1]);
  const opacity = useTransform(stageProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const x = useTransform(stageProgress, [0, 1], [10, -10]);

  return (
    <motion.div 
      style={{ opacity, x }}
      className="absolute inset-0 flex items-center justify-center font-headline text-5xl md:text-[10vw] text-pimenta-light tracking-tighter text-center px-4"
    >
      {text}
    </motion.div>
  );
};
