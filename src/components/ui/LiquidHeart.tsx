import React, { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ease, springs } from '../../lib/motion';
import { useMotionPrefs } from '../../context/MotionPrefsContext';

interface LiquidHeartProps {
  storageKey: string;
  label?: string;
  showMicrocopy?: boolean;
  className?: string;
}

const HEART_PATH =
  'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';

// Seamless 2-period sine wave spanning x=0..48 for continuous horizontal loop (0 -> -24)
const WAVE_PATH =
  'M 0 3 Q 6 0 12 3 T 24 3 Q 30 0 36 3 T 48 3 L 48 12 L 0 12 Z';

function readLiked(key: string): boolean {
  try {
    return window.localStorage.getItem(key) === 'true';
  } catch {
    return false;
  }
}

/**
 * Interactive 44px SVG heart filled by two looping coral sine waves on like.
 * Persists state locally in localStorage with no counters.
 */
export const LiquidHeart: React.FC<LiquidHeartProps> = ({
  storageKey,
  label = 'Like this site',
  showMicrocopy = true,
  className = '',
}) => {
  const { reduce } = useMotionPrefs();
  const rawId = useId().replace(/:/g, '');
  const clipId = `liquid-heart-clip-${rawId}`;

  const [liked, setLiked] = useState<boolean>(() =>
    typeof window !== 'undefined' ? readLiked(storageKey) : false
  );
  const [pulseCount, setPulseCount] = useState(0);

  const toggle = () => {
    setLiked((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(storageKey, String(next));
      } catch {
        // Ignore storage restrictions
      }
      if (next && !reduce) {
        setPulseCount((c) => c + 1);
      }
      return next;
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <button
        type="button"
        role="button"
        aria-pressed={liked}
        aria-label={label}
        onClick={toggle}
        onKeyDown={handleKeyDown}
        className="relative w-[44px] h-[44px] rounded-full flex items-center justify-center cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)]"
      >
        {/* Expanding pulse ring on like */}
        <AnimatePresence>
          {pulseCount > 0 && !reduce && (
            <motion.span
              key={pulseCount}
              aria-hidden="true"
              initial={{ opacity: 0.5, scale: 1 }}
              animate={{ opacity: 0, scale: 1.8 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: ease.out }}
              className="pointer-events-none absolute inset-0 rounded-full border border-[rgba(255,45,61,0.5)]"
            />
          )}
        </AnimatePresence>

        {/* Heart SVG with squash bounce */}
        <motion.svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          aria-hidden="true"
          key={liked && !reduce ? `squash-${pulseCount}` : 'static'}
          initial={liked && !reduce && pulseCount > 0 ? { scale: 1 } : false}
          animate={
            liked && !reduce && pulseCount > 0
              ? { scale: [1, 1.15, 1] }
              : { scale: 1 }
          }
          transition={reduce ? { duration: 0.2 } : springs.squash}
          className="overflow-visible"
        >
          <defs>
            <clipPath id={clipId}>
              <path d={HEART_PATH} />
            </clipPath>
          </defs>

          {/* Clipped Liquid Fill & Sine Waves */}
          <g clipPath={`url(#${clipId})`}>
            {reduce ? (
              <motion.rect
                x="0"
                y="0"
                width="24"
                height="24"
                fill="var(--red-500)"
                initial={false}
                animate={{ opacity: liked ? 1 : 0 }}
                transition={{ duration: 0.2 }}
              />
            ) : (
              <motion.g
                initial={false}
                animate={{ y: liked ? 0 : 24 }}
                transition={{
                  duration: liked ? 1.1 : 0.7,
                  ease: ease.out,
                }}
              >
                {/* Main Red Liquid Body */}
                <rect x="0" y="3" width="24" height="24" fill="var(--red-500)" />

                {/* Amplitude decay group as heart fills */}
                <motion.g
                  style={{ transformOrigin: '12px 3px' }}
                  initial={false}
                  animate={{ scaleY: liked ? 0.65 : 1.25 }}
                  transition={{ duration: 1.1, ease: ease.out }}
                >
                  {/* Primary Wave (opacity 1, 3s endless loop) */}
                  <motion.path
                    d={WAVE_PATH}
                    fill="var(--red-500)"
                    animate={{ x: [0, -24] }}
                    transition={{
                      duration: 3,
                      ease: 'linear',
                      repeat: Infinity,
                    }}
                  />

                  {/* Secondary Offset Wave (opacity 0.55, 4.5s endless loop) */}
                  <motion.path
                    d={WAVE_PATH}
                    fill="var(--red-500)"
                    opacity={0.55}
                    animate={{ x: [-12, -36] }}
                    transition={{
                      duration: 4.5,
                      ease: 'linear',
                      repeat: Infinity,
                    }}
                  />
                </motion.g>
              </motion.g>
            )}
          </g>

          {/* Heart Outline */}
          <path
            d={HEART_PATH}
            fill="none"
            stroke={liked ? 'var(--red-500)' : 'rgba(255,255,255,0.4)'}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ transition: 'stroke 0.25s ease' }}
          />
        </motion.svg>
      </button>

      {/* Optional Microcopy Crossfade */}
      {showMicrocopy && (
        <div className="relative h-[20px] flex items-center select-none">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={liked ? 'liked' : 'idle'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: ease.out }}
              className={`text-[14px] font-normal whitespace-nowrap ${
                liked ? 'text-white/90' : 'text-[#8a8a8a]'
              }`}
            >
              {liked ? 'Thanks for the love' : 'Like this site'}
            </motion.span>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
