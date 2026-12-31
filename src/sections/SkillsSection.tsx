import React, { useEffect, useMemo, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Code2, Database, Smartphone, Users } from 'lucide-react';
import { siteConfig, type SkillGroup } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { Marquee } from '../components/Marquee';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';
import { GlowCard } from '../components/ui/GlowCard';
import { SectionLabel } from '../components/ui/SectionLabel';
import { MailLink } from '../components/ui/MailLink';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { useContactModal } from '../context/ContactModalContext';
import { ease, springs } from '../lib/motion';
import './SkillsSection.css';

const TILT_MAX_DEG = 4;
const MARQUEE_SPEED_S = 55;
const PILL_WAVE_MS = 45;

function getCategoryIcon(title: string) {
  const lower = title.toLowerCase();
  if (lower.includes('front')) return <Code2 size={22} strokeWidth={1.75} />;
  if (lower.includes('back')) return <Database size={22} strokeWidth={1.75} />;
  if (lower.includes('mobile')) return <Smartphone size={22} strokeWidth={1.75} />;
  return <Users size={22} strokeWidth={1.75} />;
}

const FourPointStar: React.FC = () => (
  <svg
    viewBox="0 0 16 16"
    width="14"
    height="14"
    fill="var(--red-500)"
    aria-hidden="true"
    style={{ filter: 'drop-shadow(0 0 8px var(--red-glow))' }}
    className="shrink-0"
  >
    <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
  </svg>
);

interface BentoCardProps {
  group: SkillGroup;
  index: number;
}

const BentoCard: React.FC<BentoCardProps> = ({ group, index }) => {
  const { reduce } = useMotionPrefs();

  const numText = `0${index + 1}`;
  const isWide = index === 0 || index === 3;
  const spanClass = isWide ? 'sm:col-span-1 lg:col-span-7' : 'sm:col-span-1 lg:col-span-5';

  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={
        reduce
          ? { duration: 0.2 }
          : { duration: 0.8, delay: index * 0.1, ease: ease.out }
      }
      className={spanClass}
    >
      <GlowCard
        tiltMax={TILT_MAX_DEG}
        scan={true}
        style={
          {
            '--pill-wave': reduce ? '0ms' : `${PILL_WAVE_MS}ms`,
          } as React.CSSProperties
        }
        className="skills-bento-card h-full bg-[#0a0a0a] border border-white/[0.08] rounded-[var(--radius-card)] sm:rounded-[28px] p-[24px] sm:p-[36px] flex flex-col justify-between"
      >
        {/* Watermark Numeral "01".."04" */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-[10px] -bottom-[24px] text-[88px] sm:text-[140px] font-bold leading-none z-0"
        >
          <span className="skills-watermark-base block">{numText}</span>
          <span className="skills-watermark-hover absolute inset-0 block">{numText}</span>
        </div>

        {/* Card Content (sits cleanly above glows & watermark at z-1) */}
        <div className="relative z-[1]">
          {/* Header Row: Circular Red Icon Chip + Index Number */}
          <div className="flex items-center justify-between gap-4 mb-5 sm:mb-7">
            <span
              aria-hidden="true"
              className="w-[40px] h-[40px] sm:w-[44px] sm:h-[44px] rounded-full border border-[rgba(255,45,61,0.35)] bg-[rgba(255,45,61,0.08)] text-[var(--red-400)] flex items-center justify-center shrink-0"
            >
              {getCategoryIcon(group.title)}
            </span>
            <span className="text-[13px] font-mono text-[#6b6b6b] select-none">
              {numText}
            </span>
          </div>

          <h3 className="text-[24px] sm:text-[28px] font-semibold tracking-[-0.02em] leading-snug text-white">
            {group.title}
          </h3>
          <p className="text-[15.5px] sm:text-[17px] text-[#8f8f8f] font-normal mt-1.5 sm:mt-2 mb-6 sm:mb-8 leading-relaxed">
            {group.description}
          </p>

          {/* Pills List */}
          <ul className="flex flex-wrap gap-2.5 list-none p-0 m-0">
            {group.items.map((skill, pIdx) => (
              <motion.li
                key={skill}
                aria-label={skill}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-10%' }}
                whileHover={
                  reduce
                    ? undefined
                    : {
                      y: -2,
                      scale: [1.04, 1],
                      transition: springs.pill,
                    }
                }
                transition={
                  reduce
                    ? { duration: 0.2 }
                    : {
                      duration: 0.45,
                      delay: index * 0.1 + pIdx * 0.04,
                      ease: ease.out,
                    }
                }
                style={{ '--i': pIdx } as React.CSSProperties}
                className="skills-pill rounded-full px-[16px] py-[10px] sm:px-[22px] sm:py-[12px] text-[14.5px] sm:text-[16px] font-medium text-white border border-white/[0.14] bg-white/[0.02] cursor-default select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)]"
              >
                {skill}
              </motion.li>
            ))}
          </ul>
        </div>
      </GlowCard>
    </motion.div>
  );
};

