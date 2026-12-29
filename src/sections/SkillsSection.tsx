import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { useMotionPrefs } from '../context/MotionPrefsContext';

export const SkillsSection: React.FC = () => {
  const { skillGroups } = siteConfig;
  const { reduce } = useMotionPrefs();
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const ghostY = useTransform(() => {
    if (reduce) return 0;
    const p = Math.min(1, Math.max(0, scrollYProgress.get()));
    return 40 - 80 * p;
  });

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="cv-section w-full py-16 sm:py-24 bg-[#000000] text-white border-t border-white/12 relative overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Parallax Header Container */}
        <div className="relative mb-14 select-none">
          <motion.h2
            style={reduce ? undefined : { y: ghostY }}
            aria-hidden="true"
            className="absolute inset-0 heading-section !text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.14)] pointer-events-none pb-[0.18em] -mb-[0.18em]"
          >
            Skills
          </motion.h2>

          <div className="relative z-10 pb-[0.18em] -mb-[0.18em] overflow-hidden">
            <h2 className="heading-section">
              Skills
            </h2>
          </div>
        </div>

        {/* Grouped Skills Grid: Frontend | Backend | Mobile | Soft Skills */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group, idx) => (
            <Reveal key={group.title} delay={idx * 0.08}>
              <div className="bg-[#0b0b0b] border border-white/12 rounded-[24px] p-7 sm:p-8 h-full flex flex-col justify-between hover:border-white/25 transition-colors duration-300">
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-2">
                    <h3 className="text-[22px] font-semibold text-white tracking-tight">
                      {group.title}
                    </h3>
                    <span className="text-[13px] font-mono text-[#666] select-none">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-[15px] text-[#8a8a8a] mb-6">
                    {group.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-block px-4 py-2 rounded-full border border-white/15 bg-white/[0.02] text-[14px] font-medium text-[#e5e5e5] hover:bg-white hover:text-black transition-colors duration-250 select-none"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
