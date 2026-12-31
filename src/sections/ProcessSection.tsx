import React, { useEffect, useRef, useState } from 'react';
import { siteConfig, type ProcessStep } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { Marquee } from '../components/Marquee';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiFigma,
  SiGithub,
  SiVite,
  SiExpo,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import './ProcessSection.css';

const getToolIcon = (toolName: string) => {
  const nameLower = toolName.toLowerCase();
  if (nameLower.includes('react')) return <SiReact className="w-7 h-7" />;
  if (nameLower.includes('node')) return <SiNodedotjs className="w-7 h-7" />;
  if (nameLower.includes('mongo')) return <SiMongodb className="w-7 h-7" />;
  if (nameLower.includes('express')) return <SiExpress className="w-7 h-7" />;
  if (nameLower.includes('tailwind')) return <SiTailwindcss className="w-7 h-7" />;
  if (nameLower.includes('figma')) return <SiFigma className="w-7 h-7" />;
  if (nameLower.includes('github')) return <SiGithub className="w-7 h-7" />;
  if (nameLower.includes('vs code') || nameLower.includes('vscode'))
    return <VscVscode className="w-7 h-7" />;
  if (nameLower.includes('vite')) return <SiVite className="w-7 h-7" />;
  if (nameLower.includes('expo')) return <SiExpo className="w-7 h-7" />;

  const initials = toolName
    .split(' ')
    .map((w) => w[0])
    .join('')
    .substring(0, 2);
  return <span className="font-semibold text-sm tracking-tight">{initials}</span>;
};

const ProcessStepCard: React.FC<{ step: ProcessStep; index: number }> = ({
  step,
  index,
}) => {
  const { reduce, finePointer } = useMotionPrefs();
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const pointerRafRef = useRef<number | null>(null);
  const coordsRef = useRef<{ mx: number; my: number } | null>(null);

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
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!finePointer || reduce || e.pointerType === 'touch') return;
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    coordsRef.current = {
      mx: e.clientX - rect.left,
      my: e.clientY - rect.top,
    };

    if (pointerRafRef.current === null) {
      pointerRafRef.current = window.requestAnimationFrame(() => {
        pointerRafRef.current = null;
        const c = coordsRef.current;
        const el = cardRef.current;
        if (!c || !el) return;
        el.style.setProperty('--mx', `${c.mx.toFixed(1)}px`);
        el.style.setProperty('--my', `${c.my.toFixed(1)}px`);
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
  };

  const pointerMode = finePointer && !reduce ? 'fine' : !finePointer ? 'coarse' : 'reduced';
  const numText = `0${index + 1}`;

  return (
    <Reveal delay={0.08 * index}>
      <div
        ref={cardRef}
        data-pointer={pointerMode}
        data-hovered={isHovered ? 'true' : 'false'}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="process-step-card bg-[#0a0a0a] border border-white/[0.08] rounded-[24px] p-7 min-h-[250px] flex flex-col justify-between h-full"
      >
        {/* Watermark Step Numeral */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-[8px] -bottom-[18px] text-[88px] font-bold leading-none z-0"
        >
          <span className="process-watermark-base block">{numText}</span>
          <span className="process-watermark-hover absolute inset-0 block">{numText}</span>
        </div>

        <div className="relative z-[1] flex flex-col justify-between h-full">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[13px] font-mono text-[var(--red-400)] px-3 py-1 rounded-full border border-[rgba(255,45,61,0.32)] bg-[rgba(255,45,61,0.08)]">
              Step {numText}
            </span>
            <span
              aria-hidden="true"
              className="process-card-accent w-6 h-[2px] rounded-full bg-[var(--red-500)]"
            />
          </div>

          <div className="mt-8">
            <h3 className="text-[22px] font-medium text-white mb-2.5 leading-snug">
              {step.title}
            </h3>
            <p className="text-[15px] text-[#a8a8a8] leading-[1.55]">
              {step.text}
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
};

export const ProcessSection: React.FC = () => {
  const { process } = siteConfig;
  const { reduce } = useMotionPrefs();
  const sectionRef = useRef<HTMLElement>(null);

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

  const titleParts = process.title.includes('…')
    ? process.title.split('…')
    : [process.title, ''];

  const line1 = titleParts[0] ? `${titleParts[0]}…` : process.title;
  const line2 = titleParts[1] ? titleParts[1].trim() : '';

  return (
    <section
      id="process"
      ref={sectionRef}
      data-inview="true"
      className="cv-section w-full py-16 sm:py-24 bg-[#000000] text-white border-t border-white/[0.08] relative overflow-hidden"
    >
      {/* Subtle Red Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          style={{
            background: 'radial-gradient(circle, rgba(255, 45, 61, 0.07) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
          className="absolute -top-[120px] right-[8%] w-[520px] h-[520px] rounded-full"
        />
      </div>

      <div className="relative z-[1] max-w-[1280px] mx-auto px-5 sm:px-10 mb-16">
        <Reveal>
          <div className="flex items-center gap-3 mb-4 select-none">
            <span aria-hidden="true" className="relative inline-flex w-[8px] h-[8px] shrink-0">
              {!reduce && (
                <span className="process-dot-pulse process-anim absolute inset-0 rounded-full bg-[var(--red-500)]" />
              )}
              <span className="relative inline-block w-[8px] h-[8px] rounded-full bg-[var(--red-500)]" />
            </span>
            <p className="text-[14px] font-medium text-[#8a8a8a]">
              Workflow
            </p>
          </div>
        </Reveal>

        <div className="max-w-3xl mb-4">
          <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden">
            <Reveal>
              <h2 className="heading-section">
                {line1}
              </h2>
            </Reveal>
          </div>
          {line2 && (
            <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden">
              <Reveal delay={0.1}>
                <h2 className="heading-section">
                  {line2}
                </h2>
              </Reveal>
            </div>
          )}
        </div>

        <Reveal delay={0.2}>
          <p className="text-[19px] text-[#8a8a8a] font-normal mb-12 max-w-[600px]">
            {process.subtitle}
          </p>
        </Reveal>

        {/* 4 Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {process.steps.map((step, idx) => (
            <ProcessStepCard key={idx} step={step} index={idx} />
          ))}
        </div>
      </div>

      {/* Toolkit Marquee */}
      <div className="relative z-[1] mt-14">
        <Marquee speed={35} direction="left" gap="20px" mask={true} pauseOnHover={true}>
          {process.tools.map((tool, idx) => (
            <div
              key={idx}
              title={tool}
              className="process-tool-chip px-5 h-[60px] rounded-[16px] bg-[#0a0a0a] border border-white/[0.10] flex items-center gap-3 shrink-0 cursor-pointer"
            >
              <span className="process-tool-icon text-white">
                {getToolIcon(tool)}
              </span>
              <span className="text-[14px] font-medium text-[#d6d6d6] select-none">
                {tool}
              </span>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
};
