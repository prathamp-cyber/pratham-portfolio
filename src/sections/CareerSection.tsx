import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';
import { HoldButton } from '../components/ui/HoldButton';

// Helper component for text-roll button label effect (falls back to plain color change on touch)
const TextRoll: React.FC<{ text: string; disableRoll?: boolean }> = ({
  text,
  disableRoll = false,
}) => {
  if (disableRoll) {
    return <span className="block select-none">{text}</span>;
  }

  return (
    <span className="relative inline-block overflow-hidden h-[1.25em] leading-[1.25] select-none">
      <span className="flex flex-col transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1/2">
        <span>{text}</span>
        <span>{text}</span>
      </span>
    </span>
  );
};

// Word-by-word scroll opacity component (JS function form)
const ScrollWord: React.FC<{
  word: string;
  progress: MotionValue<number>;
  index: number;
  total: number;
  baseOpacity?: number;
}> = ({ word, progress, index, total, baseOpacity = 0.2 }) => {
  const n = Math.max(1, total);
  const rawStart = index / n;
  const start = Math.max(0, Math.min(1, rawStart));
  let end = Math.max(0, Math.min(1, start + 1.5 / n));
  if (end <= start) {
    end = Math.min(1, start + 0.001);
  }

  const opacity = useTransform(() => {
    const p = progress.get();
    const rangeSpan = end - start || 0.001;
    const t = Math.min(1, Math.max(0, (p - start) / rangeSpan));
    return baseOpacity + (1 - baseOpacity) * t;
  });

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.3em]">
      {word}
    </motion.span>
  );
};

export const CareerSection: React.FC = () => {
  const { career, resumeUrl } = siteConfig;
  const { reduce, finePointer, isMobile } = useMotionPrefs();
  const disablePointerEffects = reduce || !finePointer || isMobile;
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.9', 'end 0.3'],
  });

  // Parallax: background ghost title moves up ~40px slower (disabled when reduce/touch/mobile)
  const ghostY = useTransform(() => {
    if (disablePointerEffects) return 0;
    const p = Math.min(1, Math.max(0, scrollYProgress.get()));
    return 40 - 80 * p;
  });

  const handleDownloadResume = (): boolean => {
    const url = resumeUrl?.trim();
    if (!url || url === '#') {
      return false;
    }

    const link = document.createElement('a');
    link.href = url;
    link.download = '';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  };

  // Words array for scroll-linked opacity reveal
  const words = career.text.split(' ');
  const totalWords = words.length;

  return (
    <section
      ref={sectionRef}
      className="cv-section w-full py-[var(--section-y)] sm:pt-14 sm:pb-24 bg-[#000000] text-white relative overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-[var(--page-x)] sm:px-10">
        {/* Parallax Header Container (outlined ghost copy hidden on phones) */}
        <div className="relative mb-8 sm:mb-12 select-none">
          {/* Outlined Ghost Copy Behind */}
          <motion.h2
            style={disablePointerEffects ? undefined : { y: ghostY }}
            aria-hidden="true"
            className="hidden sm:block absolute inset-0 heading-section !text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.14)] pointer-events-none pb-[0.18em] -mb-[0.18em]"
          >
            {career.title}
          </motion.h2>

          {/* Foreground Title */}
          <div className="relative z-10 pb-[0.18em] -mb-[0.18em] overflow-hidden">
            <h2 className="heading-section">
              {career.title}
            </h2>
          </div>
        </div>

        {/* Scroll-Linked Word Opacity Paragraph */}
        <div className="max-w-[780px] text-[18px] leading-[1.55] sm:text-[22px] sm:leading-[1.5] text-[#8a8a8a] mb-10 sm:mb-12">
          {reduce
            ? career.text
            : words.map((word, i) => (
                <ScrollWord
                  key={i}
                  word={word}
                  progress={scrollYProgress}
                  index={i}
                  total={totalWords}
                  baseOpacity={isMobile ? 0.3 : 0.2}
                />
              ))}
        </div>

        {/* Two Buttons stacked full width on phones, inline row on >= 640px */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 pb-6 w-full sm:w-auto">
          {/* View About Pill Button */}
          <Magnetic className="w-full sm:w-auto">
            <Link
              to="/about"
              className="touch-press relative overflow-hidden group border border-transparent hover:border-[var(--red-500)] active:border-[var(--red-500)] inline-flex items-center justify-center w-full sm:w-auto h-[56px] sm:h-auto px-[28px] py-[16px] rounded-full text-[16px] font-medium bg-white text-black active:bg-[var(--red-500)] active:text-white transition-colors duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)]"
            >
              <span
                aria-hidden="true"
                className={`absolute inset-0 bg-[var(--red-500)] transform translate-y-full group-hover:translate-y-0 ${
                  disablePointerEffects
                    ? 'hidden'
                    : 'transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]'
                }`}
              />
              <MagneticInner
                className={`relative z-10 inline-flex items-center group-hover:text-white ${
                  disablePointerEffects ? 'transition-none' : 'transition-colors duration-350'
                }`}
              >
                <TextRoll text="View About" disableRoll={disablePointerEffects} />
              </MagneticInner>
            </Link>
          </Magnetic>

          {/* Hold-to-Download Resume Pill Button */}
          <Magnetic className="w-full sm:w-auto">
            <HoldButton
              holdMs={900}
              label="Download Resume"
              hint="Hold to download"
              onConfirm={handleDownloadResume}
              className="w-full sm:w-auto"
            />
          </Magnetic>
        </div>
      </div>
    </section>
  );
};
