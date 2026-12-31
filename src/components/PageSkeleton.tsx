import React from 'react';
import { motion } from 'framer-motion';
import { BrandMark } from './brand/BrandMark';
import { ease } from '../lib/motion';
import { useMotionPrefs } from '../context/MotionPrefsContext';

/**
 * Route-level loader centered around the Devanagari "प्र" BrandMark.
 */
export const PageSkeleton: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { reduce } = useMotionPrefs();

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0.15 : 0.35, ease: ease.out }}
      className={`w-full bg-[#000000] text-white min-h-screen flex items-center justify-center pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <BrandMark size={88} active={!reduce} />
    </motion.div>
  );
};
