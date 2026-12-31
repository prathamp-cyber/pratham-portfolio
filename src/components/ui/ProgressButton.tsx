import React, { useEffect, useRef, useState } from 'react';
import { animate, AnimatePresence, motion, useMotionValue } from 'framer-motion';
import { ease } from '../../lib/motion';
import { useMotionPrefs } from '../../context/MotionPrefsContext';

export type ProgressButtonState = 'idle' | 'loading' | 'success' | 'error';

interface ProgressButtonProps {
  state: ProgressButtonState;
  label: string;
  onClick?: () => void;
  onSuccessComplete?: () => void;
  onErrorComplete?: () => void;
  type?: 'button' | 'submit';
  className?: string;
}

/**
 * Submit pill that morphs into a minimalist progress bar, draws a checkmark on success,
 * or shakes and reverts on error.
 */
export const ProgressButton: React.FC<ProgressButtonProps> = ({
  state,
  label,
  onClick,
  onSuccessComplete,
  onErrorComplete,
  type = 'submit',
  className = '',
}) => {
  const { reduce } = useMotionPrefs();
  const progress = useMotionValue(0);

  const [successPhase, setSuccessPhase] = useState<'completing' | 'circle'>('completing');
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  };

  useEffect(() => {
    clearTimers();

    if (state === 'idle') {
      setSuccessPhase('completing');
      progress.set(0);
      return;
    }

    if (state === 'loading') {
      setSuccessPhase('completing');
      progress.set(0);
      const controls = animate(progress, 0.85, {
        duration: reduce ? 0.2 : 1.6,
        ease: ease.out,
      });
      return () => controls.stop();
    }

    if (state === 'success') {
      const controls = animate(progress, 1, {
        duration: reduce ? 0.2 : 0.3,
        ease: ease.out,
      });

      const toCircleTimer = window.setTimeout(() => {
        setSuccessPhase('circle');
      }, reduce ? 150 : 300);

      const doneTimer = window.setTimeout(() => {
        onSuccessComplete?.();
      }, reduce ? 450 : 900);

      timersRef.current.push(toCircleTimer, doneTimer);
      return () => {
        controls.stop();
        clearTimers();
      };
    }

    if (state === 'error') {
      const resetTimer = window.setTimeout(() => {
        onErrorComplete?.();
      }, reduce ? 250 : 420);

      timersRef.current.push(resetTimer);
      return () => clearTimers();
    }
  }, [state, reduce, progress, onSuccessComplete, onErrorComplete]);

  const isTrack =
    state === 'loading' ||
    (state === 'success' && successPhase === 'completing') ||
    state === 'error';
  const isCircle = state === 'success' && successPhase === 'circle';
  const isDisabled = state === 'loading' || state === 'success';

  return (
    <div className={`relative w-full min-h-[56px] flex items-center justify-center ${className}`}>
      {/* Screen-reader status announcement */}
      <span className="sr-only" aria-live="polite">
        {state === 'loading' ? 'Sending message' : state === 'success' ? 'Message sent' : ''}
      </span>

      <motion.button
        type={type}
        onClick={onClick}
        disabled={isDisabled}
        aria-busy={state === 'loading'}
        animate={
          state === 'error' && !reduce
            ? { x: [0, -6, 6, -4, 4, 0] }
            : { x: 0 }
        }
        transition={
          state === 'error' && !reduce
            ? { duration: 0.35, ease: ease.out }
            : { duration: 0.2 }
        }
        className={`relative flex items-center justify-center overflow-hidden select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] ${
          isDisabled ? 'pointer-events-none cursor-default' : 'cursor-pointer'
        } ${
          isTrack
            ? 'w-full h-[10px] rounded-full bg-[rgba(255,45,61,0.28)]'
            : isCircle
            ? 'w-[56px] h-[56px] rounded-full bg-[#0b0b0b] border border-[var(--red-500)] text-white'
            : 'red-cta-btn group w-full h-[56px] rounded-full text-white'
        }`}
        style={{
          transitionProperty: isTrack || isCircle ? 'width, height, background-color, border-color' : 'background-color, transform, box-shadow',
          transitionDuration: reduce ? '0.2s' : '0.28s',
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {state === 'idle' && !reduce && (
          <span aria-hidden="true" className="red-cta-shine" />
        )}

        {/* Idle Label */}
        <AnimatePresence mode="wait">
          {state === 'idle' && (
            <motion.span
              key="label"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0.15 : 0.15 }}
              className="relative z-10 text-[18px] font-semibold text-white"
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>

        {/* Minimalist Progress Fill Bar */}
        {isTrack && (
          <motion.span
            aria-hidden="true"
            style={{
              scaleX: progress,
              transformOrigin: 'left',
            }}
            className={`absolute inset-0 rounded-full transition-colors duration-200 ${
              state === 'error' ? 'bg-[#ff7a7a]' : 'bg-white'
            }`}
          />
        )}

        {/* Success Checkmark Circle (white-on-dark with thin red ring) */}
        {isCircle && (
          <motion.svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-white"
            aria-hidden="true"
          >
            <motion.path
              d="M5 13l4 4L19 7"
              initial={{ pathLength: reduce ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: reduce ? 0.2 : 0.5, ease: ease.out }}
            />
          </motion.svg>
        )}
      </motion.button>
    </div>
  );
};
