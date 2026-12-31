import React, { useEffect, useRef } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { siteConfig, type Project, type WorkProjectDetail, type WorkStat } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';
import { GlowCard } from '../components/ui/GlowCard';
import { SectionLabel } from '../components/ui/SectionLabel';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';
import { MailLink } from '../components/ui/MailLink';
import { useScrollVelocityTilt } from '../hooks/useScrollVelocityTilt';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { useContactModal } from '../context/ContactModalContext';
import { CTASection } from '../sections/CTASection';
import { Footer } from '../components/Footer';
import { ease } from '../lib/motion';

function extractHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./i, '');
  } catch {
    return url.replace(/^https?:\/\/(www\.)?/i, '').split('/')[0] ?? url;
  }
}

const WorkStatCounter: React.FC<{ stat: WorkStat }> = ({ stat }) => {
  const { reduce } = useMotionPrefs();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  const countMV = useMotionValue(0);
  const displayValue = useTransform(() => String(Math.round(countMV.get())));

  useEffect(() => {
    if (!isInView) return;
    if (reduce) {
      countMV.set(stat.value);
      return;
    }

    const controls = animate(countMV, stat.value, {
      duration: 1.2,
      ease: ease.out,
    });
    return () => controls.stop();
  }, [isInView, reduce, stat.value, countMV]);

  return (
    <div ref={ref} className="border-t border-white/12 pt-[28px]">
      <div className="text-[clamp(48px,5vw,72px)] font-semibold tracking-[-0.04em] leading-none text-white tabular-nums">
        {reduce ? <span>{stat.value}</span> : <motion.span>{displayValue}</motion.span>}
      </div>
      <span
        aria-hidden="true"
        className="block w-[28px] h-[2px] rounded-full bg-[var(--red-500)] mt-3.5"
      />
      <p className="text-[16px] text-[#8a8a8a] font-normal mt-3">
        {stat.label}
      </p>
    </div>
  );
};

interface WorkProjectPanelProps {
  project: Project;
  detail?: WorkProjectDetail;
  index: number;
  tilt: MotionValue<number>;
}

