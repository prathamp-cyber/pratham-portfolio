import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';

const RowTextRoll: React.FC<{ text: string; disableRoll?: boolean }> = ({
  text,
  disableRoll = false,
}) => {
  if (disableRoll) {
    return <span className="block select-none">{text}</span>;
  }

  return (
    <span className="relative block overflow-hidden h-[1.18em] leading-[1.18] select-none">
      <span className="flex flex-col transition-transform duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1/2">
        <span>{text}</span>
        <span>{text}</span>
      </span>
    </span>
  );
};

export const CaseStudiesSection: React.FC = () => {
  const { projects, projectsSection } = siteConfig;
  const { reduce } = useMotionPrefs();

  return (
    <section
      id="case-studies"
      className="cv-section w-full py-16 sm:py-24 bg-[#000000] text-white border-t border-white/12 relative"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Heading */}
        <div className="pb-8 border-b border-white/12 mb-2 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden">
            <Reveal>
              <h2 className="heading-section">
                {projectsSection.title}
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <Magnetic>
              <Link
                to={projectsSection.linkUrl}
                className="group inline-flex items-center gap-2 text-[16px] font-medium text-[#d6d6d6] hover:text-[var(--red-400)] transition-colors cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] rounded-md py-1 shrink-0"
              >
                <MagneticInner className="inline-flex items-center gap-2">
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

        {/* Full-width Project Rows */}
        <div>
          {projects.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.06}>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.title} (opens in a new tab)`}
                className="group relative flex items-center justify-between gap-6 py-[40px] px-0 border-b border-white/12 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] rounded-lg"
              >
                <div
                  className={
                    reduce
                      ? 'min-w-0'
                      : 'min-w-0 transition-transform duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-4'
                  }
                >
                  <h3 className="text-[clamp(32px,4.5vw,64px)] font-medium text-white tracking-tight">
                    <RowTextRoll text={project.title} disableRoll={reduce} />
                  </h3>
                </div>

                <Magnetic>
                  <span className="w-[56px] h-[56px] rounded-full border border-white/15 flex items-center justify-center shrink-0 text-white group-hover:bg-[var(--red-500)] group-hover:border-[var(--red-500)] group-hover:text-white transition-all duration-450">
                    <MagneticInner>
                      <span
                        aria-hidden="true"
                        className="inline-block text-xl transition-transform duration-450 group-hover:-rotate-45"
                      >
                        →
                      </span>
                    </MagneticInner>
                  </span>
                </Magnetic>

                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-0 right-0 -bottom-px h-px bg-[var(--red-500)] origin-left scale-x-0 group-hover:scale-x-100 ${
                    reduce
                      ? 'transition-none'
                      : 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
                  }`}
                />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
