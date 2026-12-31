import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useMotionPrefs } from '../../context/MotionPrefsContext';

/**
 * Fixed 2px top red scroll progress hairline hidden while the hero is mostly in view or when reduced motion is active.
 */
export const ScrollProgress: React.FC = () => {
  const { reduce } = useMotionPrefs();
  const { scrollY, scrollYProgress } = useScroll();

  const scaleX = useTransform(() => {
    const p = scrollYProgress.get();
    return Number.isFinite(p) ? Math.min(1, Math.max(0, p)) : 0;
  });

  const opacity = useTransform(() => {
    const y = scrollY.get();
    const vh = typeof window !== 'undefined' && window.innerHeight > 0 ? window.innerHeight : 800;
    const start = vh * 0.45;
    const end = vh * 0.65;
    if (y <= start) return 0;
    if (y >= end) return 1;
    return (y - start) / (end - start);
  });

  if (reduce) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        opacity,
        transformOrigin: 'left',
        top: 'env(safe-area-inset-top, 0px)',
        left: 'env(safe-area-inset-left, 0px)',
        right: 'env(safe-area-inset-right, 0px)',
        backgroundColor: 'var(--red-500)',
        boxShadow: '0 0 12px var(--red-glow)',
      }}
      className="pointer-events-none fixed z-[65] h-[2px]"
    />
  );
};
