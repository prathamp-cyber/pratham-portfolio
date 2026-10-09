import React from 'react';

interface PLogoProps {
  size?: number;
  className?: string;
}

export const PLogo: React.FC<PLogoProps> = ({ size = 40, className = '' }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`p-logo ${className}`}
    >
      <g transform="translate(-2.5 0)">
        {/* Letter P: vertical stem + round bowl with a counter, evenodd */}
        <path
          fill="#FFFFFF"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M18 14 H38 A13 13 0 0 1 38 40 H28 V50 H18 Z M28 24 H37 A3 3 0 0 1 37 30 H28 Z"
        />
        {/* Amber full-stop accent */}
        <circle
          cx="38.5"
          cy="45.5"
          r="4.5"
          fill="#F2B544"
          className="amber-dot transition-transform duration-300 ease-out"
          style={{ transformOrigin: '38.5px 45.5px' }}
        />
      </g>
    </svg>
  );
};
