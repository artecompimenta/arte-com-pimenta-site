
import React from 'react';
import { motion, useTransform, MotionValue } from 'framer-motion';

export const SceneE6: React.FC<{ progress: MotionValue<number> }> = ({ progress }) => {
  const axioms = [
    "Crescimento não é um objetivo. É uma consequência.",
    "Estratégia não é opinião. É escolha.",
    "Criatividade sem direção é desperdício.",
    "Dados sem interpretação são silêncio.",
    "O simples exige mais inteligência."
  ];

  return (
    <div className="flex flex-col items-start gap-12 max-w-4xl px-8">
      {axioms.map((a, i) => {
        const start = i * 0.15;
        const end = start + 0.3;
        const op = useTransform(progress, [start, end], [0, 1]);
        const x = useTransform(progress, [start, end], [-30, 0]);

        return (
          <motion.div key={i} style={{ opacity: op, x }} className="flex gap-6 items-baseline">
            <span className="font-headline text-pimenta-teal text-sm opacity-50">0{i+1}</span>
            <p className="font-headline text-2xl md:text-4xl text-pimenta-light tracking-tighter">
              {a}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
};
