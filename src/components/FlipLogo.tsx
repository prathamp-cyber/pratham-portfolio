import React, { useState, useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';
import { PLogo } from './PLogo';
import { Magnetic, MagneticInner } from './ui/Magnetic';

interface FlipLogoProps {
  className?: string;
}

export const FlipLogo: React.FC<FlipLogoProps> = ({ className = '' }) => {
  const [avatarError, setAvatarError] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  // Preload avatar image on mount
  useEffect(() => {
    const imgAvatar = new Image();
    imgAvatar.src = siteConfig.avatarImage;
    imgAvatar.onerror = () => setAvatarError(true);
  }, []);

  const canFlip = !avatarError;

  const handleMouseEnter = () => {
    if (canFlip) setIsFlipped(true);
  };

  const handleMouseLeave = () => {
    setIsFlipped(false);
  };

  const handleFocus = () => {
    if (canFlip) setIsFlipped(true);
  };

  const handleBlur = () => {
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
        className={`flip-logo-container relative w-[56px] h-[56px] sm:w-[72px] sm:h-[72px] rounded-[18px] border border-white/12 bg-[#0d0d0d] shrink-0 overflow-hidden cursor-pointer select-none [perspective:800px] focus:outline-none focus:ring-2 focus:ring-white/30 ${className}`}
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
          {/* FRONT FACE: Inline P Monogram SVG */}
          <div className="flip-logo-front absolute inset-0 w-full h-full rounded-[18px] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] flex items-center justify-center bg-[#0d0d0d]">
            <MagneticInner>
              <PLogo size={40} className="sm:w-[40px] sm:h-[40px] w-[32px] h-[32px]" />
            </MagneticInner>
          </div>

          {/* BACK FACE: Avatar photo */}
          <div className="flip-logo-back absolute inset-0 w-full h-full rounded-[18px] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)] [-webkit-transform:rotateY(180deg)] overflow-hidden bg-[#0d0d0d]">
            <img
              src={siteConfig.avatarImage}
              alt={siteConfig.fullName}
              decoding="async"
              loading="lazy"
              className="w-full h-full object-cover object-[center_30%] rounded-[18px]"
              onError={() => setAvatarError(true)}
            />
          </div>
        </div>
      </div>
    </Magnetic>
  );
};
