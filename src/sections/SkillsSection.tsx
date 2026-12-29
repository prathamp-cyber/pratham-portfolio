import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { Marquee } from '../components/Marquee';
import { useMotionPrefs } from '../context/MotionPrefsContext';

export const SkillsSection: React.FC = () => {
  const { skills } = siteConfig;
  const { reduce } = useMotionPrefs();
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Parallax ghost title effect using safe JS function form
  const ghostY = useTransform(() => {
    if (reduce) return 0;
    const p = Math.min(1, Math.max(0, scrollYProgress.get()));
    return 40 - 80 * p;
  });

  // Split skills into 2 balanced rows
  const half = Math.ceil(skills.length / 2);
  const row1 = skills.slice(0, half);
  const row2 = skills.slice(half);

  return (
    <section
      ref={sectionRef}
      className="cv-section w-full py-16 sm:py-24 bg-[#000000] text-white border-t border-white/12 relative overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10 mb-16">
        {/* Parallax Header Container */}
        <div className="relative select-none">
          {/* Outlined Ghost Copy Behind */}
          <motion.h2
            style={reduce ? undefined : { y: ghostY }}
            aria-hidden="true"
            className="absolute inset-0 heading-section !text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.14)] pointer-events-none pb-[0.18em] -mb-[0.18em]"
          >
            Skills
          </motion.h2>

          {/* Foreground Title */}
          <div className="relative z-10 pb-[0.18em] -mb-[0.18em] overflow-hidden">
            <h2 className="heading-section">
              Skills
            </h2>
          </div>
        </div>
      </div>

      {/* Two Opposite-Direction Marquee Rows */}
      <div className="space-y-6">
        {/* Row 1: Left 40s */}
        <Marquee speed={40} direction="left" gap="16px" mask={true} pauseOnHover={true}>
          {row1.map((skill, idx) => (
            <span
              key={idx}
              className="inline-block px-[28px] py-[14px] rounded-full border border-white/15 text-[18px] font-normal text-white hover:bg-white hover:text-black transition-colors duration-300 cursor-pointer select-none whitespace-nowrap"
            >
              {skill}
            </span>
          ))}
        </Marquee>

        {/* Row 2: Right 45s */}
        <Marquee speed={45} direction="right" gap="16px" mask={true} pauseOnHover={true}>
          {row2.map((skill, idx) => (
            <span
              key={idx}
              className="inline-block px-[28px] py-[14px] rounded-full border border-white/15 text-[18px] font-normal text-white hover:bg-white hover:text-black transition-colors duration-300 cursor-pointer select-none whitespace-nowrap"
            >
              {skill}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
};
