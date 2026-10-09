import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { siteConfig, projectHref } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';

// Row Text-Roll Component for Case Study Title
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
  const { tabs, caseStudies, projects } = siteConfig;
  const [activeTab, setActiveTab] = useState<string>(tabs[0] || 'Websites');
  const isClickable = siteConfig.features.caseStudies;

  const galleryGradients = [
    'linear-gradient(135deg, #1f1917 0%, #0d0b0a 100%)',
    'linear-gradient(135deg, #141d2b 0%, #080c14 100%)',
    'linear-gradient(135deg, #1c1c24 0%, #0b0b10 100%)',
  ];

  return (
    <section id="case-studies" className="w-full py-16 sm:py-24 bg-[#000000] text-white border-t border-white/12 relative">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Tabs Row */}
        <div className="flex items-center justify-between flex-wrap gap-6 mb-12">
          <Reveal>
            <div className="flex items-center gap-3">
              {tabs.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`relative px-4 py-2 text-[18px] font-medium transition-colors duration-300 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-lg ${
                      isActive ? 'text-white' : 'text-[#6b6b6b] hover:text-white'
                    }`}
                  >
                    {tab}
                    {isActive && (
                      <motion.div
                        layoutId="activeTabUnderline"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-white rounded-full"
                        transition={{ type: 'spring', stiffness: 400, damping: 32, duration: 0.35 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Tab Gallery Area: 3 Gradient Tiles (3:2, radius 20px) */}
        <div className="mb-20">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {[1, 2, 3].map((num, i) => (
                <div
                  key={num}
                  className="aspect-[3/2] rounded-[20px] border border-white/12 p-6 flex flex-col justify-between"
                  style={{ background: galleryGradients[i % galleryGradients.length] }}
                >
                  <span className="text-xs font-mono text-[#8a8a8a]">
                    {activeTab} • 0{num}
                  </span>
                  <div className="text-sm font-medium text-white/90">
                    {activeTab} Project Preview 0{num}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Case Studies Header with Descender Line Mask Padding */}
        <div className="flex items-end justify-between gap-4 pb-8 border-b border-white/12 mb-2">
          <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden">
            <Reveal>
              <h2 className="heading-section">
                Case Studies
              </h2>
            </Reveal>
          </div>
          {isClickable && (
            <Reveal delay={0.1}>
              <Link
                to="/casestudies"
                className="group hidden sm:inline-flex items-center gap-2 text-[16px] font-medium text-white hover:text-neutral-300 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-md select-none"
              >
                <span>View all</span>
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </Link>
            </Reveal>
          )}
        </div>

        {/* Full-width Case Study Rows */}
        <div className="divide-y divide-white/12">
          {caseStudies.map((cs, idx) => {
            const projectSlug = projects[idx]?.slug || '';
            const href = projectHref(projectSlug);

            return (
              <Reveal key={idx} delay={idx * 0.08}>
                {href ? (
                  <Link
                    to={href}
                    className="group flex items-center justify-between py-[40px] px-0 cursor-pointer transition-all duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:pl-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-lg"
                  >
                    <h3 className="text-[clamp(32px,4.5vw,64px)] font-medium text-white tracking-tight">
                      <RowTextRoll text={cs.title} />
                    </h3>
                    <div className="w-[56px] h-[56px] rounded-full border border-white/15 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:border-white transition-all duration-450">
                      <span className="text-xl text-white group-hover:text-black group-hover:-rotate-45 transition-all duration-450">
                        →
                      </span>
                    </div>
                  </Link>
                ) : (
                  <div className="flex items-center justify-between py-[40px] px-0 cursor-default select-none">
                    <h3 className="text-[clamp(32px,4.5vw,64px)] font-medium text-white tracking-tight">
                      {cs.title}
                    </h3>
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>


      </div>
    </section>
  );
};
