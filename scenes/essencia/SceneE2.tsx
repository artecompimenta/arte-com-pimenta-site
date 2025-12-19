
import React from 'react';
import { motion, useTransform, MotionValue } from 'framer-motion';

export const SceneE2: React.FC<{ progress: MotionValue<number> }> = ({ progress }) => {
  const scale = useTransform(progress, [0, 1], [0.95, 1.05]);
  
  return (
    <motion.div style={{ scale }} className="max-w-4xl text-center px-6">
      <p className="font-conceptual text-2xl md:text-4xl text-pimenta-light leading-relaxed">
        A <span className="text-pimenta-teal font-medium">Arte com Pimenta</span> atua na interseção entre estratégia, criatividade e operação. Existimos para transformar marketing em um sistema claro, responsável e sustentável de crescimento.
      </p>
    </motion.div>
  );
};
