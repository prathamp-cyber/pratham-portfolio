import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ease, springs } from '../../lib/motion';
import { useMotionPrefs } from '../../context/MotionPrefsContext';

export type PillTabItem = string | { value: string; label: string };

interface PillTabsProps {
  items: readonly PillTabItem[];
  value: string;
  onChange: (value: string) => void;
  layoutId: string;
  ariaLabel?: string;
  idPrefix?: string;
  allowDeselect?: boolean;
  className?: string;
}

function normalizeItem(item: PillTabItem): { value: string; label: string } {
  return typeof item === 'string' ? { value: item, label: item } : item;
}

/**
 * Accessible gliding pill tablist with shared layoutId indicator and roving tabindex.
 */
export const PillTabs: React.FC<PillTabsProps> = ({
  items,
  value,
  onChange,
  layoutId,
  ariaLabel = 'Tabs',
  idPrefix = layoutId,
  allowDeselect = false,
  className = '',
}) => {
  const { reduce } = useMotionPrefs();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const hasInteractedRef = useRef(false);
  const prevValueRef = useRef(value);

  useEffect(() => {
    if (prevValueRef.current !== value) {
      hasInteractedRef.current = true;
      prevValueRef.current = value;
    }
  }, [value]);

  const normalized = items.map(normalizeItem);
  const activeIndex = normalized.findIndex((item) => item.value === value);

  const selectAndFocus = (index: number) => {
    const target = normalized[index];
    if (!target) return;
    hasInteractedRef.current = true;
    onChange(target.value);
    tabRefs.current[index]?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const count = normalized.length;
    if (count === 0) return;

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectAndFocus((idx + 1) % count);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectAndFocus((idx - 1 + count) % count);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectAndFocus(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectAndFocus(count - 1);
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-[#0b0b0b] border border-white/12 ${className}`}
    >
      {normalized.map((item, idx) => {
        const isActive = item.value === value;
        const tabIndex = isActive || (activeIndex === -1 && idx === 0) ? 0 : -1;

        return (
          <button
            key={item.value}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            id={`${idPrefix}-tab-${item.value}`}
            role="tab"
            type="button"
            aria-selected={isActive}
            aria-controls={`${idPrefix}-panel-${item.value}`}
            tabIndex={tabIndex}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            onClick={() => {
              hasInteractedRef.current = true;
              if (allowDeselect && isActive) {
                onChange('');
              } else {
                onChange(item.value);
              }
            }}
            className="relative px-5 py-2.5 rounded-full text-[15px] sm:text-[16px] font-medium cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)]"
          >
            {isActive &&
              (reduce ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[var(--red-500)]"
                />
              ) : (
                <motion.span
                  layoutId={layoutId}
                  transition={springs.pill}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full overflow-hidden"
                >
                  <motion.span
                    initial={hasInteractedRef.current ? { scaleX: 1 } : false}
                    animate={hasInteractedRef.current ? { scaleX: [1, 1.06, 1] } : { scaleX: 1 }}
                    transition={{ duration: 0.28, times: [0, 0.45, 1], ease: ease.out }}
                    className="block w-full h-full rounded-full bg-[var(--red-500)]"
                  />
                </motion.span>
              ))}

            <span
              className={`relative z-10 transition-colors duration-[250ms] ${
                isActive ? 'text-white' : 'text-[#8a8a8a] hover:text-white'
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
  idPrefix: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Animated tab panel companion for PillTabs.
 */
export const PillTabPanel: React.FC<PillTabPanelProps> = ({
  activeKey,
  idPrefix,
  children,
  className = '',
}) => {
  const { reduce } = useMotionPrefs();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeKey}
        role="tabpanel"
        id={`${idPrefix}-panel-${activeKey}`}
        aria-labelledby={`${idPrefix}-tab-${activeKey}`}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10, filter: 'blur(4px)' }}
        animate={
          reduce
            ? { opacity: 1, transition: { duration: 0.2 } }
            : {
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                transition: { duration: 0.4, ease: ease.out },
              }
        }
        exit={
          reduce
            ? { opacity: 0, transition: { duration: 0.15 } }
            : {
                opacity: 0,
                y: -6,
                transition: { duration: 0.18, ease: ease.out },
              }
        }
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};
