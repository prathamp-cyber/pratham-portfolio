import React, { useId, useState } from 'react';
import { motion } from 'framer-motion';
import { springs } from '../../lib/motion';
import { useMotionPrefs } from '../../context/MotionPrefsContext';

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  id?: string;
  className?: string;
  disabled?: boolean;
}

/**
 * Tactile 56x32 pill switch with directional thumb squash/stretch on press.
 */
export const Toggle: React.FC<ToggleProps> = ({
  checked,
  onChange,
  label,
  id,
  className = '',
  disabled = false,
}) => {
  const { reduce } = useMotionPrefs();
  const [isPressed, setIsPressed] = useState(false);
  const generatedId = useId();
  const switchId = id ?? generatedId;

  const handleToggle = () => {
    if (disabled) return;
    onChange(!checked);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (!reduce) {
      setIsPressed(true);
    }
  };

  const handlePointerRelease = () => {
    setIsPressed(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if ((e.key === ' ' || e.key === 'Enter') && !e.repeat && !reduce) {
      setIsPressed(true);
    }
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === ' ' || e.key === 'Enter') {
      setIsPressed(false);
    }
  };

  // Stretch toward the travelling side (right when off, left when on)
  const originX = checked ? '100% 50%' : '0% 50%';

  return (
    <button
      id={switchId}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={handleToggle}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerRelease}
      onPointerLeave={handlePointerRelease}
      onPointerCancel={handlePointerRelease}
      onKeyDown={handleKeyDown}
      onKeyUp={handleKeyUp}
      className={`relative inline-flex items-center w-[56px] h-[32px] rounded-full border shrink-0 cursor-pointer transition-colors duration-[250ms] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414] disabled:opacity-50 disabled:cursor-not-allowed ${
        checked
          ? 'bg-[var(--red-500)] border-[var(--red-500)]'
          : 'bg-[#262626] border-white/12'
      } ${className}`}
    >
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          x: checked ? 24 : 0,
          scaleX: !reduce && isPressed ? 1.35 : 1,
          scaleY: !reduce && isPressed ? 0.88 : 1,
        }}
        transition={
          reduce
            ? { duration: 0.15, ease: 'linear' }
            : springs.squash
        }
        style={{
          transformOrigin: originX,
        }}
        className={`absolute left-[3px] top-[3px] w-[24px] h-[24px] rounded-full transition-colors duration-[250ms] ${
          checked ? 'bg-white' : 'bg-[#8a8a8a]'
        }`}
      />
    </button>
  );
};
