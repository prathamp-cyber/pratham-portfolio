import React from 'react';
import { motion } from 'framer-motion';

interface MenuToggleButtonProps {
  isMenuOpen: boolean;
  onClick: () => void;
  className?: string;
}

export const MenuToggleButton: React.FC<MenuToggleButtonProps> = ({
  isMenuOpen,
  onClick,
  className = '',
}) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={isMenuOpen}
      title={isMenuOpen ? 'Close menu' : 'Open menu'}
      className={`relative p-3 rounded-full flex flex-col justify-center items-center cursor-pointer focus:outline-none z-50 shrink-0 ${className}`}
    >
      <div className="relative w-[30px] h-[30px] flex items-center justify-center">
        <div
          className={`grid grid-cols-2 gap-[6px] w-[26px] h-[26px] items-center justify-center p-[2px] transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isMenuOpen ? 'rotate-45' : 'rotate-0'
          }`}
        >
          <span
            className={`w-[10px] h-[10px] bg-white rounded-full transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isMenuOpen ? '-translate-x-[2px] -translate-y-[2px]' : ''
            }`}
          />
          <span
            className={`w-[10px] h-[10px] bg-white rounded-full transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isMenuOpen ? 'translate-x-[2px] -translate-y-[2px]' : ''
            }`}
          />
          <span
            className={`w-[10px] h-[10px] bg-white rounded-full transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isMenuOpen ? '-translate-x-[2px] translate-y-[2px]' : ''
            }`}
          />
          <span
            className={`w-[10px] h-[10px] bg-white rounded-full transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isMenuOpen ? 'translate-x-[2px] translate-y-[2px]' : ''
            }`}
          />
        </div>
      </div>
    </motion.button>
  );
};
