import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';
import { springs } from '../lib/motion';
import { useMotionPrefs } from '../context/MotionPrefsContext';

interface MarqueeProps {
  children: React.ReactNode;
  speed?: number; // seconds for one full pass
  direction?: 'left' | 'right';
  pauseOnHover?: boolean;
  gap?: string;
  className?: string;
  mask?: boolean;
}

export const Marquee: React.FC<MarqueeProps> = ({
  children,
  speed = 30,
  direction = 'left',
  pauseOnHover = true,
  gap = '80px',
  className = '',
  mask = true,
}) => {
  const { reduce } = useMotionPrefs();
  const containerRef = useRef<HTMLDivElement>(null);
  const copy1Ref = useRef<HTMLDivElement>(null);

  const [isInView, setIsInView] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const isInViewRef = useRef(true);
  const isHoveredRef = useRef(false);
  const loopWidthRef = useRef(0);
  const offsetRef = useRef(0);
  const initializedRightRef = useRef(false);

  const x = useMotionValue(0);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothedVelocity = useSpring(scrollVelocity, springs.tilt);

  const rawMultiplier = useTransform(smoothedVelocity, (v) => {
    const boost = Math.min(2.2, Math.max(0, Math.abs(v) / 1500));
    if (v >= 0) {
      return 1 + boost;
    }
    // Scrolling up slows the marquee slightly while maintaining forward flow
    return Math.max(0.45, 1 - boost * 0.25);
  });
  const easedMultiplier = useSpring(rawMultiplier, springs.tilt);

  // Measure loop width cleanly via ResizeObserver (no per-frame DOM reads)
  useEffect(() => {
    const copyEl = copy1Ref.current;
    if (!copyEl) return;

    const updateWidth = () => {
      const width = copyEl.offsetWidth;
      if (width > 0) {
        loopWidthRef.current = width;
        if (direction === 'right' && !initializedRightRef.current) {
          offsetRef.current = -width;
          initializedRightRef.current = true;
          x.set(-width);
        }
      }
    };

    updateWidth();

    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(updateWidth);
    ro.observe(copyEl);
    return () => ro.disconnect();
  }, [direction, x]);

  // Pause RAF when marquee is offscreen via IntersectionObserver
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          isInViewRef.current = entry.isIntersecting;
          setIsInView(entry.isIntersecting);
        }
      },
      { rootMargin: '120px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Drive MotionValue x via requestAnimationFrame without React re-renders
  useEffect(() => {
    if (reduce) {
      offsetRef.current = 0;
      x.set(0);
      return;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 64) / 1000;
      lastTime = now;

      const loopWidth = loopWidthRef.current;
      const shouldAdvance =
        loopWidth > 0 &&
        speed > 0 &&
        isInViewRef.current &&
        !(pauseOnHover && isHoveredRef.current);

      if (shouldAdvance) {
        const multiplier = easedMultiplier.get();
        const step = (loopWidth / speed) * dt * multiplier;

        if (direction === 'left') {
          offsetRef.current -= step;
          if (offsetRef.current <= -loopWidth) {
            offsetRef.current += loopWidth;
          }
        } else {
          offsetRef.current += step;
          if (offsetRef.current >= 0) {
            offsetRef.current -= loopWidth;
          }
        }

        x.set(offsetRef.current);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [reduce, speed, direction, pauseOnHover, easedMultiplier, x]);

  const handlePointerEnter = () => {
    if (!pauseOnHover) return;
    isHoveredRef.current = true;
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    if (!pauseOnHover) return;
    isHoveredRef.current = false;
    setIsHovered(false);
  };

  const isRunning = !reduce && isInView && !(pauseOnHover && isHovered);

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden w-full ${mask ? 'marquee-mask' : ''} ${className}`}
    >
      <motion.div
        style={{
          x,
          willChange: isRunning ? 'transform' : 'auto',
        }}
        className="flex w-max"
      >
        <div
          ref={copy1Ref}
          className="flex items-center shrink-0"
          style={{ gap, paddingRight: gap }}
        >
          {children}
        </div>
        <div
          className="flex items-center shrink-0"
          aria-hidden="true"
          style={{ gap, paddingRight: gap }}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
};
