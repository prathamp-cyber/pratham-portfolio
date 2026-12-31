import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { SectionLabel } from '../components/ui/SectionLabel';
import { GlowCard } from '../components/ui/GlowCard';
import { SmartImage } from '../components/SmartImage';
import { TiltMedia } from '../components/ui/TiltMedia';
import { useScrollVelocityTilt } from '../hooks/useScrollVelocityTilt';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';

const CircleArrowButton: React.FC = () => (
  <Magnetic>
    <span className="w-[44px] h-[44px] sm:w-[40px] sm:h-[40px] rounded-full border border-white/15 flex items-center justify-center shrink-0 text-white group-hover:bg-[var(--red-500)] group-hover:border-[var(--red-500)] group-hover:text-white group-active:bg-[var(--red-500)] group-active:border-[var(--red-500)] group-active:text-white transition-all duration-200 sm:duration-300">
      <MagneticInner>
        <svg
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:-rotate-45"
        >
          <path d="M7 17L17 7M17 7H7M17 7V17" />
        </svg>
      </MagneticInner>
    </span>
  </Magnetic>
);

export const ShowcaseSection: React.FC = () => {
  const { showcase, projects, projectsSection } = siteConfig;
  const { reduce, finePointer, isMobile } = useMotionPrefs();
  const disableParallax = reduce || !finePointer || isMobile;
  const tilt = useScrollVelocityTilt({ max: 2.5 });
  const bannerRef = useRef<HTMLAnchorElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const [activeSlide, setActiveSlide] = useState(0);

  const featuredProject = projects.find((p) => p.featured) ?? projects[0];
  const tileProjects = projects.filter((p) => p.slug !== featuredProject?.slug).slice(0, 3);

  const { scrollYProgress: bannerScroll } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });

  const bannerParallaxY = useTransform(() => {
    if (disableParallax) return 0;
    const p = Math.min(1, Math.max(0, bannerScroll.get()));
    return -18 + 36 * p;
  });

  useEffect(() => {
    const root = carouselRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = tileRefs.current.indexOf(entry.target as HTMLAnchorElement);
            if (idx !== -1) setActiveSlide(idx);
          }
        }
      },
      { root, threshold: 0.6 }
    );

    for (const el of tileRefs.current) {
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [tileProjects.length]);

  return (
    <section className="cv-section w-full py-[var(--section-y)] sm:pt-[96px] sm:pb-12 bg-[#000000] text-white overflow-x-clip">
      <div className="max-w-[1280px] mx-auto px-[var(--page-x)] sm:px-10">
        {/* Small Label */}
        <Reveal>
          <SectionLabel className="mb-6">
            {showcase.label}
          </SectionLabel>
        </Reveal>

        {/* Featured Project Banner (Preeti Designer) */}
        {featuredProject && (
          <Reveal delay={0.1}>
            <a
              ref={bannerRef}
              href={featuredProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${featuredProject.title} (opens in a new tab)`}
              className="group block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] rounded-[22px] sm:rounded-[28px]"
            >
              <TiltMedia tilt={tilt}>
                <GlowCard
                  tiltMax={0}
                  scan={false}
                  innerGlow={false}
                  className="rounded-[22px] sm:rounded-[28px]"
                >
                  <div className="relative w-full aspect-[4/3] md:aspect-[16/9] rounded-[22px] sm:rounded-[28px] overflow-hidden border border-white/12 bg-[#0b0b0b]">
                    {featuredProject.featured && (
                      <span className="pointer-events-none absolute top-4 left-4 sm:top-5 sm:left-5 z-20 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[13px] font-medium text-white bg-black/55 border border-[rgba(255,45,61,0.5)] leading-none select-none">
                        <span
                          aria-hidden="true"
                          className="w-[6px] h-[6px] rounded-full bg-[var(--red-500)] shrink-0"
                        />
                        <span>Featured</span>
                      </span>
                    )}
                    <motion.div
                      style={disableParallax ? undefined : { y: bannerParallaxY, scale: 1.06 }}
                      className="w-full h-full"
                    >
                      <SmartImage
                        src={featuredProject.image}
                        alt={featuredProject.title}
                        ratio="aspect-auto"
                        radius="0px"
                        priority={true}
                        gradientIndex={0}
                        hoverZoom={!disableParallax}
                        containerClassName="h-full !border-0"
                        className="w-full h-full object-cover object-center"
                      />
                    </motion.div>
                  </div>
                </GlowCard>
              </TiltMedia>

              <div className="mt-4 sm:mt-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="text-[19px] sm:text-[20px] font-medium text-white leading-tight truncate">
                    {featuredProject.title}
                  </h3>
                  <p className="text-[14px] text-[#8a8a8a] mt-1 truncate">
                    {featuredProject.tag}
                  </p>
                </div>
                <CircleArrowButton />
              </div>
            </a>
          </Reveal>
        )}

        {/* Section Heading & Paragraph + View more link */}
        <div className="mt-12 mb-8 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden">
              <Reveal delay={0.15}>
                <h2 className="heading-section">
                  {showcase.title}
                </h2>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <p className="text-[#d4d4d4] text-[17px] sm:text-[18px] leading-[1.5] mt-3 sm:mt-4 max-w-[620px]">
                {showcase.text}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.22} className="hidden sm:block shrink-0">
            <Magnetic>
              <Link
                to={showcase.linkUrl}
                className="group inline-flex items-center gap-2 text-[16px] font-medium text-[#d6d6d6] hover:text-[var(--red-400)] transition-colors cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] rounded-md py-1 shrink-0"
              >
                <MagneticInner className="inline-flex items-center gap-2">
                  <span>{showcase.linkLabel}</span>
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className={`text-[var(--red-400)] ${
                      reduce
                        ? ''
                        : 'transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                    }`}
                  >
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </MagneticInner>
              </Link>
            </Magnetic>
          </Reveal>
        </div>

        {/* Mobile (< 640px): Horizontal Scroll-Snap Carousel + 3 Progress Dashes + Ghost CTA */}
        <div className="sm:hidden">
          <div
            ref={carouselRef}
            className="-mx-[var(--page-x)] px-[var(--page-x)] scroll-px-[var(--page-x)] flex gap-[12px] overflow-x-auto snap-x snap-mandatory no-scrollbar"
          >
            {tileProjects.map((project, i) => (
              <a
                key={project.slug}
                ref={(el) => {
                  tileRefs.current[i] = el;
                }}
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title} (opens in a new tab)`}
                className="group shrink-0 w-[84%] max-w-[380px] snap-start block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] rounded-[20px]"
              >
                <SmartImage
                  src={project.image}
                  alt={project.title}
                  ratio="aspect-[3/2]"
                  radius="20px"
                  gradientIndex={i + 1}
                  hoverZoom={false}
                  className="w-full h-full object-cover object-center"
                />

                <div className="mt-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-[19px] font-medium text-white leading-tight truncate">
                      {project.title}
                    </h3>
                    <p className="text-[14px] text-[#8a8a8a] mt-1 truncate">
                      {project.tag}
                    </p>
                  </div>
                  <CircleArrowButton />
                </div>
              </a>
            ))}
          </div>

          {/* 3 Progress Dashes */}
          {tileProjects.length > 0 && (
            <div aria-hidden="true" className="mt-5 flex items-center justify-center gap-2">
              {tileProjects.map((project, idx) => (
                <span
                  key={project.slug}
                  className={`h-[3px] rounded-full transition-all duration-200 ${
                    activeSlide === idx
                      ? 'w-[22px] bg-[var(--red-500)]'
                      : 'w-[12px] bg-white/25'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Full-width Ghost Button "View all work" (52px) */}
          <Link
            to={projectsSection.linkUrl}
            className="touch-press mt-6 w-full h-[52px] rounded-full border border-white/20 active:border-[var(--red-500)] text-[16px] font-medium text-white flex items-center justify-center gap-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)]"
          >
            <span>{projectsSection.linkLabel}</span>
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="text-[var(--red-400)]"
            >
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </Link>
        </div>

        {/* Tablet & Desktop (>= 640px): 3-Tile Grid */}
        <div className="hidden sm:grid grid-cols-1 min-[900px]:grid-cols-3 gap-6 lg:gap-8">
          {tileProjects.map((project, i) => (
            <Reveal key={project.slug} delay={0.08 * (i + 1)}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title} (opens in a new tab)`}
                className="group block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] rounded-[20px]"
              >
                <TiltMedia tilt={tilt}>
                  <GlowCard
                    tiltMax={0}
                    scan={false}
                    innerGlow={false}
                    className="rounded-[20px]"
                  >
                    <SmartImage
                      src={project.image}
                      alt={project.title}
                      ratio="aspect-[3/2]"
                      radius="20px"
                      gradientIndex={i + 1}
                      hoverZoom={!disableParallax}
                      className="w-full h-full object-cover object-center"
                    />
                  </GlowCard>
                </TiltMedia>

                <div className="mt-4 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="text-[20px] font-medium text-white leading-tight truncate">
                      {project.title}
                    </h3>
                    <p className="text-[14px] text-[#8a8a8a] mt-1 truncate">
                      {project.tag}
                    </p>
                  </div>
                  <CircleArrowButton />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
