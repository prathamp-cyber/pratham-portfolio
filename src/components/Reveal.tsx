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
  const { reduce } = useMotionPrefs();

  if (staggerChildren !== undefined) {
    return (
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-10%' }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: reduce ? 0 : staggerChildren,
              delayChildren: reduce ? 0 : delay,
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
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={
        reduce
          ? { duration: 0.2 }
          : {
              duration: 0.8,
              delay,
              ease: ease.out,
            }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
};
