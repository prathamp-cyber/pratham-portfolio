import React, { useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useLenis } from '../../context/LenisContext';
import { useMotionPrefs } from '../../context/MotionPrefsContext';
import { ease } from '../../lib/motion';

export interface LightboxPhoto {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

interface LightboxProps {
  photos: LightboxPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const lenis = useLenis();
  const { reduce } = useMotionPrefs();

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < photos.length;
  const currentPhoto = isOpen ? photos[activeIndex] : null;
  const hasMultiple = photos.length > 1;

  // Lock page scroll & preserve/restore opener focus
  useEffect(() => {
    if (isOpen) {
      if (!openerRef.current) {
        openerRef.current = document.activeElement as HTMLElement | null;
      }
      if (lenis) lenis.stop();
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const timer = window.setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 30);

      return () => {
        window.clearTimeout(timer);
        if (lenis) lenis.start();
        document.body.style.overflow = prevOverflow;
      };
    }

    if (openerRef.current) {
      openerRef.current.focus();
      openerRef.current = null;
    }
    return undefined;
  }, [isOpen, lenis]);

  // Keyboard navigation + focus trap
  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
        return;
      }

      if (e.key === 'ArrowLeft' && hasMultiple) {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
        return;
      }

      if (e.key === 'ArrowRight' && hasMultiple) {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % photos.length);
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input:not([tabindex="-1"]), select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, hasMultiple, photos.length, onClose, onChangeIndex]);

  if (typeof document === 'undefined') return null;

  const handlePrev = () => {
    if (activeIndex === null || !hasMultiple) return;
    onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
  };

  const handleNext = () => {
    if (activeIndex === null || !hasMultiple) return;
    onChangeIndex((activeIndex + 1) % photos.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!hasMultiple || e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!hasMultiple || !touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx > 0) {
        handlePrev();
      } else {
        handleNext();
      }
    }
  };

  return ReactDOM.createPortal(
    <AnimatePresence>
      {isOpen && currentPhoto && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.15 : 0.4, ease: ease.out }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.92)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
          }}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center p-4 sm:p-8"
        >
          {/* Close Button (44px circle) */}
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="fixed top-5 right-5 z-20 w-[44px] h-[44px] rounded-full border border-white/20 bg-black/60 text-white hover:bg-[var(--red-500)] hover:text-white hover:border-[var(--red-500)] transition-colors duration-200 flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)]"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          {/* Main Image & Side Navigation Container */}
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
            className="relative flex items-center justify-center w-full max-w-[96vw]"
          >
            {hasMultiple && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photo"
                className="hidden sm:flex absolute left-2 md:left-4 z-20 w-[44px] h-[44px] rounded-full border border-white/20 bg-black/60 text-white hover:bg-[var(--red-500)] hover:text-white hover:border-[var(--red-500)] transition-colors duration-200 items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
            )}

            <motion.div
              key={currentPhoto.src}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              transition={{ duration: reduce ? 0.15 : 0.4, ease: ease.out }}
              className="flex flex-col items-center justify-center"
            >
              <div className="rounded-[16px] overflow-hidden border border-white/12 bg-[#0b0b0b] flex items-center justify-center">
                <img
                  src={currentPhoto.src}
                  alt={currentPhoto.alt}
                  width={currentPhoto.width}
                  height={currentPhoto.height}
                  style={{
                    maxWidth: currentPhoto.width
                      ? `min(92vw, ${currentPhoto.width}px)`
                      : '92vw',
                    maxHeight: currentPhoto.height
                      ? `min(88vh, ${currentPhoto.height}px)`
                      : '88vh',
                  }}
                  className="w-auto h-auto object-contain block select-none"
                />
              </div>

              {/* Caption + Counter Row */}
              <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center max-w-[90vw]">
                {hasMultiple && (
                  <span className="text-[14px] text-[#8a8a8a] tabular-nums shrink-0">
                    {activeIndex + 1} / {photos.length}
                  </span>
                )}
                <p className="text-[14px] text-[#a8a8a8] leading-snug">
                  {currentPhoto.alt}
                </p>
              </div>
            </motion.div>

            {hasMultiple && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                className="hidden sm:flex absolute right-2 md:right-4 z-20 w-[44px] h-[44px] rounded-full border border-white/20 bg-black/60 text-white hover:bg-[var(--red-500)] hover:text-white hover:border-[var(--red-500)] transition-colors duration-200 items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            )}
          </div>

          {/* Mobile prev/next controls */}
          {hasMultiple && (
            <div className="flex sm:hidden items-center justify-center gap-4 mt-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photo"
                className="w-[44px] h-[44px] rounded-full border border-white/20 bg-black/60 text-white hover:bg-[var(--red-500)] hover:text-white hover:border-[var(--red-500)] transition-colors flex items-center justify-center cursor-pointer"
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                className="w-[44px] h-[44px] rounded-full border border-white/20 bg-black/60 text-white hover:bg-[var(--red-500)] hover:text-white hover:border-[var(--red-500)] transition-colors flex items-center justify-center cursor-pointer"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
