
import React from 'react';
import { motion, useTransform, MotionValue } from 'framer-motion';

export const SceneE7: React.FC<{ progress: MotionValue<number> }> = ({ progress }) => {
  const y = useTransform(progress, [0, 1], [40, -40]);

  return (
    <motion.div style={{ y }} className="max-w-3xl text-center px-6">
      <p className="font-conceptual text-xl md:text-2xl text-pimenta-light leading-[1.8] opacity-80">
        Não acreditamos em atalhos, fórmulas prontas ou discursos inflados. Acreditamos em leitura de contexto, decisões conscientes e execução consistente ao longo do tempo.
      </p>
    </motion.div>
  );
};
