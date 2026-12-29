import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { springs } from '../../lib/motion';
import { useMotionPrefs } from '../../context/MotionPrefsContext';

interface MagneticContextValue {
  innerX: MotionValue<number>;
  innerY: MotionValue<number>;
}

const MagneticContext = createContext<MagneticContextValue | null>(null);

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
}

const EXPAND_PX = 40;
const PULL_FACTOR = 0.35;
const MAX_OFFSET = 12;

export const Magnetic: React.FC<MagneticProps> = ({ children, className = '' }) => {
  const { finePointer, reduce } = useMotionPrefs();
  const isActive = finePointer && !reduce;

  if (!isActive) {
    return className ? <span className={`inline-flex ${className}`}>{children}</span> : <>{children}</>;
  }

  return <ActiveMagnetic className={className}>{children}</ActiveMagnetic>;
};

const ActiveMagnetic: React.FC<MagneticProps> = ({ children, className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isNearRef = useRef(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, springs.magnetic);
  const springY = useSpring(rawY, springs.magnetic);

  const innerX = useTransform(() => springX.get() * 0.5);
  const innerY = useTransform(() => springY.get() * 0.5);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let isVisible = true;
    let observer: IntersectionObserver | null = null;

    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
          if (!isVisible && isNearRef.current) {
            isNearRef.current = false;
            rawX.set(0);
            rawY.set(0);
          }
        },
        { rootMargin: '80px' }
      );
      observer.observe(el);
    }

    const reset = () => {
      if (isNearRef.current) {
        isNearRef.current = false;
        rawX.set(0);
        rawY.set(0);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible || e.pointerType === 'touch') return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const inHitArea =
        e.clientX >= rect.left - EXPAND_PX &&
        e.clientX <= rect.right + EXPAND_PX &&
        e.clientY >= rect.top - EXPAND_PX &&
        e.clientY <= rect.bottom + EXPAND_PX;

      if (inHitArea) {
        isNearRef.current = true;
        setIsAnimating(true);
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const nextX = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, (e.clientX - cx) * PULL_FACTOR));
        const nextY = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, (e.clientY - cy) * PULL_FACTOR));
        rawX.set(nextX);
        rawY.set(nextY);
      } else {
        reset();
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointercancel', reset, { passive: true });
    window.addEventListener('blur', reset);

    return () => {
      observer?.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointercancel', reset);
      window.removeEventListener('blur', reset);
    };
  }, [rawX, rawY]);

  useEffect(() => {
    if (!isAnimating) return;

    const checkSettled = () => {
      if (!isNearRef.current && Math.abs(springX.get()) < 0.05 && Math.abs(springY.get()) < 0.05) {
        setIsAnimating(false);
      }
    };

    const unsubX = springX.on('change', checkSettled);
    const unsubY = springY.on('change', checkSettled);

    return () => {
      unsubX();
      unsubY();
    };
  }, [isAnimating, springX, springY]);

  return (
    <MagneticContext.Provider value={{ innerX, innerY }}>
      <motion.div
        ref={containerRef}
        style={{
          x: springX,
          y: springY,
          willChange: isAnimating ? 'transform' : 'auto',
        }}
        className={`inline-flex ${className}`}
      >
        {children}
      </motion.div>
    </MagneticContext.Provider>
  );
};

interface MagneticInnerProps {
  children: React.ReactNode;
  className?: string;
}

export const MagneticInner: React.FC<MagneticInnerProps> = ({
  children,
  className = 'inline-flex items-center justify-center',
}) => {
  const ctx = useContext(MagneticContext);

  if (!ctx) {
    return className ? <span className={className}>{children}</span> : <>{children}</>;
  }

  return (
    <motion.span style={{ x: ctx.innerX, y: ctx.innerY }} className={className}>
      {children}
    </motion.span>
  );
};
