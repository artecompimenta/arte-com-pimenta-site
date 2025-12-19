
import React from 'react';
import { motion, useTransform, MotionValue } from 'framer-motion';
import { SceneProps } from '../types';

export const Scene1: React.FC<SceneProps & { progress: MotionValue<number> }> = ({ progress }) => {
  const line1Opacity = useTransform(progress, [0, 0.2, 0.4], [0, 1, 1]);
  const line2Opacity = useTransform(progress, [0.5, 0.7, 0.9], [0, 1, 1]);
  
  const line1X = useTransform(progress, [0, 0.4], [10, 0]);
  const line2X = useTransform(progress, [0.5, 0.9], [10, 0]);

  return (
    <div className="flex flex-col items-center justify-center gap-4 text-center">
      <motion.h1 
        style={{ opacity: line1Opacity, x: line1X }}
        className="font-headline text-4xl md:text-7xl lg:text-8xl tracking-tighter text-pimenta-light"
      >
        Marketing não é <br className="md:hidden" /> comunicação.
      </motion.h1>
      <motion.p 
        style={{ opacity: line2Opacity, x: line2X }}
        className="font-headline text-4xl md:text-7xl lg:text-8xl tracking-tighter text-pimenta-teal"
      >
        É tomada de decisão.
      </motion.p>
    </div>
  );
};
