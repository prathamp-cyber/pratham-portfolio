export const ease = {
  out: [0.22, 1, 0.36, 1] as const,
  inOut: [0.76, 0, 0.24, 1] as const,
  soft: [0.25, 0.1, 0.25, 1] as const,
};

export const duration = {
  fast: 0.25,
  base: 0.5,
  slow: 0.9,
} as const;

export const springs = {
  soft: { type: 'spring' as const, stiffness: 120, damping: 20, mass: 0.8 },
  magnetic: { type: 'spring' as const, stiffness: 220, damping: 18, mass: 0.4 },
  tilt: { type: 'spring' as const, stiffness: 150, damping: 30, mass: 0.6 },
  pill: { type: 'spring' as const, stiffness: 380, damping: 34 },
  squash: { type: 'spring' as const, stiffness: 520, damping: 22 },
} as const;
