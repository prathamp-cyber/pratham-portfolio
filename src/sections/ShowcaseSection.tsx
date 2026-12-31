import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';
import { TiltMedia } from '../components/ui/TiltMedia';
import { useScrollVelocityTilt } from '../hooks/useScrollVelocityTilt';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';

const CircleArrowButton: React.FC = () => (
  <Magnetic>
    <span className="w-[40px] h-[40px] rounded-full border border-white/15 flex items-center justify-center shrink-0 text-white group-hover:bg-white group-hover:border-white group-hover:text-black transition-all duration-300">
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
  const { showcase, projects } = siteConfig;
  const { reduce } = useMotionPrefs();
  const tilt = useScrollVelocityTilt({ max: 2.5 });
  const bannerRef = useRef<HTMLAnchorElement>(null);

  const featuredProject = projects.find((p) => p.featured) ?? projects[0];
  const tileProjects = projects.filter((p) => p.slug !== featuredProject?.slug).slice(0, 3);

  const { scrollYProgress: bannerScroll } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });

  const bannerParallaxY = useTransform(() => {
    if (reduce) return 0;
    const p = Math.min(1, Math.max(0, bannerScroll.get()));
    return -18 + 36 * p;
  });

  return (
    <section className="cv-section w-full pt-[96px] pb-10 sm:pb-12 bg-[#000000] text-white">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Small Label */}
        <Reveal>
          <p className="text-[14px] font-medium text-[#8a8a8a] mb-6 select-none">
            {showcase.label}
          </p>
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
              className="group block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-[28px]"
            >
              <TiltMedia tilt={tilt}>
                <div className="relative w-full aspect-[4/3] md:aspect-[16/9] rounded-[28px] overflow-hidden border border-white/12 bg-[#0b0b0b]">
                  <motion.div
                    style={reduce ? undefined : { y: bannerParallaxY, scale: 1.06 }}
                    className="w-full h-full"
                  >
                    <SmartImage
                      src={featuredProject.image}
                      alt={featuredProject.title}
                      ratio="aspect-auto"
                      radius="0px"
                      priority={true}
                      gradientIndex={0}
                      hoverZoom={true}
                      containerClassName="h-full !border-0"
                      className="w-full h-full object-cover object-center"
                    />
                  </motion.div>
                </div>
              </TiltMedia>

              <div className="mt-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="text-[20px] font-medium text-white leading-tight truncate">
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

        {/* Section Heading & Paragraph */}
        <div className="mt-12 mb-12">
          <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden">
            <Reveal delay={0.15}>
              <h2 className="heading-section">
                {showcase.title}
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <p className="text-[#8a8a8a] text-[18px] leading-[1.5] mt-4 max-w-[620px]">
              {showcase.text}
            </p>
          </Reveal>
        </div>

        {/* 3 Other Project Tiles in One Row (>= 900px: 3 cols, below: 1 col) */}
        <div className="grid grid-cols-1 min-[900px]:grid-cols-3 gap-6 lg:gap-8">
          {tileProjects.map((project, i) => (
            <Reveal key={project.slug} delay={0.08 * (i + 1)}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title} (opens in a new tab)`}
                className="group block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-[20px]"
              >
                <TiltMedia tilt={tilt}>
                  <SmartImage
                    src={project.image}
                    alt={project.title}
                    ratio="aspect-[3/2]"
                    radius="20px"
                    gradientIndex={i + 1}
                    hoverZoom={true}
                    className="w-full h-full object-cover object-center"
                  />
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
