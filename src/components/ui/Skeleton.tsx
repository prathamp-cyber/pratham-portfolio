import React from 'react';
import { useMotionPrefs } from '../../context/MotionPrefsContext';

interface SkeletonProps {
  className?: string;
  style?: React.CSSProperties;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '', style }) => {
  const { reduce } = useMotionPrefs();

  return (
    <div
      aria-hidden="true"
      style={style}
      className={`relative overflow-hidden bg-[#0f0f0f] rounded-[inherit] ${
        reduce ? '' : 'skeleton-shimmer'
      } ${className}`}
    />
  );
};
