
import React from 'react';
import { motion, useTransform, MotionValue } from 'framer-motion';

export const SceneE8: React.FC<{ progress: MotionValue<number> }> = ({ progress }) => {
  const scale = useTransform(progress, [0, 1], [0.9, 1.1]);
  const opacity = useTransform(progress, [0.3, 0.7], [0, 1]);

  return (
    <motion.div style={{ scale, opacity }} className="text-center px-6">
      <h2 className="font-headline text-3xl md:text-6xl text-pimenta-teal leading-tight tracking-tighter">
        Pensar bem é a vantagem <br className="hidden md:block" /> mais difícil de copiar.
      </h2>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ delay: 2, duration: 4 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 font-conceptual text-[10px] tracking-[0.6em] uppercase text-pimenta-light whitespace-nowrap"
      >
        Arte com Pimenta — Silêncio Visual
      </motion.div>
    </motion.div>
  );
};
