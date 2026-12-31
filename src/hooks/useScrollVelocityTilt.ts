import { useScroll, useSpring, useTransform, useVelocity, type MotionValue } from 'framer-motion';
import { springs } from '../lib/motion';
import { useMotionPrefs } from '../context/MotionPrefsContext';

interface UseScrollVelocityTiltOptions {
  max?: number;
}

/**
 * Maps smoothed vertical scroll velocity to a clamped tilt angle in degrees.
 * Returns a MotionValue holding 0 when reduced motion is enabled.
 */
export function useScrollVelocityTilt({ max = 2.5 }: UseScrollVelocityTiltOptions = {}): MotionValue<number> {
  const { reduce, finePointer, isMobile } = useMotionPrefs();
  const { scrollY } = useScroll();
  const v = useVelocity(scrollY);
  const smooth = useSpring(v, springs.tilt);
  const safeMax = Math.max(0.001, Math.abs(max));
  const clamped = useTransform(smooth, [-3000, 0, 3000], [-safeMax, 0, safeMax], { clamp: true });

  return useTransform(() => (reduce || !finePointer || isMobile ? 0 : clamped.get()));
}
