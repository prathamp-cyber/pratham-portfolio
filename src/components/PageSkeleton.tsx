import React from 'react';
import { motion } from 'framer-motion';
import { Skeleton } from './ui/Skeleton';
import { ease } from '../lib/motion';
import { useMotionPrefs } from '../context/MotionPrefsContext';

/**
 * Route-level skeleton fallback matching page container padding so transitions never jump.
 */
export const PageSkeleton: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { reduce } = useMotionPrefs();

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0.2 : 0.4, ease: ease.out }}
      className={`w-full bg-[#000000] text-white min-h-screen pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {/* Intro block matching page padding */}
      <section className="w-full pt-[200px] pb-12 sm:pb-16">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          {/* Eyebrow placeholder */}
          <Skeleton className="h-[16px] w-24 rounded-full mb-6" />

          {/* Heading-sized bar */}
          <Skeleton className="h-[clamp(44px,4.8vw,74px)] w-[min(760px,90%)] rounded-[18px] mb-8" />

          {/* 2-line muted bar */}
          <div className="space-y-3 max-w-[560px]">
            <Skeleton className="h-[20px] w-full rounded-full opacity-75" />
            <Skeleton className="h-[20px] w-[72%] rounded-full opacity-75" />
          </div>
        </div>
      </section>

      {/* 3 rows matching divider list layout */}
      <section className="w-full py-12 sm:py-16 border-t border-white/12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10 divide-y divide-white/12">
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className="py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <Skeleton className="h-[18px] w-32 rounded-full opacity-70" />
              <Skeleton className="h-[28px] w-64 sm:w-80 rounded-[12px]" />
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
};
