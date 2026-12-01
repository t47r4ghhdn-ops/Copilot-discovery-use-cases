import type { Workshop } from '../../../types';

export interface StepProps {
  workshop: Workshop;
  update: (fn: (w: Workshop) => Workshop) => void;
}
