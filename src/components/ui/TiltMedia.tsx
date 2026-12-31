import React from 'react';
import { motion, useTransform, type MotionValue } from 'framer-motion';
import { useScrollVelocityTilt } from '../../hooks/useScrollVelocityTilt';
import { useMotionPrefs } from '../../context/MotionPrefsContext';

interface TiltMediaProps {
  children: React.ReactNode;
  tilt?: MotionValue<number>;
  max?: number;
  className?: string;
}

/**
 * Applies scroll-velocity skewY and 0.4x rotateZ exclusively to media wrappers.
 * Disabled automatically when reduced motion is enabled.
 */
export const TiltMedia: React.FC<TiltMediaProps> = ({
  children,
  tilt,
  max = 2.5,
  className = '',
}) => {
  const { reduce, finePointer, isMobile } = useMotionPrefs();
  const disableTilt = reduce || !finePointer || isMobile;
  const fallbackTilt = useScrollVelocityTilt({ max });
  const activeTilt = tilt ?? fallbackTilt;
  const rotateZ = useTransform(activeTilt, (v) => (disableTilt ? 0 : v * 0.4));

  if (disableTilt) {
    return className ? <div className={className}>{children}</div> : <>{children}</>;
  }

  return (
    <motion.div
      style={{
        skewY: activeTilt,
        rotateZ,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
