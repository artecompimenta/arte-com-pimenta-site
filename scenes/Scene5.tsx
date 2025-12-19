
import React from 'react';
import { motion, useTransform, MotionValue } from 'framer-motion';
import { SceneProps } from '../types';

export const Scene5: React.FC<SceneProps & { progress: MotionValue<number> }> = ({ progress }) => {
  const textOpacity = useTransform(progress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const logoOpacity = useTransform(progress, [0.4, 0.6, 1], [0, 1, 1]);
  const logoScale = useTransform(progress, [0.4, 1], [0.9, 1]);

  return (
    <div className="flex flex-col items-center justify-center gap-16 md:gap-24 text-center px-4">
      <motion.p 
        style={{ opacity: textOpacity }}
        className="font-conceptual text-xl md:text-3xl text-pimenta-light max-w-2xl"
      >
        Operamos conectados ao maior ecossistema de marketing do Brasil.
      </motion.p>
      
      <motion.div 
        style={{ opacity: logoOpacity, scale: logoScale }}
        className="flex flex-col items-center gap-4"
      >
        {/* Placeholder for Centriu Logo - High elegance approach */}
        <div className="w-12 h-12 rounded-full border border-pimenta-light/20 flex items-center justify-center mb-2">
            <div className="w-2 h-2 bg-pimenta-teal rounded-full animate-pulse" />
        </div>
        <span className="font-headline text-2xl tracking-[0.5em] uppercase text-pimenta-light/40">Centriu</span>
      </motion.div>
    </div>
  );
};
