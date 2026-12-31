import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { Code2, Database, Smartphone, Users } from 'lucide-react';
import { siteConfig, type SkillGroup } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { Marquee } from '../components/Marquee';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { useContactModal } from '../context/ContactModalContext';
import { ease, springs } from '../lib/motion';
import './SkillsSection.css';

const TILT_MAX_DEG = 4;
const GLOW_RADIUS_PX = 260;
const SCAN_DURATION_S = 0.9;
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
  const { reduce, finePointer } = useMotionPrefs();
  const cardRef = useRef<HTMLDivElement>(null);
  const scanHeightRef = useRef<number>(420);

  const [isHovered, setIsHovered] = useState(false);
  const [scanTriggered, setScanTriggered] = useState(false);

  const isInView = useInView(cardRef, { once: true, margin: '-10%' });

  // 3D Tilt MotionValues driven strictly inside rAF (finePointer && !reduce only)
  const targetRotateX = useMotionValue(0);
  const targetRotateY = useMotionValue(0);
  const rotateX = useSpring(targetRotateX, springs.tilt);
  const rotateY = useSpring(targetRotateY, springs.tilt);

  const pointerRafRef = useRef<number | null>(null);
  const pendingPointerRef = useRef<{ mx: number; my: number; rx: number; ry: number } | null>(
    null
  );

  // Measure card height once upon first entering viewport for pure translateY scan line
  useEffect(() => {
    if (!isInView || scanTriggered || reduce) return;
    if (cardRef.current) {
      scanHeightRef.current = cardRef.current.offsetHeight || 420;
    }
    setScanTriggered(true);
  }, [isInView, scanTriggered, reduce]);

  useEffect(() => {
    return () => {
      if (pointerRafRef.current !== null) {
        window.cancelAnimationFrame(pointerRafRef.current);
      }
    };
  }, []);

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!finePointer || reduce || e.pointerType === 'touch') return;
    setIsHovered(true);
    if (cardRef.current) {
      cardRef.current.style.willChange = 'transform';
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!finePointer || reduce || e.pointerType === 'touch') return;
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const nx = Math.max(-1, Math.min(1, (mx / rect.width - 0.5) * 2));
    const ny = Math.max(-1, Math.min(1, (my / rect.height - 0.5) * 2));

    pendingPointerRef.current = {
      mx,
      my,
      rx: -ny * TILT_MAX_DEG,
      ry: nx * TILT_MAX_DEG,
    };

    if (pointerRafRef.current === null) {
      pointerRafRef.current = window.requestAnimationFrame(() => {
        pointerRafRef.current = null;
        const next = pendingPointerRef.current;
        const el = cardRef.current;
        if (!next || !el) return;

        el.style.setProperty('--mx', `${next.mx.toFixed(1)}px`);
        el.style.setProperty('--my', `${next.my.toFixed(1)}px`);
        targetRotateX.set(next.rx);
        targetRotateY.set(next.ry);
      });
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!finePointer || reduce || e.pointerType === 'touch') return;
    if (pointerRafRef.current !== null) {
      window.cancelAnimationFrame(pointerRafRef.current);
      pointerRafRef.current = null;
    }
    setIsHovered(false);
    targetRotateX.set(0);
    targetRotateY.set(0);
    if (cardRef.current) {
      cardRef.current.style.willChange = 'auto';
    }
  };

  const numText = `0${index + 1}`;
  const isWide = index === 0 || index === 3;
  const spanClass = isWide ? 'sm:col-span-1 lg:col-span-7' : 'sm:col-span-1 lg:col-span-5';
  const pointerMode = finePointer && !reduce ? 'fine' : !finePointer ? 'coarse' : 'reduced';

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
      <motion.div
        ref={cardRef}
        data-pointer={pointerMode}
        data-hovered={isHovered ? 'true' : 'false'}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          {
            rotateX: finePointer && !reduce ? rotateX : 0,
            rotateY: finePointer && !reduce ? rotateY : 0,
            transformStyle: 'preserve-3d',
            '--glow-radius': `${GLOW_RADIUS_PX}px`,
            '--pill-wave': reduce ? '0ms' : `${PILL_WAVE_MS}ms`,
          } as React.CSSProperties
        }
        className="skills-bento-card h-full bg-[#0a0a0a] border border-white/[0.08] rounded-[28px] p-[24px] sm:p-[36px] flex flex-col justify-between"
      >
        {/* One-time Scan Line on Enter */}
        {scanTriggered && !reduce && (
          <motion.span
            aria-hidden="true"
            initial={{ y: 0, opacity: 0 }}
            animate={{
              y: [0, scanHeightRef.current],
              opacity: [0, 1, 1, 0],
            }}
            transition={{
              duration: SCAN_DURATION_S,
              ease: ease.out,
              times: [0, 0.15, 0.85, 1],
            }}
            style={{
              background: 'linear-gradient(90deg, transparent, var(--red-500), transparent)',
              boxShadow: '0 0 18px var(--red-glow)',
            }}
            className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] z-20"
          />
        )}

        {/* Watermark Numeral "01".."04" */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-[10px] -bottom-[24px] text-[96px] sm:text-[140px] font-bold leading-none z-0"
        >
          <span className="skills-watermark-base block">{numText}</span>
          <span className="skills-watermark-hover absolute inset-0 block">{numText}</span>
        </div>

        {/* Card Content (sits cleanly above glows & watermark at z-1) */}
        <div className="relative z-[1]">
          {/* Header Row: 44px Circular Red Icon Chip + Index Number */}
          <div className="flex items-center justify-between gap-4 mb-7">
            <span
              aria-hidden="true"
              className="w-[44px] h-[44px] rounded-full border border-[rgba(255,45,61,0.35)] bg-[rgba(255,45,61,0.08)] text-[var(--red-400)] flex items-center justify-center shrink-0"
            >
              {getCategoryIcon(group.title)}
            </span>
            <span className="text-[13px] font-mono text-[#6b6b6b] select-none">
              {numText}
            </span>
          </div>

          <h3 className="text-[28px] font-semibold tracking-[-0.02em] leading-snug text-white">
            {group.title}
          </h3>
          <p className="text-[17px] text-[#8f8f8f] font-normal mt-2 mb-8 leading-relaxed">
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
                className="skills-pill rounded-full px-[22px] py-[12px] text-[16px] font-medium text-white border border-white/[0.14] bg-white/[0.02] cursor-default select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)]"
              >
                {skill}
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const SkillsSection: React.FC = () => {
  const { skillGroups } = siteConfig;
  const { reduce } = useMotionPrefs();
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
    if (reduce) return 0;
    const p = Math.min(1, Math.max(0, scrollYProgress.get()));
    return 40 - 80 * p;
  });

  return (
    <section
      id="skills"
      ref={sectionRef}
      data-inview="true"
      className="cv-section w-full py-20 sm:py-28 bg-[#000000] text-white relative overflow-hidden"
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
      <div className="relative z-[1] max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Eyebrow Label with 8px Red Pulsing Dot */}
        <Reveal>
          <div className="flex items-center gap-3 mb-5 select-none">
            <span aria-hidden="true" className="relative inline-flex w-[8px] h-[8px] shrink-0">
              {!reduce && (
                <span className="skills-dot-pulse skills-anim absolute inset-0 rounded-full bg-[var(--red-500)]" />
              )}
              <span className="relative inline-block w-[8px] h-[8px] rounded-full bg-[var(--red-500)]" />
            </span>
            <p className="text-[14px] font-medium text-[#8a8a8a]">
              What I work with
            </p>
          </div>
        </Reveal>

        {/* Parallax Header Container (Preserving Shared Heading Token) */}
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

        {/* 12-Column Asymmetric Bento Grid (7/5 & 5/7 on Desktop, 2-col on Tablet, 1-col on Mobile) */}
        <div
          style={{ perspective: '1000px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-[20px]"
        >
          {skillGroups.map((group, idx) => (
            <BentoCard key={group.title} group={group} index={idx} />
          ))}
        </div>
      </div>

      {/* Skills Marquee Band */}
      <div className="relative z-[1] mt-[96px] border-t border-b border-white/[0.08] py-[28px]">
        {/* Accessible non-duplicated list for screen readers */}
        <ul className="sr-only">
          {allSkills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        {reduce ? (
          <div className="max-w-[1280px] mx-auto px-5 sm:px-10 flex flex-wrap items-center gap-[16px]">
            {allSkills.map((skill, idx) => (
              <React.Fragment key={skill}>
                <span className="skills-marquee-item text-[clamp(32px,9vw,48px)] sm:text-[clamp(40px,6vw,84px)] font-semibold tracking-[-0.03em] leading-[1.2] pb-[0.12em] cursor-default select-none">
                  {skill}
                </span>
                {idx < allSkills.length - 1 && <FourPointStar />}
              </React.Fragment>
            ))}
          </div>
        ) : (
          <div aria-hidden="true">
            <Marquee speed={MARQUEE_SPEED_S} direction="left" gap="48px" pauseOnHover={true} mask={true}>
              {allSkills.map((skill) => (
                <div key={skill} className="flex items-center gap-[48px] shrink-0">
                  <span className="skills-marquee-item text-[clamp(32px,9vw,48px)] sm:text-[clamp(40px,6vw,84px)] font-semibold tracking-[-0.03em] leading-[1.2] pb-[0.12em] cursor-default select-none">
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
      <div className="relative z-[1] max-w-[1280px] mx-auto px-5 sm:px-10 mt-[72px]">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <p className="text-[clamp(24px,2.6vw,36px)] font-semibold tracking-[-0.02em] leading-snug text-white max-w-[520px]">
              Need this stack on your next project?
            </p>

            <div className="w-full md:w-auto shrink-0">
              <Magnetic className="w-full md:w-auto">
                <div className="relative w-full md:w-auto inline-flex">
                  {!reduce && (
                    <span aria-hidden="true" className="skills-cta-pulse-ring skills-anim" />
                  )}
                  <button
                    type="button"
                    onClick={(e) => openContactModal(e.currentTarget)}
                    className="skills-cta-btn group relative overflow-hidden w-full md:w-auto h-[60px] px-[34px] rounded-full text-white text-[18px] font-semibold inline-flex items-center justify-center gap-3 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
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
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
