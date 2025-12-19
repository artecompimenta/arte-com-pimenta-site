
import React from 'react';
import { motion, useTransform, MotionValue } from 'framer-motion';

export const SceneE1: React.FC<{ progress: MotionValue<number> }> = ({ progress }) => {
  const line1Opacity = useTransform(progress, [0.1, 0.3], [0, 1]);
  const line2Opacity = useTransform(progress, [0.35, 0.55], [0, 1]);
  const line3Opacity = useTransform(progress, [0.7, 0.9], [0, 1]);

  return (
    <div className="flex flex-col items-center justify-center text-center gap-4">
      <motion.p style={{ opacity: line1Opacity }} className="font-headline text-3xl md:text-5xl text-pimenta-light">
        Antes de qualquer estratégia,
      </motion.p>
      <motion.p style={{ opacity: line2Opacity }} className="font-headline text-3xl md:text-5xl text-pimenta-light">
        existe uma forma de pensar.
      </motion.p>
      <motion.p style={{ opacity: line3Opacity }} className="font-headline text-2xl md:text-3xl text-pimenta-teal mt-8 tracking-widest uppercase">
        Essa é a nossa.
      </motion.p>
    </div>
  );
};
