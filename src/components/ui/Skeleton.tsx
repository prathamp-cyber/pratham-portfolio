import React from 'react';
import { useMotionPrefs } from '../../context/MotionPrefsContext';

interface SkeletonProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Dark shimmer skeleton block. Radius is inherited by default (`rounded-[inherit]`).
 * Disables shimmer beam when reduced motion is enabled.
 */
export const Skeleton: React.FC<SkeletonProps> = ({ className = '', style }) => {
  const { reduce } = useMotionPrefs();

  return (
    <div
      aria-hidden="true"
      style={style}
      className={`relative overflow-hidden bg-[#0f0f0f] rounded-[inherit] ${className}`}
    >
      {!reduce && (
        <span
          aria-hidden="true"
          className="skeleton-shimmer-beam pointer-events-none absolute inset-0"
        />
      )}
    </div>
  );
};
