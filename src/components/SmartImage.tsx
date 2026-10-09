import React, { useState } from 'react';

interface SmartImageProps {
  src?: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
  gradientIndex?: number;
  containerClassName?: string;
}

const GRADIENT_PLACEHOLDERS = [
  'linear-gradient(135deg, #1f1917 0%, #0d0b0a 100%)',
  'linear-gradient(135deg, #141d2b 0%, #080c14 100%)',
  'linear-gradient(135deg, #1c1c24 0%, #0b0b10 100%)',
  'linear-gradient(135deg, #17221e 0%, #090e0c 100%)',
];

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]',
  aspectRatio = 'aspect-[3/2]',
  gradientIndex = 0,
  containerClassName = '',
}) => {
  const [error, setError] = useState(!src);

  return (
    <div
      className={`relative w-full ${aspectRatio} rounded-[24px] overflow-hidden border border-white/12 bg-[#0b0b0b] ${containerClassName}`}
    >
      {!error && src ? (
        <img
          src={src}
          alt={alt}
          className={className}
          onError={() => setError(true)}
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center select-none transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]"
          style={{
            background: GRADIENT_PLACEHOLDERS[gradientIndex % GRADIENT_PLACEHOLDERS.length],
          }}
        >
          <span className="text-xs font-mono text-[#8a8a8a]">
            {alt}
          </span>
        </div>
      )}
    </div>
  );
};
