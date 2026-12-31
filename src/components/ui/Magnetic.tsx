import React, { createContext, useContext, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { springs } from '../../lib/motion';
import { useMotionPrefs } from '../../context/MotionPrefsContext';

interface MagneticContextValue {
  innerX: MotionValue<number>;
  innerY: MotionValue<number>;
  active: boolean;
}

const MagneticContext = createContext<MagneticContextValue | null>(null);

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  maxOffset?: number;
  hitExpansion?: number;
}

/**
 * Magnetic attraction wrapper with an expanded pointer hit area.
 * Active only for fine pointers without reduced motion; renders children untouched otherwise.
 */
export const Magnetic: React.FC<MagneticProps> = ({
  children,
  className = '',
  strength = 0.35,
  maxOffset = 12,
  hitExpansion = 40,
}) => {
  const { finePointer, reduce, isMobile } = useMotionPrefs();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, springs.magnetic);
  const y = useSpring(rawY, springs.magnetic);

  const innerX = useTransform(x, (v) => v * 0.5);
  const innerY = useTransform(y, (v) => v * 0.5);

  if (!finePointer || reduce || isMobile) {
    return <>{children}</>;
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;

    const clampedX = Math.max(-maxOffset, Math.min(maxOffset, dx * strength));
    const clampedY = Math.max(-maxOffset, Math.min(maxOffset, dy * strength));

    rawX.set(clampedX);
    rawY.set(clampedY);
  };

  const handlePointerEnter = () => {
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <MagneticContext.Provider value={{ innerX, innerY, active: true }}>
      <div
        ref={containerRef}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`relative inline-flex ${className}`}
      >
        {/* Invisible expanded hit area (+40px around the element) */}
        <span
          aria-hidden="true"
          style={{ inset: `-${hitExpansion}px` }}
          className="absolute z-0 pointer-events-auto"
        />

        <motion.div
          style={{
            x,
            y,
            willChange: isHovered ? 'transform' : 'auto',
          }}
          className="relative z-[1] inline-flex w-full"
        >
          {children}
        </motion.div>
      </div>
    </MagneticContext.Provider>
  );
};

interface MagneticInnerProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Inner content parallax layer (adds an extra 0.5x magnetic offset).
 */
export const MagneticInner: React.FC<MagneticInnerProps> = ({ children, className = '' }) => {
  const ctx = useContext(MagneticContext);
  const { finePointer, reduce, isMobile } = useMotionPrefs();

  if (!ctx || !ctx.active || !finePointer || reduce || isMobile) {
    return className ? <span className={className}>{children}</span> : <>{children}</>;
  }

  return (
    <motion.span
      style={{ x: ctx.innerX, y: ctx.innerY }}
      className={`inline-flex items-center justify-center ${className}`}
    >
      {children}
    </motion.span>
  );
};
