import React from 'react';
import { motion } from 'framer-motion';
import { ease } from '../lib/motion';
import { useMotionPrefs } from '../context/MotionPrefsContext';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  staggerChildren?: number;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  className = '',
  staggerChildren,
}) => {
  const { reduce, isMobile } = useMotionPrefs();

  if (staggerChildren !== undefined) {
    const effectiveStagger = reduce
      ? 0
      : isMobile
      ? Math.min(staggerChildren, 0.06)
      : staggerChildren;
    const effectiveDelay = reduce
      ? 0
      : isMobile
      ? Math.min(delay, 0.18)
      : delay;

    return (
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-10%' }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: effectiveStagger,
              delayChildren: effectiveDelay,
            },
          },
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: isMobile ? 20 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={
        reduce
          ? { duration: 0.2 }
          : {
              duration: isMobile ? 0.6 : 0.8,
              delay: isMobile ? Math.min(delay, 0.24) : delay,
              ease: ease.out,
            }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
};
