import React, { useEffect, useId, useMemo, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, animate } from 'framer-motion';
import { ease, springs, getMotionDuration } from '../../lib/motion';
import { useMotionPrefs } from '../../context/MotionPrefsContext';

export interface PillTabItem {
  value: string;
  label: string;
}

export interface PillTabsProps {
  items: ReadonlyArray<string | PillTabItem>;
  value: string;
  onChange: (value: string) => void;
  layoutId: string;
  ariaLabel?: string;
  idPrefix?: string;
  allowDeselect?: boolean;
  className?: string;
  tabClassName?: string;
}

export const PillTabs: React.FC<PillTabsProps> = ({
  items,
  value,
  onChange,
  layoutId,
  ariaLabel = 'Tabs',
  idPrefix,
  allowDeselect = false,
  className = '',
  tabClassName = '',
}) => {
  const { reduce } = useMotionPrefs();
  const generatedId = useId();
  const baseId = idPrefix || generatedId;

  const normalized = useMemo<PillTabItem[]>(
    () => items.map((item) => (typeof item === 'string' ? { value: item, label: item } : item)),
    [items]
  );

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const stretchX = useMotionValue(1);
  const prevValueRef = useRef(value);

  useEffect(() => {
    if (prevValueRef.current === value) return;
    prevValueRef.current = value;

    if (reduce || !value) {
      stretchX.set(1);
      return;
    }

    const controls = animate(stretchX, [1, 1.06, 1], {
      duration: 0.32,
      ease: ease.out,
    });
    return () => controls.stop();
  }, [value, reduce, stretchX]);

  const activeIndex = normalized.findIndex((item) => item.value === value);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (normalized.length === 0) return;

    let nextIndex = -1;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % normalized.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + normalized.length) % normalized.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = normalized.length - 1;
    }

    if (nextIndex !== -1) {
      e.preventDefault();
      const nextItem = normalized[nextIndex];
      onChange(nextItem.value);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex flex-wrap items-center gap-2 ${className}`}
    >
      {normalized.map((item, idx) => {
        const isSelected = item.value === value;
        const isTabbable = isSelected || (activeIndex === -1 && idx === 0);

        return (
          <button
            key={item.value}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${idx}`}
            aria-selected={isSelected}
            aria-controls={idPrefix ? `${baseId}-panel` : undefined}
            tabIndex={isTabbable ? 0 : -1}
            onClick={() => {
              if (allowDeselect && isSelected) {
                onChange('');
              } else {
                onChange(item.value);
              }
            }}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`relative px-5 py-2.5 rounded-full text-[16px] sm:text-[18px] font-medium cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 ${tabClassName}`}
          >
            {isSelected && (
              <motion.span
                layoutId={layoutId}
                transition={reduce ? { duration: 0.2 } : { layout: springs.pill }}
                className="absolute inset-0 z-0 pointer-events-none"
              >
                <motion.span
                  style={reduce ? undefined : { scaleX: stretchX }}
                  className="block w-full h-full rounded-full bg-white"
                />
              </motion.span>
            )}
            <span
              className={`relative z-10 transition-colors duration-[250ms] ${
                isSelected ? 'text-black' : 'text-[#8a8a8a] hover:text-white'
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
};

interface PillTabPanelProps {
  activeKey: string;
  idPrefix?: string;
  tabIndex?: number;
  className?: string;
  children: React.ReactNode;
}

export const PillTabPanel: React.FC<PillTabPanelProps> = ({
  activeKey,
  idPrefix,
  tabIndex = 0,
  className = '',
  children,
}) => {
  const { reduce } = useMotionPrefs();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeKey}
        role="tabpanel"
        id={idPrefix ? `${idPrefix}-panel` : undefined}
        aria-labelledby={idPrefix && tabIndex >= 0 ? `${idPrefix}-tab-${tabIndex}` : undefined}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10, filter: 'blur(4px)' }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={
          reduce
            ? { opacity: 0, transition: { duration: 0.2 } }
            : { opacity: 0, y: -6, transition: { duration: 0.18, ease: ease.out } }
        }
        transition={{
          duration: getMotionDuration(0.4, reduce),
          ease: ease.out,
        }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};
