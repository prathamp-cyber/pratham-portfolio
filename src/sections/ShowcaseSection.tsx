import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { ProjectPreview } from '../components/ProjectPreview';
import { TiltMedia } from '../components/ui/TiltMedia';
import { useScrollVelocityTilt } from '../hooks/useScrollVelocityTilt';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';

export const ShowcaseSection: React.FC = () => {
  const { showcase, projects } = siteConfig;
  const tilt = useScrollVelocityTilt({ max: 2.5 });

  const featuredProject = projects[0];
  const showcaseProjects = projects.slice(0, 4);

  const defaultTextLines =
    showcase.textLines ||
    showcase.text.split('. ').map((s, i, arr) => (i < arr.length - 1 ? s + '.' : s));

  return (
    <section className="cv-section w-full pt-[96px] pb-16 sm:pb-24 bg-[#000000] text-white">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Small Label */}
        <Reveal>
          <p className="text-[14px] font-medium text-[#8a8a8a] mb-6 select-none">
            {showcase.label}
          </p>
        </Reveal>

        {/* Featured Project Banner */}
        <Reveal delay={0.1}>
          <Link
            to={`/casestudies/${featuredProject.slug}`}
            aria-label={`View ${featuredProject.title} case study`}
            className="group block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-[28px]"
          >
            <TiltMedia tilt={tilt}>
              <ProjectPreview
                src={featuredProject.cover || showcase.banner}
                alt={featuredProject.title}
                variant={featuredProject.previewVariant}
                ratio="aspect-[563/840] md:aspect-[1356/720] lg:aspect-[1704/720]"
                radius="28px"
                hoverZoom={true}
              />
            </TiltMedia>
          </Link>
        </Reveal>

        {/* Text Block & Link below banner */}
        <div className="mt-10 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden">
              <Reveal delay={0.15}>
                <h2 className="heading-section">
                  {showcase.title}
                </h2>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <div className="text-[#8a8a8a] text-[18px] leading-[1.5] mt-4 space-y-1">
                {defaultTextLines.map((line, idx) => (
                  <p key={idx} className="block">
                    {line}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.25}>
            <Link
              to="/work"
              className="group inline-flex items-center gap-2 text-[16px] font-medium text-white hover:text-neutral-300 transition-colors shrink-0 cursor-pointer select-none"
            >
              <span>{showcase.linkLabel}</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                →
              </span>
            </Link>
          </Reveal>
        </div>

        {/* 4 Client Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {showcaseProjects.map((project, i) => (
            <Reveal key={project.slug} delay={0.08 * i}>
              <article className="group bg-[#0b0b0b] border border-white/12 rounded-[22px] p-4 hover:border-white/30 transition-colors duration-300 flex flex-col justify-between h-full">
                <div>
                  <Link
                    to={`/casestudies/${project.slug}`}
                    aria-label={`View ${project.title} case study`}
                    className="block"
                  >
                    <TiltMedia tilt={tilt}>
                      <ProjectPreview
                        src={project.thumb}
                        alt={project.title}
                        variant={project.previewVariant}
                        ratio="3/2"
                        radius="16px"
                        gradientIndex={i}
                        hoverZoom={true}
                      />
                    </TiltMedia>
                  </Link>

                  <div className="mt-4">
                    <span className="text-[12px] text-[#8a8a8a] font-medium block mb-1">
                      {project.role}
                    </span>
                    <h3 className="text-[18px] font-semibold text-white tracking-tight">
                      <Link
                        to={`/casestudies/${project.slug}`}
                        className="hover:text-neutral-200 transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="text-[14px] text-[#a8a8a8] leading-[1.45] mt-1.5 line-clamp-2">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-medium text-[#d6d6d6] bg-white/[0.04] border border-white/10 rounded-full px-2.5 py-0.5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-white/10">
                  {project.liveUrl ? (
                    <Magnetic>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[13px] font-medium bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer"
                      >
                        <MagneticInner className="inline-flex items-center gap-1">
                          <span>Live Site</span>
                          <span aria-hidden="true">↗</span>
                        </MagneticInner>
                      </a>
                    </Magnetic>
                  ) : (
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-[12px] font-medium text-[#777] border border-white/10 bg-white/[0.02] select-none">
                      Client Hosted
                    </span>
                  )}

                  <Magnetic>
                    <Link
                      to={`/casestudies/${project.slug}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[13px] font-medium text-white border border-white/20 hover:border-white transition-colors cursor-pointer"
                    >
                      <MagneticInner className="inline-flex items-center gap-1">
                        <span>Case Study</span>
                        <span aria-hidden="true">→</span>
                      </MagneticInner>
                    </Link>
                  </Magnetic>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
