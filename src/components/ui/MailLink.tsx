import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom';
import { Check, Copy, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '../../data/siteConfig';
import { useMotionPrefs } from '../../context/MotionPrefsContext';
import { ease } from '../../lib/motion';

export interface MailLinkProps {
  variant?: 'inline' | 'stacked';
  leadIn?: string;
  className?: string;
}

/**
 * Accessible email address link with 44px touch target, red underline on hover/active,
 * inline copy icon button, and safe-area-aware confirmation toast.
 */
export const MailLink: React.FC<MailLinkProps> = ({
  variant = 'inline',
  leadIn,
  className = '',
}) => {
  const { email } = siteConfig;
  const { reduce } = useMotionPrefs();
  const [copied, setCopied] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = email;
        textArea.setAttribute('readonly', '');
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      setShowToast(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        setShowToast(false);
      }, 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <>
      <div
        className={`${
          variant === 'stacked'
            ? 'flex flex-col items-start gap-1'
            : 'flex flex-wrap items-center gap-x-2.5 gap-y-1'
        } min-w-0 max-w-full ${className}`}
      >
        {leadIn && (
          <span className="text-[14px] sm:text-[15px] text-[#8a8a8a] font-normal select-none">
            {leadIn}
          </span>
        )}

        <div className="inline-flex flex-wrap items-center gap-1.5 min-w-0 max-w-full">
          <a
            href={`mailto:${email}?subject=Hello%20Pratham`}
            className="group inline-flex items-center gap-2 min-h-[44px] py-1 text-[17px] sm:text-[18px] font-medium text-white min-w-0 max-w-full [overflow-wrap:anywhere] underline decoration-2 decoration-transparent underline-offset-[5px] hover:decoration-[var(--red-500)] active:decoration-[var(--red-500)] transition-[text-decoration-color] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] rounded-md"
          >
            <Mail
              className="w-[18px] h-[18px] text-[var(--red-400)] shrink-0"
              aria-hidden="true"
            />
            <span className="min-w-0">{email}</span>
          </a>

          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? 'Email copied' : 'Copy email address'}
            title={copied ? 'Email copied' : 'Copy email address'}
            className="touch-press w-[44px] h-[44px] sm:w-[36px] sm:h-[36px] rounded-full border border-white/15 bg-white/[0.03] text-[#a8a8a8] hover:text-white hover:border-[var(--red-500)] active:text-white active:border-[var(--red-500)] inline-flex items-center justify-center shrink-0 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)]"
          >
            {copied ? (
              <Check className="w-[16px] h-[16px] text-[var(--red-400)]" aria-hidden="true" />
            ) : (
              <Copy className="w-[15px] h-[15px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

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
                Email copied
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
};
