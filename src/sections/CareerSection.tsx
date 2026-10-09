import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';

// Helper component for text-roll button label effect
const TextRoll: React.FC<{ text: string }> = ({ text }) => {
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
}> = ({ word, progress, index, total }) => {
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
    return 0.2 + 0.8 * t;
  });

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.3em]">
      {word}
    </motion.span>
  );
};

export const CareerSection: React.FC = () => {
  const { career, resumeUrl } = siteConfig;
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.9', 'end 0.3'],
  });

  // Parallax: background ghost title moves up ~40px slower
  const ghostY = useTransform(() => {
    const p = Math.min(1, Math.max(0, scrollYProgress.get()));
    return 40 - 80 * p;
  });

  // Words array for scroll-linked opacity reveal
  const words = career.text.split(' ');
  const totalWords = words.length;

  return (
    <section
      ref={sectionRef}
      className="w-full py-16 sm:py-24 bg-[#000000] text-white border-t border-white/12 relative overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Parallax Header Container */}
        <div className="relative mb-12 select-none">
          {/* Outlined Ghost Copy Behind */}
          <motion.h2
            style={{ y: ghostY }}
            aria-hidden="true"
            className="absolute inset-0 heading-section !text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.14)] pointer-events-none pb-[0.18em] -mb-[0.18em]"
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
        <div className="max-w-[780px] text-[22px] leading-[1.5] text-[#8a8a8a] mb-12">
          {words.map((word, i) => (
            <ScrollWord
              key={i}
              word={word}
              progress={scrollYProgress}
              index={i}
              total={totalWords}
            />
          ))}
        </div>

        {/* Two Buttons in a Row with Text-Roll Hover */}
        <div className="flex flex-wrap items-center gap-4">
          {/* View About Pill Button */}
          <Link
            to="/about"
            className="group inline-flex items-center px-[28px] py-[16px] rounded-full text-[16px] font-medium bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer"
          >
            <TextRoll text="View About" />
          </Link>

          {/* Download Resume Pill Button */}
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center px-[28px] py-[16px] rounded-full text-[16px] font-medium bg-transparent text-white border border-white/20 hover:border-white transition-colors cursor-pointer"
          >
            <TextRoll text="Download Resume" />
          </a>
        </div>
      </div>
    </section>
  );
};
