
import React from 'react';
import { motion, useTransform, MotionValue } from 'framer-motion';

export const SceneE4: React.FC<{ progress: MotionValue<number> }> = ({ progress }) => {
  const opacity = useTransform(progress, [0.2, 0.5, 1], [0, 1, 1]);
  const letterSpacing = useTransform(progress, [0, 1], ["0.01em", "0.1em"]);

  return (
    <motion.div 
      style={{ opacity, letterSpacing }}
      className="max-w-4xl text-center px-6"
    >
      <p className="font-conceptual text-2xl md:text-4xl text-pimenta-light leading-relaxed">
        Acreditamos em um mercado onde marketing deixa de ser ruído e passa a ser <span className="text-pimenta-teal">infraestrutura estratégica</span> para negócios que desejam longevidade.
      </p>
    </motion.div>
  );
};
