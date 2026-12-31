import { forwardRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useMotionPrefs } from '../../context/MotionPrefsContext';
import { ease, springs } from '../../lib/motion';
import { Magnetic } from './Magnetic';

export interface MenuButtonProps {
  open: boolean;
  onClick: () => void;
  className?: string;
  ariaControls?: string;
}

const LINE_GAP = 7;
const LINE_STROKE = 1.75;
const LINE_OFFSET_Y = (LINE_GAP + LINE_STROKE) / 2; // 4.375px
const BOTTOM_LINE_REST_SCALE = 14 / 22;

/**
 * Menu toggle row with rolling "Menu"/"Close" label and magnetic circular icon button.
 */
export const MenuButton = forwardRef<HTMLButtonElement, MenuButtonProps>(
  ({ open, onClick, className = '', ariaControls = 'site-menu-overlay' }, ref) => {
    const { reduce, finePointer, isMobile } = useMotionPrefs();
    const [isHovered, setIsHovered] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const allowHover = finePointer && !isMobile;
    const isRingHighlighted = allowHover && (isHovered || isFocused);
    const isLineExtended = allowHover && !reduce && (isHovered || isFocused);

    return (
      <div className={`inline-flex items-center gap-[14px] shrink-0 z-50 ${className}`}>
        {/* Rolling label (hidden below 640px) */}
        <span
          aria-hidden="true"
          onClick={onClick}
          onPointerEnter={(e) => {
            if (allowHover && e.pointerType !== 'touch') setIsHovered(true);
          }}
          onPointerLeave={() => setIsHovered(false)}
          className="hidden sm:block h-[20px] overflow-hidden relative text-[15px] font-medium leading-[20px] text-[#d6d6d6] select-none cursor-pointer"
        >
          <motion.span
            initial={false}
            animate={{ y: open ? '-50%' : '0%' }}
            transition={{ duration: reduce ? 0 : 0.4, ease: ease.out }}
            className="flex flex-col items-end"
          >
            <motion.span
              initial={false}
              animate={{ opacity: open ? 0 : 1 }}
              transition={{ duration: reduce ? 0.15 : 0.4, ease: ease.out }}
              className="block h-[20px] leading-[20px] whitespace-nowrap"
            >
              Menu
            </motion.span>
            <motion.span
              initial={false}
              animate={{ opacity: open ? 1 : 0 }}
              transition={{ duration: reduce ? 0.15 : 0.4, ease: ease.out }}
              className="block h-[20px] leading-[20px] whitespace-nowrap"
            >
              Close
            </motion.span>
          </motion.span>
        </span>

        {/* Magnetic Circular Button */}
        <Magnetic>
          <motion.button
            ref={ref}
            type="button"
            onClick={onClick}
            onPointerEnter={(e) => {
              if (allowHover && e.pointerType !== 'touch') setIsHovered(true);
            }}
            onPointerLeave={() => setIsHovered(false)}
            onFocus={(e) => {
              if (!allowHover) return;
              try {
                setIsFocused(e.currentTarget.matches(':focus-visible'));
              } catch {
                setIsFocused(true);
              }
            }}
            onBlur={() => setIsFocused(false)}
            whileTap={reduce ? undefined : { scale: allowHover ? 0.95 : 0.97 }}
            transition={reduce ? { duration: 0 } : springs.squash}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls={ariaControls}
            title={open ? 'Close menu' : 'Open menu'}
            className="touch-press relative w-[44px] h-[44px] sm:w-[52px] sm:h-[52px] rounded-full bg-white/[0.03] flex items-center justify-center cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            {/* Base ring */}
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{ opacity: open || isRingHighlighted ? 0 : 1 }}
              transition={{ duration: reduce ? 0.15 : 0.35, ease: ease.out }}
              className="pointer-events-none absolute inset-0 rounded-full border border-white/[0.18]"
            />

            {/* Hover/focus ring + soft red halo */}
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{ opacity: isRingHighlighted ? 1 : 0 }}
              transition={{ duration: reduce ? 0.15 : 0.35, ease: ease.out }}
              style={{
                border: '1px solid rgba(255, 45, 61, 0.7)',
                boxShadow:
                  '0 0 0 6px rgba(255, 45, 61, 0.10), 0 8px 30px -8px var(--red-glow)',
              }}
              className="pointer-events-none absolute inset-0 rounded-full"
            />

            {/* Open state ring + fill */}
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{ opacity: open ? 1 : 0 }}
              transition={{ duration: reduce ? 0.15 : 0.45, ease: ease.out }}
              style={{
                border: '1px solid var(--red-500)',
                backgroundColor: 'rgba(255, 45, 61, 0.12)',
              }}
              className="pointer-events-none absolute inset-0 rounded-full"
            />

            {/* Two-line / X icon */}
            <span
              aria-hidden="true"
              className="relative w-[22px] h-[22px] flex items-center justify-center pointer-events-none"
            >
              {/* Top line (22px -> +45deg) */}
              <motion.span
                initial={false}
                animate={{
                  y: open ? 0 : -LINE_OFFSET_Y,
                  rotate: open ? 45 : 0,
                }}
                transition={{ duration: reduce ? 0 : 0.45, ease: ease.out }}
                style={{
                  width: 22,
                  height: LINE_STROKE,
                  borderRadius: 9999,
                  backgroundColor: '#ffffff',
                  transformOrigin: 'center',
                }}
                className="absolute block"
              />

              {/* Bottom line wrapper (handles y + -45deg rotation around center) */}
              <motion.span
                initial={false}
                animate={{
                  y: open ? 0 : LINE_OFFSET_Y,
                  rotate: open ? -45 : 0,
                }}
                transition={{ duration: reduce ? 0 : 0.45, ease: ease.out }}
                style={{
                  width: 22,
                  height: LINE_STROKE,
                  transformOrigin: 'center',
                }}
                className="absolute block"
              >
                {/* Inner right-aligned bar (14px -> 22px via scaleX) */}
                <motion.span
                  initial={false}
                  animate={{ scaleX: open || isLineExtended ? 1 : BOTTOM_LINE_REST_SCALE }}
                  transition={{
                    duration: reduce ? 0 : open ? 0.45 : 0.35,
                    ease: ease.out,
                  }}
                  style={{
                    transformOrigin: 'right center',
                    borderRadius: 9999,
                    backgroundColor: '#ffffff',
                  }}
                  className="block w-full h-full"
                />
              </motion.span>
            </span>
          </motion.button>
        </Magnetic>
      </div>
    );
  }
);

MenuButton.displayName = 'MenuButton';
