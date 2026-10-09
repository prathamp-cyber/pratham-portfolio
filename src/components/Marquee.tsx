import React from 'react';

interface MarqueeProps {
  children: React.ReactNode;
  speed?: number; // seconds
  direction?: 'left' | 'right';
  pauseOnHover?: boolean;
  gap?: string;
  className?: string;
  mask?: boolean;
}

export const Marquee: React.FC<MarqueeProps> = ({
  children,
  speed = 30,
  direction = 'left',
  pauseOnHover = true,
  gap = '80px',
  className = '',
  mask = true,
}) => {
  const animClass = direction === 'left' ? 'animate-marquee' : 'animate-marquee-reverse';
  const pauseClass = pauseOnHover ? 'pause-on-hover' : '';

  return (
    <div
      className={`relative overflow-hidden w-full ${mask ? 'marquee-mask' : ''} ${pauseClass} ${className}`}
    >
      <div
        className={animClass}
        style={{
          '--marquee-speed': `${speed}s`,
          gap,
        } as React.CSSProperties}
      >
        <div className="flex items-center shrink-0" style={{ gap }}>
          {children}
        </div>
        <div className="flex items-center shrink-0" aria-hidden="true" style={{ gap }}>
          {children}
        </div>
      </div>
    </div>
  );
};
