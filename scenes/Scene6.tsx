
import React from 'react';
import { motion, useTransform, MotionValue } from 'framer-motion';
import { SceneProps } from '../types';

export const Scene6: React.FC<SceneProps & { progress: MotionValue<number> }> = ({ progress }) => {
  const opacity = useTransform(progress, [0, 0.4], [0, 1]);
  const y = useTransform(progress, [0, 1], [50, -50]);
  const letterSpacing = useTransform(progress, [0, 1], ["0.1em", "1.2em"]);

  return (
    <div className="flex flex-col items-center justify-center">
      <motion.div style={{ opacity, y }} className="flex flex-col items-center gap-12">
        <motion.h2 
          style={{ letterSpacing }}
          className="font-headline text-3xl md:text-6xl lg:text-7xl text-pimenta-light text-center whitespace-nowrap"
        >
          PENSAR VEM ANTES DE FAZER
        </motion.h2>
        
        {/* Infinite loop aesthetic element */}
        <motion.div 
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 rounded-full border border-pimenta-teal/30 flex items-center justify-center"
        >
            <div className="w-1 h-8 bg-gradient-to-b from-pimenta-teal to-transparent" />
        </motion.div>
      </motion.div>
      
      {/* Subtle bottom attribution */}
      <motion.div 
        style={{ opacity: useTransform(progress, [0.8, 1], [0, 0.4]) }}
        className="absolute bottom-12 font-conceptual text-[10px] tracking-widest uppercase text-pimenta-light"
      >
        Arte com Pimenta — 2024
      </motion.div>
    </div>
  );
};