export const SkillsSection: React.FC = () => {
  const { skillGroups } = siteConfig;
  const { reduce, finePointer, isMobile } = useMotionPrefs();
  const disableParallax = reduce || !finePointer || isMobile;
  const { open: openContactModal } = useContactModal();
  const sectionRef = useRef<HTMLElement>(null);

  const allSkills = useMemo(
    () => skillGroups.flatMap((group) => group.items),
    [skillGroups]
  );

  // One IntersectionObserver on section pauses all infinite CSS animations when off screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    el.dataset.inview = 'true';
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        el.dataset.inview = entry.isIntersecting ? 'true' : 'false';
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const ghostY = useTransform(() => {
    if (disableParallax) return 0;
    const p = Math.min(1, Math.max(0, scrollYProgress.get()));
    return 40 - 80 * p;
  });

  return (
    <section
      id="skills"
      ref={sectionRef}
      data-inview="true"
      className="cv-section w-full py-[var(--section-y)] sm:py-28 bg-[#000000] text-white relative overflow-hidden"
    >
      {/* Background Ambience Layers (Blobs + Masked Dot Grid + Seam Edge Fades) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {!reduce && (
          <>
            <div
              style={{
                background: 'radial-gradient(circle, rgba(255, 45, 61, 0.10) 0%, transparent 70%)',
                filter: 'blur(40px)',
                willChange: 'transform',
              }}
              className="skills-blob-a skills-anim absolute -top-[140px] -left-[120px] w-[600px] h-[600px] rounded-full"
            />
            <div
              style={{
                background: 'radial-gradient(circle, rgba(255, 45, 61, 0.06) 0%, transparent 70%)',
                filter: 'blur(40px)',
                willChange: 'transform',
              }}
              className="skills-blob-b skills-anim absolute -bottom-[100px] -right-[80px] w-[420px] h-[420px] rounded-full"
            />
          </>
        )}

        <div className="skills-dot-grid absolute inset-0" />

        {/* Soft black edge fades so section dissolves into neighbouring sections */}
        <div
          style={{
            background: 'linear-gradient(to bottom, #000000 0%, transparent 100%)',
          }}
          className="absolute top-0 left-0 right-0 h-[84px]"
        />
        <div
          style={{
            background: 'linear-gradient(to top, #000000 0%, transparent 100%)',
          }}
          className="absolute bottom-0 left-0 right-0 h-[84px]"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-[1] max-w-[1280px] mx-auto px-[var(--page-x)] sm:px-10">
        {/* Eyebrow Label with 8px Red Pulsing Dot */}
        <Reveal>
          <SectionLabel observe={false} className="mb-5">
            What I work with
          </SectionLabel>
        </Reveal>

        {/* Parallax Header Container (outlined ghost copy hidden on phones) */}
        <div className="relative mb-10 sm:mb-14 select-none">
          <motion.h2
            style={disableParallax ? undefined : { y: ghostY }}
            aria-hidden="true"
            className="hidden sm:block absolute inset-0 heading-section !text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.14)] pointer-events-none pb-[0.18em] -mb-[0.18em]"
          >
            Skills
          </motion.h2>

          <div className="relative z-10 pb-[0.18em] -mb-[0.18em] overflow-hidden">
            <h2 className="heading-section">
              Skills
            </h2>
          </div>
        </div>

        {/* 12-Column Asymmetric Bento Grid (7/5 & 5/7 on Desktop, 2-col on Tablet, 1-col on Mobile) */}
        <div
          style={disableParallax ? undefined : { perspective: '1000px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-[14px] sm:gap-[20px]"
        >
          {skillGroups.map((group, idx) => (
            <BentoCard key={group.title} group={group} index={idx} />
          ))}
        </div>
      </div>

      {/* Skills Marquee Band */}
      <div className="relative z-[1] mt-[64px] sm:mt-[96px] border-t border-b border-white/[0.08] py-[22px] sm:py-[28px]">
        {/* Accessible non-duplicated list for screen readers */}
        <ul className="sr-only">
          {allSkills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        {reduce ? (
          <div className="max-w-[1280px] mx-auto px-[var(--page-x)] sm:px-10 flex flex-wrap items-center gap-[16px]">
            {allSkills.map((skill, idx) => (
              <React.Fragment key={skill}>
                <span className="skills-marquee-item text-[clamp(32px,9vw,46px)] sm:text-[clamp(40px,6vw,84px)] font-semibold tracking-[-0.03em] leading-[1.2] pb-[0.12em] cursor-default select-none">
                  {skill}
                </span>
                {idx < allSkills.length - 1 && <FourPointStar />}
              </React.Fragment>
            ))}
          </div>
        ) : (
          <div aria-hidden="true">
            <Marquee
              speed={isMobile ? 40 : MARQUEE_SPEED_S}
              direction="left"
              gap={isMobile ? '28px' : '48px'}
              pauseOnHover={!isMobile}
              mask={true}
            >
              {allSkills.map((skill) => (
                <div key={skill} className="flex items-center gap-[28px] sm:gap-[48px] shrink-0">
                  <span className="skills-marquee-item text-[clamp(32px,9vw,46px)] sm:text-[clamp(40px,6vw,84px)] font-semibold tracking-[-0.03em] leading-[1.2] pb-[0.12em] cursor-default select-none">
                    {skill}
                  </span>
                  <FourPointStar />
                </div>
              ))}
            </Marquee>
          </div>
        )}
      </div>

      {/* Red CTA Row */}
      <div className="relative z-[1] max-w-[1280px] mx-auto px-[var(--page-x)] sm:px-10 mt-[56px] sm:mt-[72px]">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 sm:gap-8">
            <p className="text-[clamp(22px,6.4vw,28px)] sm:text-[clamp(24px,2.6vw,36px)] font-semibold tracking-[-0.02em] leading-snug text-white max-w-[520px]">
              Need this stack on your next project?
            </p>

            <div className="flex flex-col items-start md:items-end gap-3 w-full md:w-auto shrink-0">
              <Magnetic className="w-full md:w-auto">
                <div className="relative w-full md:w-auto inline-flex">
                  {!reduce && (
                    <span aria-hidden="true" className="skills-cta-pulse-ring skills-anim" />
                  )}
                  <button
                    type="button"
                    onClick={(e) => openContactModal(e.currentTarget)}
                    className="skills-cta-btn group relative overflow-hidden w-full md:w-auto h-[56px] sm:h-[60px] px-[34px] rounded-full text-white text-[17px] sm:text-[18px] font-semibold inline-flex items-center justify-center gap-3 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    <span aria-hidden="true" className="skills-cta-shine" />
                    <MagneticInner className="relative z-10 inline-flex items-center gap-3">
                      <span>Start a project</span>
                      <svg
                        viewBox="0 0 24 24"
                        width="20"
                        height="20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="transform group-hover:-rotate-45 transition-transform duration-300"
                      >
                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                      </svg>
                    </MagneticInner>
                  </button>
                </div>
              </Magnetic>
              <MailLink variant="inline" leadIn="Or email" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
