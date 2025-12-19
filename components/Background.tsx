
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface BackgroundProps {
  view: 'home' | 'essencia';
}

export const Background: React.FC<BackgroundProps> = ({ view }) => {
  const { scrollYProgress } = useScroll();
  
  // Custom BG behavior for Essencia Scene 4
  const bgColor = useTransform(
    scrollYProgress,
    view === 'essencia' ? [0.35, 0.45, 0.55] : [0.6, 0.8, 1],
    view === 'essencia' ? ['#434444', '#555656', '#434444'] : ['#434444', '#4a4b4b', '#434444']
  );

  return (
    <motion.div 
      style={{ backgroundColor: bgColor }}
      className="fixed inset-0 -z-10 overflow-hidden"
    >
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
          rotate: [0, 45, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -top-1/4 -right-1/4 w-[80vw] h-[80vw] rounded-full blur-[120px] bg-pimenta-teal opacity-[0.03]"
      />
      
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          x: [0, -40, 0],
          y: [0, 60, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -bottom-1/4 -left-1/4 w-[70vw] h-[70vw] rounded-full blur-[150px] bg-pimenta-light opacity-[0.02]"
      />

      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
    </motion.div>
  );
};
