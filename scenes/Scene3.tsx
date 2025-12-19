
import React from 'react';
import { motion, useTransform, MotionValue } from 'framer-motion';
import { SceneProps } from '../types';

export const Scene3: React.FC<SceneProps & { progress: MotionValue<number> }> = ({ progress }) => {
  const textScale = useTransform(progress, [0, 1], [0.95, 1.05]);
  const blurValue = useTransform(progress, [0, 0.2, 0.8, 1], ["8px", "0px", "0px", "8px"]);

  return (
    <motion.div 
      style={{ scale: textScale, filter: `blur(${blurValue})` }}
      className="max-w-5xl px-8 text-center"
    >
      <h2 className="font-conceptual text-2xl md:text-4xl lg:text-5xl font-light text-pimenta-light leading-relaxed md:leading-[1.4]">
        A Arte com Pimenta atua onde marcas deixam de improvisar e passam a operar com <span className="text-pimenta-teal font-medium">clareza</span>. Estruturamos crescimento a partir de método, leitura de contexto e execução precisa.
      </h2>
    </motion.div>
  );
};
