import React, { useEffect, useRef, useState } from 'react';
import { animate, AnimatePresence, motion, useMotionValue } from 'framer-motion';
import { ease } from '../../lib/motion';
import { useMotionPrefs } from '../../context/MotionPrefsContext';

interface HoldButtonProps {
  holdMs?: number;
  onConfirm: () => boolean | void | Promise<boolean | void>;
  label: string;
  hint?: string;
  className?: string;
}

type HoldPhase = 'idle' | 'holding' | 'downloading' | 'done' | 'unavailable';

/**
 * Press-and-hold outlined pill button with linear left-to-right fill,
 * haptic feedback, and reduced-motion single-click fallback.
 */
export const HoldButton: React.FC<HoldButtonProps> = ({
  holdMs = 900,
  onConfirm,
  label,
  hint = 'Hold to download',
  className = '',
}) => {
  const { reduce, finePointer } = useMotionPrefs();

  const [phase, setPhase] = useState<HoldPhase>('idle');
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const progress = useMotionValue(0);
  const animControlsRef = useRef<ReturnType<typeof animate> | null>(null);
  const resetTimerRef = useRef<number | null>(null);
  const phaseRef = useRef<HoldPhase>('idle');

  const updatePhase = (next: HoldPhase) => {
    phaseRef.current = next;
    setPhase(next);
  };

  useEffect(() => {
    return () => {
      animControlsRef.current?.stop();
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const triggerConfirmed = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate?.(12);
    }

    updatePhase('downloading');
    const result = await onConfirm();

    if (result === false) {
      updatePhase('unavailable');
    } else {
      updatePhase('done');
    }

    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }

    resetTimerRef.current = window.setTimeout(() => {
      animControlsRef.current?.stop();
      animControlsRef.current = animate(progress, 0, {
        duration: reduce ? 0.15 : 0.3,
        ease: ease.out,
      });
      updatePhase('idle');
    }, 2400);
  };

  const startHold = () => {
    if (reduce) return;
    if (phaseRef.current !== 'idle') return;

    animControlsRef.current?.stop();
    updatePhase('holding');

    const current = progress.get();
    const remainingDuration = (holdMs / 1000) * Math.max(0.05, 1 - current);

    const controls = animate(progress, 1, {
      duration: remainingDuration,
      ease: 'linear',
      onComplete: () => {
        if (phaseRef.current === 'holding') {
          void triggerConfirmed();
        }
      },
    });
    animControlsRef.current = controls;
  };

  const cancelHold = () => {
    if (phaseRef.current !== 'holding') return;
    animControlsRef.current?.stop();
    updatePhase('idle');
    animControlsRef.current = animate(progress, 0, {
      duration: 0.3,
      ease: ease.out,
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reduce) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    startHold();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (reduce) return;
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      if (!e.repeat) {
        startHold();
      }
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (reduce) return;
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      cancelHold();
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!reduce) {
      e.preventDefault();
      return;
    }
    if (phaseRef.current === 'idle') {
      void triggerConfirmed();
    }
  };

  const displayLabel =
    phase === 'holding'
      ? 'Keep holding...'
      : phase === 'downloading'
      ? 'Downloading'
      : phase === 'done'
      ? 'Done'
      : phase === 'unavailable'
      ? 'Resume coming soon'
      : label;

  const isTouch = !finePointer;
  const showHoverHint = !reduce && !isTouch && Boolean(hint) && (isHovered || isFocused) && phase === 'idle';

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      <button
        type="button"
        onClick={handleClick}
        onPointerDown={handlePointerDown}
        onPointerUp={cancelHold}
        onPointerLeave={() => {
          setIsHovered(false);
          cancelHold();
        }}
        onPointerEnter={() => setIsHovered(true)}
        onPointerCancel={cancelHold}
        onFocus={() => setIsFocused(true)}
        onBlur={() => {
          setIsFocused(false);
          cancelHold();
        }}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        onContextMenu={(e) => e.preventDefault()}
        style={{
          WebkitTouchCallout: 'none',
          WebkitUserSelect: 'none',
          userSelect: 'none',
        }}
        aria-live="polite"
        className="touch-press relative isolate overflow-hidden inline-flex items-center justify-center w-full sm:w-auto min-w-[205px] h-[56px] sm:h-auto px-[28px] py-[16px] rounded-full text-[16px] font-medium bg-[#000000] text-white border border-white/20 hover:border-[var(--red-500)] active:border-[var(--red-500)] transition-colors cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] touch-manipulation"
      >
        {/* Linear Left-to-Right Red Fill Layer */}
        {!reduce && (
          <motion.span
            aria-hidden="true"
            style={{
              scaleX: progress,
              transformOrigin: 'left',
            }}
            className="absolute inset-0 bg-[var(--red-500)] pointer-events-none"
          />
        )}

        {/* Crisp white label across dark and red fill */}
        <span className="relative z-10 text-white pointer-events-none">
          {displayLabel}
        </span>
      </button>

      {/* Permanent hint on touch devices */}
      {isTouch && !reduce && (
        <span className="mt-2.5 text-[13px] text-[#8a8a8a] text-center select-none pointer-events-none">
          Press and hold to download
        </span>
      )}

      {/* Hover / Focus Hint on desktop */}
      <AnimatePresence>
        {showHoverHint && (
          <motion.span
            initial={{ opacity: 0, y: -2 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -2 }}
            transition={{ duration: 0.2, ease: ease.out }}
            className="absolute top-full left-1/2 -translate-x-1/2 mt-2 inline-flex items-center gap-1.5 text-[12px] text-[#8a8a8a] whitespace-nowrap pointer-events-none select-none"
          >
            <span aria-hidden="true" className="w-[6px] h-[6px] rounded-full bg-[var(--red-500)] shrink-0" />
            <span>{hint}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
};
