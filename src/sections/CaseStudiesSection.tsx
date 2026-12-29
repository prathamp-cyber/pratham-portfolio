import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { ProjectPreview } from '../components/ProjectPreview';
import { PillTabs, PillTabPanel } from '../components/ui/PillTabs';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';

const RowTextRoll: React.FC<{ text: string }> = ({ text }) => {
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
  const { tabs, projects } = siteConfig;
  const [activeTab, setActiveTab] = useState<string>(tabs[0] || 'All');
  const tabLayoutId = 'home-case-studies-tabs';

  const filteredProjects =
    activeTab === 'All'
      ? projects.slice(0, 3)
      : projects.filter((p) => p.category === activeTab).slice(0, 3);

  return (
    <section
      id="case-studies"
      className="cv-section w-full py-16 sm:py-24 bg-[#000000] text-white border-t border-white/12 relative"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Filter Tabs Row */}
        <div className="flex items-center justify-between flex-wrap gap-6 mb-10">
          <Reveal>
            <PillTabs
              items={tabs}
              value={activeTab}
              onChange={setActiveTab}
              layoutId={tabLayoutId}
              idPrefix={tabLayoutId}
              ariaLabel="Filter work previews"
            />
          </Reveal>
        </div>

        {/* Tab Preview Cards */}
        <div className="mb-20">
          <PillTabPanel activeKey={activeTab} idPrefix={tabLayoutId}>
            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {filteredProjects.map((project, i) => (
                  <Link
                    key={project.slug}
                    to={`/casestudies/${project.slug}`}
                    className="group bg-[#0b0b0b] border border-white/12 hover:border-white/30 transition-colors rounded-[22px] p-4 flex flex-col justify-between"
                  >
                    <ProjectPreview
                      src={project.thumb}
                      alt={project.title}
                      variant={project.previewVariant}
                      ratio="3/2"
                      radius="16px"
                      gradientIndex={i}
                      hoverZoom={true}
                    />
                    <div className="mt-4 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="text-[17px] font-medium text-white truncate">
                          {project.title}
                        </h3>
                        <p className="text-[13px] text-[#8a8a8a] mt-1 line-clamp-2">
                          {project.summary}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="text-[#8a8a8a] group-hover:text-white transition-colors shrink-0 mt-0.5"
                      >
                        →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="bg-[#0b0b0b] border border-white/12 rounded-[22px] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-[20px] font-medium text-white mb-1">
                    Mobile apps with React Native
                  </h3>
                  <p className="text-[15px] text-[#8a8a8a]">
                    Client mobile builds are in progress. Explore web and system case studies or get in touch.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('All')}
                  className="px-5 py-2.5 rounded-full text-[14px] font-medium bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer shrink-0"
                >
                  View all work
                </button>
              </div>
            )}
          </PillTabPanel>
        </div>

        {/* Case Studies Header */}
        <div className="flex items-end justify-between gap-4 pb-8 border-b border-white/12 mb-2">
          <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden">
            <Reveal>
              <h2 className="heading-section">
                Case Studies
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Link
              to="/work"
              className="group hidden sm:inline-flex items-center gap-2 text-[16px] font-medium text-white hover:text-neutral-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-md select-none"
            >
              <span>View all work</span>
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                →
              </span>
            </Link>
          </Reveal>
        </div>

        {/* Full-width Detailed Case Study Rows */}
        <div className="divide-y divide-white/12">
          {projects.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.06}>
              <div className="group flex flex-col lg:flex-row lg:items-center justify-between gap-6 py-[32px] sm:py-[36px]">
                <Link
                  to={`/casestudies/${project.slug}`}
                  className="flex-1 min-w-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-lg"
                >
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="text-[12px] font-medium text-[#8a8a8a] px-2.5 py-0.5 rounded-full border border-white/12">
                      {project.category}
                    </span>
                    <span className="text-[13px] text-[#8a8a8a]">{project.role}</span>
                  </div>
                  <h3 className="text-[clamp(28px,3.6vw,52px)] font-medium text-white tracking-tight">
                    <RowTextRoll text={project.title} />
                  </h3>
                  <p className="text-[16px] text-[#a8a8a8] leading-[1.5] mt-2 max-w-[680px]">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[12px] text-[#d6d6d6] bg-white/[0.04] border border-white/10 rounded-full px-3 py-0.5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Link>

                <div className="flex items-center gap-3 shrink-0">
                  {project.liveUrl && (
                    <Magnetic>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[14px] font-medium bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer select-none"
                      >
                        <MagneticInner className="inline-flex items-center gap-1.5">
                          <span>Live Site</span>
                          <span aria-hidden="true">↗</span>
                        </MagneticInner>
                      </a>
                    </Magnetic>
                  )}

                  <Magnetic>
                    <Link
                      to={`/casestudies/${project.slug}`}
                      aria-label={`Read ${project.title} case study`}
                      className="w-[52px] h-[52px] rounded-full border border-white/15 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:border-white transition-all duration-450"
                    >
                      <MagneticInner>
                        <span className="text-xl text-white group-hover:text-black group-hover:-rotate-45 transition-all duration-450">
                          →
                        </span>
                      </MagneticInner>
                    </Link>
                  </Magnetic>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
