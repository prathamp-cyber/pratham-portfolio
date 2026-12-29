import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';
import { TiltMedia } from '../components/ui/TiltMedia';
import { useScrollVelocityTilt } from '../hooks/useScrollVelocityTilt';
import { PillTabs, PillTabPanel } from '../components/ui/PillTabs';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';
import { CTASection } from '../sections/CTASection';
import { Footer } from '../components/Footer';

// Text-Roll effect for card title
const CardTitleRoll: React.FC<{ text: string }> = ({ text }) => {
  return (
    <span className="relative block overflow-hidden h-[1.2em] leading-[1.2] select-none">
      <span className="flex flex-col transition-transform duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1/2">
        <span>{text}</span>
        <span>{text}</span>
      </span>
    </span>
  );
};

export const CaseStudiesListPage: React.FC = () => {
  const { projects } = siteConfig;
  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const tilt = useScrollVelocityTilt({ max: 2.5 });

  useEffect(() => {
    document.title = 'Case Studies | Pratham Parmar';
  }, []);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const tabLayoutId = 'case-studies-filter-tabs';

  return (
    <main className="w-full bg-[#000000] text-white min-h-screen">
      {/* Hero Header Block */}
      <section className="w-full pt-[200px] pb-12 sm:pb-16 bg-[#000000] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          <Reveal>
            <p className="text-[14px] font-medium text-[#8a8a8a] mb-6 select-none">
              Selected work
            </p>
          </Reveal>

          <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden mb-6">
            <Reveal delay={0.1}>
              <h1 className="heading-section">
                Case Studies
              </h1>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <p className="text-[#8a8a8a] text-[20px] leading-[1.5] max-w-[560px] font-normal">
              A selection of websites and systems I have designed and built at Rann Studio.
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
              items={categories}
              value={activeCategory}
              onChange={setActiveCategory}
              layoutId={tabLayoutId}
              idPrefix={tabLayoutId}
              ariaLabel="Filter projects by category"
            />
          </div>

          {/* Project Grid */}
          <PillTabPanel
            activeKey={activeCategory}
            idPrefix={tabLayoutId}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-x-[24px] md:gap-y-[48px]"
          >
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.08}>
                <Link
                  to={`/casestudies/${project.slug}`}
                  className="group block cursor-pointer"
                >
                  {/* Thumbnail Image with velocity tilt, aspect 3/2 and hover scale */}
                  <TiltMedia tilt={tilt}>
                    <SmartImage
                      src={project.thumb}
                      alt={project.title}
                      ratio="3/2"
                      radius="24px"
                      gradientIndex={idx}
                      hoverZoom={true}
                    />
                  </TiltMedia>

                  {/* Meta Row below Thumb */}
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      {/* Title with Text-Roll effect */}
                      <h2 className="text-[28px] font-medium text-white tracking-tight">
                        <CardTitleRoll text={project.title} />
                      </h2>

                      {/* Category Label */}
                      <p className="text-[14px] font-medium text-[#8a8a8a] mt-2 select-none">
                        {project.category}
                      </p>

                      {/* Summary line (max 2 lines) */}
                      <p className="text-[16px] text-[#a8a8a8] leading-[1.5] mt-1 line-clamp-2 max-w-[500px]">
                        {project.summary}
                      </p>
                    </div>

                    {/* Circular Arrow Button (48px) */}
                    <Magnetic>
                      <div className="w-[48px] h-[48px] rounded-full border border-white/15 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:border-white transition-all duration-450 mt-1">
                        <MagneticInner>
                          <span className="text-lg text-white group-hover:text-black group-hover:-rotate-45 transition-all duration-450">
                            →
                          </span>
                        </MagneticInner>
                      </div>
                    </Magnetic>
                  </div>
                </Link>
              </Reveal>
            ))}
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