const WorkProjectPanel: React.FC<WorkProjectPanelProps> = ({
  project,
  detail,
  index,
  tilt,
}) => {
  const { work } = siteConfig;
  const { reduce, finePointer, isMobile } = useMotionPrefs();
  const allowHoverLift = finePointer && !isMobile && !reduce;
  const disableParallax = reduce || !finePointer || isMobile;
  const panelRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: panelRef,
    offset: ['start end', 'end start'],
  });

  const imageParallaxY = useTransform(() => {
    if (disableParallax) return 0;
    const p = Math.min(1, Math.max(0, scrollYProgress.get()));
    return -16 + 32 * p;
  });

  const numeralParallaxY = useTransform(() => {
    if (disableParallax) return 0;
    const p = Math.min(1, Math.max(0, scrollYProgress.get()));
    return 24 - 48 * p;
  });

  const rotateZ = useTransform(() => (disableParallax ? 0 : tilt.get() * 0.4));

  const isReversed = index % 2 === 1;
  const indexNum = `0${index + 1}`;
  const hostname = project.liveUrl ? extractHostname(project.liveUrl) : '';
  const hasMeta = Boolean(detail?.industry || detail?.role);
  const insideItems = detail?.inside ?? [];

  const frameContent = (
    <div
      className={`rounded-[20px] border border-white/12 bg-[#0b0b0b] overflow-hidden ${
        allowHoverLift
          ? 'transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[6px]'
          : ''
      }`}
    >
      {/* 40px Browser Window Top Bar */}
      <div className="h-[40px] px-4 border-b border-white/[0.08] bg-[#0e0e0e] flex items-center justify-between gap-3">
        <div className="flex items-center gap-[6px] shrink-0" aria-hidden="true">
          <span className="w-[9px] h-[9px] rounded-full bg-[var(--red-500)]" />
          <span className="w-[9px] h-[9px] rounded-full bg-[#333333]" />
          <span className="w-[9px] h-[9px] rounded-full bg-[#333333]" />
        </div>

        {hostname && (
          <span className="mx-auto px-3.5 py-1 rounded-full bg-white/[0.04] text-[13px] text-[#8a8a8a] leading-none truncate max-w-[260px] select-none">
            {hostname}
          </span>
        )}

        <span className="hidden sm:block w-[39px] shrink-0" aria-hidden="true" />
      </div>

      {/* Project Image Viewport */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b0b0b]">
        {project.featured && work.featuredLabel && (
          <span className="pointer-events-none absolute top-3.5 left-3.5 sm:top-4 sm:left-4 z-20 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[13px] font-medium text-white bg-black/55 border border-[rgba(255,45,61,0.5)] leading-none select-none">
            <span
              aria-hidden="true"
              className="w-[6px] h-[6px] rounded-full bg-[var(--red-500)] shrink-0"
            />
            <span>{work.featuredLabel}</span>
          </span>
        )}

        <motion.div
          style={disableParallax ? undefined : { y: imageParallaxY, scale: 1.05 }}
          className="w-full h-full"
        >
          <div
            className={`w-full h-full ${
              allowHoverLift
                ? 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]'
                : ''
            }`}
          >
            <SmartImage
              src={project.image}
              alt={project.title}
              ratio="aspect-[16/10]"
              radius="0px"
              priority={index === 0}
              gradientIndex={index}
              containerClassName="!border-0 w-full h-full"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );

  return (
    <Reveal delay={0.08 * index}>
      <div ref={panelRef} className="mb-[32px]">
        <GlowCard
          as="article"
          className="bg-[#0a0a0a] border border-white/[0.08] rounded-[32px] p-[24px] sm:p-[40px]"
        >
          <div className="relative z-[1] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* MEDIA COLUMN (7/12 on desktop, first on mobile) */}
            <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
              <motion.div style={disableParallax ? undefined : { skewY: tilt, rotateZ }}>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.title} (opens in a new tab)`}
                    className="group block rounded-[20px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)]"
                  >
                    {frameContent}
                  </a>
                ) : (
                  <div className="group block rounded-[20px]">{frameContent}</div>
                )}
              </motion.div>
            </div>

            {/* TEXT COLUMN (5/12 on desktop) */}
            <div
              className={`lg:col-span-5 ${
                isReversed ? 'lg:order-1' : 'lg:order-2'
              } relative`}
            >
              {/* Outlined Index Numeral Behind Text */}
              <motion.span
                aria-hidden="true"
                style={{
                  ...(disableParallax ? {} : { y: numeralParallaxY }),
                  color: 'transparent',
                  WebkitTextStroke: '1px rgba(255, 255, 255, 0.07)',
                }}
                className="pointer-events-none select-none absolute -top-6 right-0 text-[110px] sm:text-[140px] font-bold leading-none z-0"
              >
                {indexNum}
              </motion.span>

              <div className="relative z-[1]">
                {project.tag && (
                  <Reveal>
                    <span className="inline-flex items-center gap-2 px-[14px] py-[6px] rounded-full border border-[rgba(255,45,61,0.4)] text-[13px] text-[#d6d6d6] leading-none mb-5">
                      <span
                        aria-hidden="true"
                        className="w-[6px] h-[6px] rounded-full bg-[var(--red-500)] shrink-0"
                      />
                      <span>{project.tag}</span>
                    </span>
                  </Reveal>
                )}

                <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden mb-3">
                  <Reveal delay={0.06}>
                    <h2 className="text-[clamp(30px,3.2vw,46px)] font-semibold tracking-[-0.03em] leading-[1.12] text-white">
                      {project.title}
                    </h2>
                  </Reveal>
                </div>

                {project.summary && (
                  <Reveal delay={0.1}>
                    <p className="text-[18px] leading-[1.6] text-[#d4d4d4]">
                      {project.summary}
                    </p>
                  </Reveal>
                )}

                {hasMeta && (
                  <Reveal delay={0.14}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 mt-6 border-y border-white/10">
                      {detail?.industry && (
                        <div>
                          <span className="block text-[13px] text-[#8a8a8a] mb-1">
                            {work.industryLabel}
                          </span>
                          <span className="block text-[17px] font-medium text-white leading-snug">
                            {detail.industry}
                          </span>
                        </div>
                      )}
                      {detail?.role && (
                        <div>
                          <span className="block text-[13px] text-[#8a8a8a] mb-1">
                            {work.roleLabel}
                          </span>
                          <span className="block text-[17px] font-medium text-white leading-snug">
                            {detail.role}
                          </span>
                        </div>
                      )}
                    </div>
                  </Reveal>
                )}

                {insideItems.length > 0 && (
                  <div className="mt-6">
                    <Reveal delay={0.16}>
                      <span className="block text-[13px] text-[#8a8a8a] font-medium mb-3">
                        {work.insideLabel}
                      </span>
                    </Reveal>
                    <ul className="space-y-2.5 list-none p-0 m-0">
                      {insideItems.map((bullet, bIdx) => (
                        <Reveal key={bullet} delay={0.08 * bIdx}>
                          <li className="flex items-start gap-3 text-[17px] text-[#d6d6d6] leading-[1.5]">
                            <svg
                              viewBox="0 0 20 20"
                              width="16"
                              height="16"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                              className="text-[var(--red-500)] shrink-0 mt-1"
                            >
                              <path d="M4.5 10.5l3.5 3.5 7.5-8" />
                            </svg>
                            <span>{bullet}</span>
                          </li>
                        </Reveal>
                      ))}
                    </ul>
                  </div>
                )}

                {project.liveUrl && (
                  <Reveal delay={0.2}>
                    <div className="mt-8">
                      <Magnetic>
                        <div className="relative inline-flex">
                          {!reduce && (
                            <span aria-hidden="true" className="red-cta-pulse-ring" />
                          )}
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${work.ctaLabel}: ${project.title} (opens in a new tab)`}
                            className="red-cta-btn group relative overflow-hidden h-[56px] px-[28px] rounded-full text-white text-[16px] font-semibold inline-flex items-center justify-center gap-2.5 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]"
                          >
                            {!reduce && (
                              <span aria-hidden="true" className="red-cta-shine" />
                            )}
                            <MagneticInner className="relative z-10 inline-flex items-center gap-2.5">
                              <span>{work.ctaLabel}</span>
                              <svg
                                viewBox="0 0 24 24"
                                width="18"
                                height="18"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                                className="transform group-hover:-rotate-45 transition-transform duration-300"
                              >
                                <path d="M7 17L17 7M17 7H7M17 7V17" />
                              </svg>
                            </MagneticInner>
                          </a>
                        </div>
                      </Magnetic>
                    </div>
                  </Reveal>
                )}
              </div>
            </div>
          </div>
        </GlowCard>
      </div>
    </Reveal>
  );
};

