import React, { useState, useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { BrandMark } from './brand/BrandMark';
import { Magnetic } from './ui/Magnetic';

interface FlipLogoProps {
  className?: string;
}

export const FlipLogo: React.FC<FlipLogoProps> = ({ className = '' }) => {
  const { finePointer, isMobile } = useMotionPrefs();
  const [avatarError, setAvatarError] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isTileActive, setIsTileActive] = useState(false);

  // Preload avatar image on mount
  useEffect(() => {
    const imgAvatar = new Image();
    imgAvatar.src = siteConfig.avatarImage;
    imgAvatar.onerror = () => setAvatarError(true);
  }, []);

  const canFlip = !avatarError;

  const handleMouseEnter = () => {
    if (!finePointer || isMobile) return;
    setIsTileActive(true);
    if (canFlip) setIsFlipped(true);
  };

  const handleMouseLeave = () => {
    setIsTileActive(false);
    setIsFlipped(false);
  };

  const handleFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!finePointer || isMobile) return;
    try {
      setIsTileActive(e.currentTarget.matches(':focus-visible'));
    } catch {
      setIsTileActive(true);
    }
    if (canFlip) setIsFlipped(true);
  };

  const handleBlur = () => {
    setIsTileActive(false);
    setIsFlipped(false);
  };

  const handleTouchStart = () => {
    if (canFlip) {
      setIsFlipped((prev) => !prev);
    }
  };

  return (
    <Magnetic>
      <div
        tabIndex={0}
        className={`flip-logo-container relative w-[44px] h-[44px] sm:w-[72px] sm:h-[72px] rounded-[14px] sm:rounded-[18px] bg-[#0d0d0d] shrink-0 cursor-pointer select-none [perspective:800px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] ${className}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onTouchStart={handleTouchStart}
      >
        <div
          className={`flip-logo-inner w-full h-full relative [transform-style:preserve-3d] transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isFlipped && canFlip ? 'is-flipped [transform:rotateY(180deg)]' : '[transform:rotateY(0deg)]'
          }`}
        >
          {/* FRONT FACE: Devanagari BrandMark */}
          <div className="flip-logo-front absolute inset-0 w-full h-full rounded-[14px] sm:rounded-[18px] [backface-visibility:hidden] [-webkit-backface-visibility:hidden]">
            <BrandMark active={isTileActive} />
          </div>

          {/* BACK FACE: Avatar photo */}
          <div className="flip-logo-back absolute inset-0 w-full h-full rounded-[14px] sm:rounded-[18px] border border-white/12 [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)] [-webkit-transform:rotateY(180deg)] overflow-hidden bg-[#0d0d0d]">
            <img
              src={siteConfig.avatarImage}
              alt={siteConfig.fullName}
              decoding="async"
              loading="lazy"
              className="w-full h-full object-cover object-[center_30%] rounded-[14px] sm:rounded-[18px]"
              onError={() => setAvatarError(true)}
            />
          </div>
        </div>
      </div>
    </Magnetic>
  );
};
