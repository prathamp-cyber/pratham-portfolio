export const ease = {
  out: [0.22, 1, 0.36, 1],
  inOut: [0.76, 0, 0.24, 1],
  soft: [0.25, 0.1, 0.25, 1],
} as const;

export const duration = {
  fast: 0.25,
  base: 0.5,
  slow: 0.9,
} as const;

export const springs = {
  soft: { type: 'spring', stiffness: 120, damping: 20, mass: 0.8 },
  magnetic: { type: 'spring', stiffness: 220, damping: 18, mass: 0.4 },
  tilt: { type: 'spring', stiffness: 150, damping: 30, mass: 0.6 },
  pill: { type: 'spring', stiffness: 380, damping: 34 },
  squash: { type: 'spring', stiffness: 520, damping: 22 },
} as const;

export const REDUCED_DURATION = 0.2;

export function getMotionDuration(value: number, reduce: boolean): number {
  return reduce ? REDUCED_DURATION : value;
}
