
import React from 'react';
import { motion, useTransform, MotionValue } from 'framer-motion';

export const SceneE3: React.FC<{ progress: MotionValue<number> }> = ({ progress }) => {
  const missionOpacity = useTransform(progress, [0.1, 0.3, 1], [0, 1, 1]);
  const textOpacity = useTransform(progress, [0.4, 0.6, 1], [0, 1, 1]);

  return (
    <div className="flex flex-col items-center gap-12">
      <motion.span 
        style={{ opacity: missionOpacity }}
        className="font-headline text-sm tracking-[0.8em] uppercase text-pimenta-teal"
      >
        Missão
      </motion.span>
      <motion.p 
        style={{ opacity: textOpacity }}
        className="font-conceptual text-2xl md:text-4xl text-pimenta-light max-w-3xl text-center leading-relaxed"
      >
        Estruturar crescimento com método, leitura de contexto e execução precisa, ajudando marcas a tomarem decisões melhores em ambientes complexos.
      </motion.p>
    </div>
  );
};
