
import { MotionValue } from 'framer-motion';

export type ViewType = 'home' | 'essencia' | 'manifesto' | 'portfolio' | 'contato';

export interface SceneProps {
  progress: MotionValue<number>;
}

export enum ScrollState {
  Silence = 'silence',
  Tension = 'tension',
  Rupture = 'rupture',
  Clarity = 'clarity',
  Dissolution = 'dissolution'
}
