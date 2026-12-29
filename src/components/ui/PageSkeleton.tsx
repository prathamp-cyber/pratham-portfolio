import React from 'react';
import { motion } from 'framer-motion';
import { ease, getMotionDuration } from '../../lib/motion';
import { useMotionPrefs } from '../../context/MotionPrefsContext';
import { Skeleton } from './Skeleton';

export const PageSkeleton: React.FC = () => {
  const { reduce } = useMotionPrefs();

  return (
    <motion.div
      aria-busy="true"
      aria-label="Loading page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: getMotionDuration(0.4, reduce), ease: ease.out }}
      className="w-full bg-[#000000] text-white min-h-screen"
    >
      <div className="w-full pt-[200px] pb-16 sm:pb-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          {/* Heading-sized bar */}
          <Skeleton className="h-[clamp(44px,4.5vw,76px)] w-[82%] max-w-[680px] rounded-[18px] mb-8" />

          {/* 2-line muted bar */}
          <div className="space-y-3 mb-16 max-w-[560px]">
            <Skeleton className="h-[20px] w-full rounded-full opacity-70" />
            <Skeleton className="h-[20px] w-[68%] rounded-full opacity-70" />
          </div>

          {/* 3 rows */}
          <div className="divide-y divide-white/12 border-y border-white/12">
            {[0, 1, 2].map((row) => (
              <div key={row} className="py-8 flex items-center justify-between gap-6">
                <Skeleton className="h-[28px] w-[46%] max-w-[360px] rounded-[12px]" />
                <Skeleton className="h-[20px] w-[22%] max-w-[160px] rounded-full opacity-70" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
