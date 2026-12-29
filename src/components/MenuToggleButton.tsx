import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { Magnetic, MagneticInner } from './ui/Magnetic';

interface MenuToggleButtonProps {
  isMenuOpen: boolean;
  onClick: () => void;
  className?: string;
}

export const MenuToggleButton = forwardRef<HTMLButtonElement, MenuToggleButtonProps>(
  ({ isMenuOpen, onClick, className = '' }, ref) => {
    const { reduce } = useMotionPrefs();

    return (
      <Magnetic>
        <motion.button
          ref={ref}
          onClick={onClick}
          whileHover={reduce ? undefined : { scale: 1.08 }}
          whileTap={reduce ? undefined : { scale: 0.95 }}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          title={isMenuOpen ? 'Close menu' : 'Open menu'}
          className={`relative p-3 rounded-full flex flex-col justify-center items-center cursor-pointer focus:outline-none z-50 shrink-0 ${className}`}
        >
          <MagneticInner>
            <div className="relative w-[30px] h-[30px] flex items-center justify-center">
              <div
                className={`grid grid-cols-2 gap-[6px] w-[26px] h-[26px] items-center justify-center p-[2px] transition-transform ${
                  reduce ? 'duration-200' : 'duration-[400ms]'
                } ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isMenuOpen ? 'rotate-45' : 'rotate-0'
                }`}
              >
                <span
                  className={`w-[10px] h-[10px] bg-white rounded-full transition-transform ${
                    reduce ? 'duration-200' : 'duration-[400ms]'
                  } ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isMenuOpen ? '-translate-x-[2px] -translate-y-[2px]' : ''
                  }`}
                />
                <span
                  className={`w-[10px] h-[10px] bg-white rounded-full transition-transform ${
                    reduce ? 'duration-200' : 'duration-[400ms]'
                  } ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isMenuOpen ? 'translate-x-[2px] -translate-y-[2px]' : ''
                  }`}
                />
                <span
                  className={`w-[10px] h-[10px] bg-white rounded-full transition-transform ${
                    reduce ? 'duration-200' : 'duration-[400ms]'
                  } ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isMenuOpen ? '-translate-x-[2px] translate-y-[2px]' : ''
                  }`}
                />
                <span
                  className={`w-[10px] h-[10px] bg-white rounded-full transition-transform ${
                    reduce ? 'duration-200' : 'duration-[400ms]'
                  } ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isMenuOpen ? 'translate-x-[2px] translate-y-[2px]' : ''
                  }`}
                />
              </div>
            </div>
          </MagneticInner>
        </motion.button>
      </Magnetic>
    );
  }
);

MenuToggleButton.displayName = 'MenuToggleButton';
