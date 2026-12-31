import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { useMotionPrefs } from '../../context/MotionPrefsContext';
import { ease, springs } from '../../lib/motion';
import './GlowCard.css';

const DEFAULT_GLOW_RADIUS_PX = 260;
const SCAN_DURATION_S = 0.9;

type GlowCardElement = 'div' | 'article' | 'li' | 'section';

export interface GlowCardProps {
  as?: GlowCardElement;
  className?: string;
  tiltMax?: number;
  scan?: boolean;
  innerGlow?: boolean;
  glowRadius?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

const MOTION_TAGS = {
  div: motion.div,
  article: motion.article,
  li: motion.li,
  section: motion.section,
} as const;

/**
 * Reusable cursor-tracked red border/inner glow card with optional 3D tilt and one-time enter scan line.
 */
export const GlowCard: React.FC<GlowCardProps> = ({
  as = 'div',
  className = '',
  tiltMax = 3,
  scan = true,
  innerGlow = true,
  glowRadius = DEFAULT_GLOW_RADIUS_PX,
  style,
  children,
}) => {
  const { reduce, finePointer, isMobile } = useMotionPrefs();
  const cardRef = useRef<HTMLDivElement>(null);
  const scanHeightRef = useRef<number>(420);

  const [isHovered, setIsHovered] = useState(false);
  const [scanTriggered, setScanTriggered] = useState(false);

  const isInView = useInView(cardRef, { once: true, margin: '-10%' });

  const allowInteractivePointer = finePointer && !isMobile;
  const enableTilt = allowInteractivePointer && !reduce && tiltMax > 0;
  const targetRotateX = useMotionValue(0);
  const targetRotateY = useMotionValue(0);
  const rotateX = useSpring(targetRotateX, springs.tilt);
  const rotateY = useSpring(targetRotateY, springs.tilt);

  const pointerRafRef = useRef<number | null>(null);
  const pendingPointerRef = useRef<{ mx: number; my: number; rx: number; ry: number } | null>(
    null
  );

  useEffect(() => {
    if (!scan || !isInView || scanTriggered || reduce) return;
    if (cardRef.current) {
      scanHeightRef.current = cardRef.current.offsetHeight || 420;
    }
    setScanTriggered(true);
  }, [scan, isInView, scanTriggered, reduce]);

  useEffect(() => {
    return () => {
      if (pointerRafRef.current !== null) {
        window.cancelAnimationFrame(pointerRafRef.current);
      }
    };
  }, []);

  const handlePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (!allowInteractivePointer || reduce || e.pointerType === 'touch') return;
    setIsHovered(true);
    if (enableTilt && cardRef.current) {
      cardRef.current.style.willChange = 'transform';
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!allowInteractivePointer || reduce || e.pointerType === 'touch') return;
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const nx = Math.max(-1, Math.min(1, (mx / rect.width - 0.5) * 2));
    const ny = Math.max(-1, Math.min(1, (my / rect.height - 0.5) * 2));

    pendingPointerRef.current = {
      mx,
      my,
      rx: tiltMax > 0 ? -ny * tiltMax : 0,
      ry: tiltMax > 0 ? nx * tiltMax : 0,
    };

    if (pointerRafRef.current === null) {
      pointerRafRef.current = window.requestAnimationFrame(() => {
        pointerRafRef.current = null;
        const next = pendingPointerRef.current;
        const el = cardRef.current;
        if (!next || !el) return;

        el.style.setProperty('--mx', `${next.mx.toFixed(1)}px`);
        el.style.setProperty('--my', `${next.my.toFixed(1)}px`);
        if (enableTilt) {
          targetRotateX.set(next.rx);
          targetRotateY.set(next.ry);
        }
      });
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    if (!allowInteractivePointer || reduce || e.pointerType === 'touch') return;
    if (pointerRafRef.current !== null) {
      window.cancelAnimationFrame(pointerRafRef.current);
      pointerRafRef.current = null;
    }
    setIsHovered(false);
    targetRotateX.set(0);
    targetRotateY.set(0);
    if (cardRef.current) {
      cardRef.current.style.willChange = 'auto';
    }
  };

  const pointerMode = allowInteractivePointer && !reduce ? 'fine' : !allowInteractivePointer ? 'coarse' : 'reduced';
  const MotionTag = MOTION_TAGS[as] as typeof motion.div;

  return (
    <MotionTag
      ref={cardRef}
      data-pointer={pointerMode}
      data-hovered={isHovered ? 'true' : 'false'}
      data-inner-glow={innerGlow ? 'true' : 'false'}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          ...(enableTilt
            ? {
                rotateX,
                rotateY,
                transformPerspective: 1000,
                transformStyle: 'preserve-3d',
              }
            : {}),
          '--glow-radius': `${glowRadius}px`,
          ...style,
        } as React.CSSProperties
      }
      className={`glow-card ${className}`}
    >
      {scan && scanTriggered && !reduce && (
        <motion.span
          aria-hidden="true"
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: [0, scanHeightRef.current],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: SCAN_DURATION_S,
            ease: ease.out,
            times: [0, 0.15, 0.85, 1],
          }}
          style={{
            background: 'linear-gradient(90deg, transparent, var(--red-500), transparent)',
            boxShadow: '0 0 18px var(--red-glow)',
          }}
          className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] z-20"
        />
      )}

      {children}
    </MotionTag>
  );
};
