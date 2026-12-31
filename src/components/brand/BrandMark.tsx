import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useMotionPrefs } from '../../context/MotionPrefsContext';
import { ease } from '../../lib/motion';
import { MagneticInner } from '../ui/Magnetic';

const BRAND_GLYPH = '\u092A\u094D\u0930';
const FONT_STACK =
  "'Tiro Devanagari Hindi', 'Noto Serif Devanagari', 'Nirmala UI', 'Kohinoor Devanagari', serif";

interface BrandMarkProps {
  size?: number;
  className?: string;
  active?: boolean;
}

/**
 * Brand tile rendering the Devanagari conjunct "प्र" with a red underline accent.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  size = 72,
  className = '',
  active = false,
}) => {
  const { reduce, finePointer } = useMotionPrefs();
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isDefaultSize = size === 72;
  const scale = size / 72;
  const isEngaged = finePointer && !reduce && (active || isHovered || isFocused);

  const tileStyle: React.CSSProperties | undefined = isDefaultSize
    ? undefined
    : {
        width: size,
        height: size,
        borderRadius: Math.round(18 * scale),
      };

  const innerRingStyle: React.CSSProperties | undefined = isDefaultSize
    ? undefined
    : {
        inset: Math.max(2, Math.round(4 * scale)),
        borderRadius: Math.max(2, Math.round(14 * scale)),
      };

  const lineWidth = isDefaultSize ? 34 : Math.max(12, Math.round(34 * scale));
  const restLineScale = 22 / 34;

  return (
    <div
      onPointerEnter={(e) => {
        if (finePointer && e.pointerType !== 'touch') setIsHovered(true);
      }}
      onPointerLeave={() => setIsHovered(false)}
      onFocus={(e) => {
        try {
          setIsFocused(e.currentTarget.matches(':focus-visible'));
        } catch {
          setIsFocused(true);
        }
      }}
      onBlur={() => setIsFocused(false)}
      style={tileStyle}
      className={`brand-mark relative flex items-center justify-center bg-[#0d0d0d] border border-white/12 overflow-hidden shrink-0 select-none ${
        isDefaultSize ? 'w-[56px] h-[56px] sm:w-[72px] sm:h-[72px] rounded-[18px]' : ''
      } ${className}`}
    >
      {/* Inner hairline ring */}
      <span
        aria-hidden="true"
        style={innerRingStyle}
        className={`pointer-events-none absolute border border-white/[0.05] ${
          isDefaultSize ? 'inset-[4px] rounded-[14px]' : ''
        }`}
      />

      {/* Soft top-left highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 0% 0%, rgba(255, 255, 255, 0.06) 0%, transparent 70%)',
        }}
      />

      <MagneticInner className="flex items-center justify-center w-full h-full relative">
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ y: isEngaged ? -4 : -3 }}
          transition={{ duration: reduce ? 0 : 0.4, ease: ease.out }}
          style={{
            fontFamily: FONT_STACK,
            fontSize: isDefaultSize ? undefined : Math.round(38 * scale),
            lineHeight: 1,
            color: '#ffffff',
            textRendering: 'geometricPrecision',
            WebkitFontSmoothing: 'antialiased',
          }}
          className={`inline-block leading-none ${
            isDefaultSize ? 'text-[30px] sm:text-[38px]' : ''
          }`}
        >
          {BRAND_GLYPH}
        </motion.span>

        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ scaleX: isEngaged ? 1 : restLineScale }}
          transition={{ duration: reduce ? 0 : 0.4, ease: ease.out }}
          style={{
            width: lineWidth,
            height: 2,
            borderRadius: 2,
            bottom: isDefaultSize ? 14 : Math.max(6, Math.round(14 * scale)),
            backgroundColor: 'var(--red-500)',
            boxShadow: '0 0 12px var(--red-glow)',
            transformOrigin: 'center',
          }}
          className="pointer-events-none absolute inset-x-0 mx-auto"
        />
      </MagneticInner>
    </div>
  );
};
