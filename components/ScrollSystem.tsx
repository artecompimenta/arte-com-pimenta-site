
import React from 'react';
import { motion, useTransform, MotionValue } from 'framer-motion';

interface ScrollStateWrapperProps {
  progress: MotionValue<number>;
  children: React.ReactNode;
  className?: string;
}

/**
 * Refined ScrollStateWrapper:
 * Focuses on extreme smoothness and extended silence.
 */
export const ScrollStateWrapper: React.FC<ScrollStateWrapperProps> = ({ progress, children, className = "" }) => {
  // Increased "silence" at the start and end of each stage (from 0.15 to 0.25)
  const opacity = useTransform(progress, [0, 0.25, 0.75, 1], [0, 1, 1, 0]);
  const scale = useTransform(progress, [0, 0.5, 1], [0.98, 1, 1.02]);
  const y = useTransform(progress, [0, 1], [10, -10]);
  const filter = useTransform(progress, [0, 0.2, 0.8, 1], ["blur(15px)", "blur(0px)", "blur(0px)", "blur(15px)"]);

  return (
    <motion.div 
      style={{ opacity, scale, y, filter }}
      className={`w-full h-full flex items-center justify-center ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface ScrollStageProps {
  progress: MotionValue<number>;
  range: [number, number];
  children: React.ReactNode;
}

export const ScrollStage: React.FC<ScrollStageProps> = ({ progress, range, children }) => {
  const stageProgress = useTransform(progress, range, [0, 1]);
  // Use a very narrow range for opacity to prevent overlaps during fast scrolling
  const opacity = useTransform(progress, 
    [range[0] - 0.005, range[0], range[1], range[1] + 0.005], 
    [0, 1, 1, 0]
  );

  return (
    <motion.div 
      style={{ opacity }}
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
    >
      <ScrollStateWrapper progress={stageProgress}>
        {children}
      </ScrollStateWrapper>
    </motion.div>
  );
};
