
import React from 'react';
import { motion, useTransform, MotionValue } from 'framer-motion';

export const SceneE5: React.FC<{ progress: MotionValue<number> }> = ({ progress }) => {
  const values = [
    "Clareza antes da escala.",
    "Processo antes da promessa.",
    "Pensamento antes da execução.",
    "Responsabilidade antes do volume."
  ];

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {values.map((v, i) => {
        const start = i * 0.25;
        const middle = start + 0.125;
        const end = (i + 1) * 0.25;
        const op = useTransform(progress, [start, middle, end], [0, 1, 0]);
        const y = useTransform(progress, [start, end], [20, -20]);

        return (
          <motion.div key={i} style={{ opacity: op, y }} className="absolute font-headline text-3xl md:text-6xl text-center text-pimenta-light tracking-tight">
            {v}
          </motion.div>
        );
      })}
    </div>
  );
};