export const WorkPage: React.FC = () => {
  const { work, projects, process, fullName } = siteConfig;
  const { reduce } = useMotionPrefs();
  const { open: openContactModal } = useContactModal();
  const tilt = useScrollVelocityTilt({ max: 2 });

  const panelsSectionRef = useRef<HTMLElement>(null);
  const moreSoonSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.title = `${work.label} | ${fullName}`;
  }, [work.label, fullName]);

  useEffect(() => {
    const observeSection = (el: HTMLElement | null) => {
      if (!el) return undefined;
      el.dataset.inview = 'true';
      if (reduce || typeof IntersectionObserver === 'undefined') return undefined;

      const observer = new IntersectionObserver(
        ([entry]) => {
          el.dataset.inview = entry.isIntersecting ? 'true' : 'false';
        },
        { threshold: 0.01 }
      );
      observer.observe(el);
      return () => observer.disconnect();
    };

    const cleanupPanels = observeSection(panelsSectionRef.current);
    const cleanupMoreSoon = observeSection(moreSoonSectionRef.current);

    return () => {
      cleanupPanels?.();
      cleanupMoreSoon?.();
    };
  }, [reduce]);

  const hasTrailingPeriod = work.title.endsWith('.');

  return (
    <main className="w-full bg-[#000000] text-white min-h-screen overflow-x-clip">
      {/* 1. INTRO & STATS */}
      <section className="w-full pt-[200px] pb-12 sm:pb-16 bg-[#000000] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          {work.label && (
            <Reveal>
              <SectionLabel className="mb-6">
                {work.label}
              </SectionLabel>
            </Reveal>
          )}

          {work.title && (
            <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden mb-6">
              <Reveal delay={0.08}>
                <h1 className="heading-section">
                  {hasTrailingPeriod ? (
                    <>
                      {work.title.slice(0, -1)}
                      <span className="text-[var(--red-500)]">.</span>
                    </>
                  ) : (
                    work.title
                  )}
                </h1>
              </Reveal>
            </div>
          )}

          {work.intro && (
            <Reveal delay={0.16}>
              <p className="text-[#d4d4d4] text-[21px] leading-[1.5] max-w-[640px] font-normal">
                {work.intro}
              </p>
            </Reveal>
          )}

          {work.stats.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-[56px]">
              {work.stats.map((stat) => (
                <WorkStatCounter key={stat.label} stat={stat} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2. PROJECT PANELS */}
      {projects.length > 0 && (
        <section
          ref={panelsSectionRef}
          data-inview="true"
          className="w-full py-10 sm:py-16 bg-[#000000] text-white"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
            {projects.map((project, idx) => (
              <WorkProjectPanel
                key={project.slug}
                project={project}
                detail={work.details[project.slug]}
                index={idx}
                tilt={tilt}
              />
            ))}
          </div>
        </section>
      )}

      {/* 3. SERVICES BLOCK */}
      {work.services.length > 0 && (
        <section className="cv-section w-full py-16 sm:py-20 bg-[#000000] text-white border-t border-white/12">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
            {work.servicesTitle && (
              <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden mb-10">
                <Reveal>
                  <h2 className="text-[clamp(32px,3.4vw,52px)] font-semibold tracking-[-0.03em] leading-[1.15] text-white">
                    {work.servicesTitle}
                  </h2>
                </Reveal>
              </div>
            )}

            <Reveal delay={0.08}>
              <div className="flex flex-wrap gap-3">
                {work.services.map((service) => (
                  <button
                    key={service}
                    type="button"
                    onClick={(e) =>
                      openContactModal(e.currentTarget, { projectType: service })
                    }
                    className="px-5 py-3 rounded-full text-[15px] font-medium text-white bg-transparent border border-white/15 hover:bg-[var(--red-500)] hover:border-[var(--red-500)] hover:text-white transition-colors duration-300 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)]"
                  >
                    {service}
                  </button>
                ))}
              </div>
              <MailLink variant="inline" leadIn="Prefer email?" className="mt-6" />
            </Reveal>
          </div>
        </section>
      )}

      {/* 4. PROCESS BLOCK */}
      {process.steps.length > 0 && (
        <section className="cv-section w-full py-16 sm:py-20 bg-[#000000] text-white border-t border-white/12">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
            {work.processTitle && (
              <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden mb-12">
                <Reveal>
                  <h2 className="text-[clamp(32px,3.4vw,52px)] font-semibold tracking-[-0.03em] leading-[1.15] text-white">
                    {work.processTitle}
                  </h2>
                </Reveal>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {process.steps.map((step, idx) => (
                <Reveal key={step.title} delay={0.08 * idx}>
                  <GlowCard
                    scan={false}
                    className="bg-[#0a0a0a] border border-white/[0.08] rounded-[24px] p-6 h-full flex flex-col justify-between"
                  >
                    <span className="relative z-[1] font-mono text-[13px] text-[var(--red-400)] block mb-6">
                      0{idx + 1}
                    </span>
                    <div className="relative z-[1]">
                      <h3 className="text-[20px] font-medium text-white leading-snug mb-2">
                        {step.title}
                      </h3>
                      <p className="text-[15px] text-[#d4d4d4] leading-[1.55]">
                        {step.text}
                      </p>
                    </div>
                  </GlowCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. MORE SOON CARD */}
      {work.moreSoon && (
        <section
          ref={moreSoonSectionRef}
          data-inview="true"
          className="cv-section w-full pt-8 pb-20 sm:pb-24 bg-[#000000] text-white"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
            <Reveal>
              <div className="border border-dashed border-white/15 rounded-[28px] p-[40px] flex items-center justify-center gap-3.5 text-center">
                <span aria-hidden="true" className="relative inline-flex w-[8px] h-[8px] shrink-0">
                  {!reduce && (
                    <span className="red-dot-pulse absolute inset-0 rounded-full bg-[var(--red-500)]" />
                  )}
                  <span className="relative inline-block w-[8px] h-[8px] rounded-full bg-[var(--red-500)]" />
                </span>
                <p className="text-[22px] sm:text-[24px] font-medium text-white select-none">
                  {work.moreSoon}
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* 6. FOOTER CTA & FOOTER */}
      <CTASection />
      <Footer />
    </main>
  );
};

export default WorkPage;
