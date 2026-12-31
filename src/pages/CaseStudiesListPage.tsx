import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { SectionLabel } from '../components/ui/SectionLabel';
import { ProjectPreview } from '../components/ProjectPreview';
import { TiltMedia } from '../components/ui/TiltMedia';
import { useScrollVelocityTilt } from '../hooks/useScrollVelocityTilt';
import { PillTabs, PillTabPanel } from '../components/ui/PillTabs';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';
import { useContactModal } from '../context/ContactModalContext';
import { CTASection } from '../sections/CTASection';
import { Footer } from '../components/Footer';

export const CaseStudiesListPage: React.FC = () => {
  const { projects, tabs } = siteConfig;
  const { open: openContactModal } = useContactModal();
  const [activeCategory, setActiveCategory] = useState<string>(tabs[0] || 'All');
  const tilt = useScrollVelocityTilt({ max: 2.5 });

  useEffect(() => {
    document.title = 'Work & Case Studies | Pratham Parmar';
  }, []);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory || p.tag === activeCategory);

  const tabLayoutId = 'case-studies-filter-tabs';

  return (
    <main className="w-full bg-[#000000] text-white min-h-screen">
      {/* Hero Header Block */}
      <section className="w-full pt-[180px] pb-12 sm:pb-16 bg-[#000000] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          <Reveal>
            <SectionLabel className="mb-6">
              Selected work
            </SectionLabel>
          </Reveal>

          <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden mb-6">
            <Reveal delay={0.1}>
              <h1 className="heading-section">
                Projects & Case Studies
              </h1>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <p className="text-[#8a8a8a] text-[20px] leading-[1.5] max-w-[620px] font-normal">
              Real client websites, booking workflows, e-commerce stores, and live-scoring systems designed and built at Rann Studio.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter Tabs and Project Grid */}
      <section className="w-full pb-20 sm:pb-28 bg-[#000000] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          {/* Gliding Pill Tabs Row */}
          <div className="mb-12 border-b border-white/12 pb-6">
            <PillTabs
              items={tabs}
              value={activeCategory}
              onChange={setActiveCategory}
              layoutId={tabLayoutId}
              idPrefix={tabLayoutId}
              ariaLabel="Filter projects by category"
            />
          </div>

          {/* Project Grid */}
          <PillTabPanel activeKey={activeCategory} idPrefix={tabLayoutId}>
            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {filteredProjects.map((project, idx) => (
                  <Reveal key={project.slug} delay={idx * 0.08}>
                    <article className="group bg-[#0b0b0b] border border-white/12 rounded-[26px] p-5 sm:p-6 hover:border-[rgba(255,45,61,0.35)] transition-colors duration-300 flex flex-col justify-between h-full">
                      <div>
                        <Link
                          to={`/casestudies/${project.slug}`}
                          aria-label={`View ${project.title} case study`}
                          className="block"
                        >
                          <TiltMedia tilt={tilt}>
                            <ProjectPreview
                              src={project.thumb || project.image}
                              alt={project.title}
                              ratio="aspect-[16/10]"
                              radius="18px"
                              gradientIndex={idx}
                              hoverZoom={true}
                            />
                          </TiltMedia>
                        </Link>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[12px] font-medium text-[#8a8a8a] px-2.5 py-1 rounded-full border border-white/12">
                            {project.category || project.tag}
                          </span>
                          {project.role && (
                            <span className="text-[13px] text-[#8a8a8a]">
                              {project.role}
                            </span>
                          )}
                        </div>

                        <h2 className="text-[26px] font-semibold text-white tracking-tight mt-3">
                          <Link
                            to={`/casestudies/${project.slug}`}
                            className="hover:text-neutral-200 transition-colors"
                          >
                            {project.title}
                          </Link>
                        </h2>

                        <p className="text-[15px] text-[#a8a8a8] leading-[1.55] mt-2">
                          {project.summary}
                        </p>

                        {(project.stack ?? []).length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-4">
                            {(project.stack ?? []).map((tech) => (
                              <span
                                key={tech}
                                className="text-[12px] font-medium text-[#d6d6d6] bg-white/[0.04] border border-white/10 rounded-full px-3 py-1"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 mt-6 pt-5 border-t border-white/10">
                        {project.liveUrl ? (
                          <Magnetic>
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[14px] font-medium bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer select-none"
                            >
                              <MagneticInner className="inline-flex items-center gap-1.5">
                                <span>Live Site</span>
                                <span aria-hidden="true">↗</span>
                              </MagneticInner>
                            </a>
                          </Magnetic>
                        ) : (
                          <span className="inline-flex items-center px-4 py-2.5 rounded-full text-[14px] font-medium text-[#777] border border-white/10 bg-white/[0.02] select-none">
                            Client Hosted
                          </span>
                        )}

                        <Magnetic>
                          <Link
                            to={`/casestudies/${project.slug}`}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-[14px] font-medium text-white border border-white/20 hover:border-[var(--red-500)] hover:bg-white/[0.05] transition-colors cursor-pointer select-none"
                          >
                            <MagneticInner className="inline-flex items-center gap-1.5">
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
            ) : (
              <div className="bg-[#0b0b0b] border border-white/12 rounded-[24px] p-8 sm:p-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <h2 className="text-[22px] font-medium text-white mb-2">
                    Mobile app case studies in progress
                  </h2>
                  <p className="text-[16px] text-[#8a8a8a] max-w-[540px]">
                    I build cross-platform mobile apps using React Native and Expo. View all web and system builds or reach out to talk about an app.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveCategory('All')}
                    className="px-5 py-2.5 rounded-full text-[14px] font-medium bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer"
                  >
                    Show all projects
                  </button>
                  <button
                    type="button"
                    onClick={(e) => openContactModal(e.currentTarget)}
                    className="px-5 py-2.5 rounded-full text-[14px] font-medium text-white border border-white/20 hover:border-white transition-colors cursor-pointer"
                  >
                    Contact me
                  </button>
                </div>
              </div>
            )}
          </PillTabPanel>
        </div>
      </section>

      {/* Footer CTA & Footer */}
      <CTASection />
      <Footer />
    </main>
  );
};

export default CaseStudiesListPage;
