
import React from 'react';
import { motion, useTransform, MotionValue } from 'framer-motion';
import { SceneProps } from '../types';

export const Scene2: React.FC<SceneProps & { progress: MotionValue<number> }> = ({ progress }) => {
  const p1Opacity = useTransform(progress, [0.1, 0.25], [0, 1]);
  const p2Opacity = useTransform(progress, [0.35, 0.5], [0, 1]);
  const p3Opacity = useTransform(progress, [0.65, 0.8], [0, 1]);

  const p1Y = useTransform(progress, [0.1, 0.25], [20, 0]);
  const p2Y = useTransform(progress, [0.35, 0.5], [20, 0]);
  const p3Y = useTransform(progress, [0.65, 0.8], [20, 0]);

  return (
    <div className="flex flex-col items-center justify-center space-y-8 md:space-y-12 max-w-4xl px-4">
      <motion.p 
        style={{ opacity: p1Opacity, y: p1Y }}
        className="font-headline text-3xl md:text-5xl lg:text-6xl text-pimenta-light text-center leading-tight"
      >
        Crescimento é consequência.
      </motion.p>
      <motion.p 
        style={{ opacity: p2Opacity, y: p2Y }}
        className="font-headline text-3xl md:text-5xl lg:text-6xl text-pimenta-light text-center opacity-50 leading-tight"
      >
        Nunca o ponto de partida.
      </motion.p>
      <motion.p 
        style={{ opacity: p3Opacity, y: p3Y }}
        className="font-headline text-3xl md:text-5xl lg:text-6xl text-pimenta-teal text-center leading-tight"
      >
        O ponto de partida é a estratégia.
      </motion.p>
    </div>
  );
};
