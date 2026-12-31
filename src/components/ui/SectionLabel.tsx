import React, { useEffect, useRef } from 'react';
import { useMotionPrefs } from '../../context/MotionPrefsContext';

interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  observe?: boolean;
}

/**
 * 14px section eyebrow label prefixed with an 8px red dot and off-screen-pausing pulse ring.
 */
export const SectionLabel: React.FC<SectionLabelProps> = ({
  children,
  className = '',
  observe = true,
}) => {
  const { reduce } = useMotionPrefs();
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = labelRef.current;
    if (!el || !observe || reduce) return;

    const sectionEl = el.closest('section');
    const targetEl = sectionEl ?? el;

    targetEl.setAttribute('data-inview', 'true');
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        targetEl.setAttribute('data-inview', entry.isIntersecting ? 'true' : 'false');
      },
      { threshold: 0.01 }
    );
    observer.observe(targetEl);
    return () => observer.disconnect();
  }, [observe, reduce]);

  return (
    <div ref={labelRef} className={`flex items-center gap-3 select-none ${className}`}>
      <span aria-hidden="true" className="relative inline-flex w-[8px] h-[8px] shrink-0">
        {!reduce && (
          <span className="red-dot-pulse absolute inset-0 rounded-full bg-[var(--red-500)]" />
        )}
        <span className="relative inline-block w-[8px] h-[8px] rounded-full bg-[var(--red-500)]" />
      </span>
      <p className="text-[14px] font-medium text-[#8a8a8a]">
        {children}
      </p>
    </div>
  );
};
