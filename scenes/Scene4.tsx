
import React from 'react';
import { motion, useTransform, MotionValue } from 'framer-motion';
import { SceneProps } from '../types';

export const Scene4: React.FC<SceneProps & { progress: MotionValue<number> }> = ({ progress }) => {
  const words = ["Estratégia.", "Sistema.", "Processo.", "Evolução."];
  
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {words.map((word, i) => {
        const start = i * 0.25;
        const end = (i + 1) * 0.25;
        const middle = start + 0.125;
        
        // Appear and disappear sequentially
        const opacity = useTransform(progress, [start, middle, end], [0, 1, 0]);
        const scale = useTransform(progress, [start, end], [1.2, 0.8]);
        const z = useTransform(progress, [start, end], [100, -100]);

        return (
          <motion.div
            key={word}
            style={{ opacity, scale, z }}
            className="absolute font-headline text-5xl md:text-8xl lg:text-9xl text-pimenta-light tracking-tighter"
          >
            {word}
          </motion.div>
        );
      })}
    </div>
  );
};
