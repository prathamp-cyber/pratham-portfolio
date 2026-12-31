import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import { Share2 } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ease } from '../../lib/motion';
import { useMotionPrefs } from '../../context/MotionPrefsContext';

interface ShareButtonProps {
  className?: string;
  label?: string;
}

/**
 * Uses the native Web Share API when available; falls back to copying the site origin
 * and displaying a brief safe-area-aware toast.
 */
export const ShareButton: React.FC<ShareButtonProps> = ({
  className = '',
  label = 'Share',
}) => {
  const { reduce } = useMotionPrefs();
  const [showToast, setShowToast] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerCopiedToast = () => {
    setShowToast(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setShowToast(false);
    }, 2000);
  };

  const handleShare = async () => {
    const url = typeof window !== 'undefined' ? window.location.origin : '';
    const shareData = {
      title: 'Pratham Parmar | Full-Stack Developer',
      text: "Take a look at Pratham Parmar's portfolio",
      url,
    };

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
      }
    }

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = url;
        textArea.setAttribute('readonly', '');
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      triggerCopiedToast();
    } catch {
      // Ignore clipboard failures on restricted environments
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleShare}
        className={`inline-flex items-center justify-center gap-2 rounded-full font-medium bg-transparent text-white border border-white/20 transition-colors duration-200 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] ${className}`}
      >
        <Share2 className="w-[17px] h-[17px] shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </button>

      {typeof document !== 'undefined' &&
        ReactDOM.createPortal(
          <AnimatePresence>
            {showToast && (
              <motion.div
                role="status"
                aria-live="polite"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: reduce ? 0.15 : 0.25, ease: ease.out }}
                style={{
                  bottom: 'calc(24px + env(safe-area-inset-bottom, 0px))',
                }}
                className="pointer-events-none fixed left-1/2 -translate-x-1/2 z-[90] px-4 py-2.5 rounded-full bg-[#141414] border border-white/15 text-white text-[14px] font-medium shadow-xl whitespace-nowrap"
              >
                Link copied
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};
