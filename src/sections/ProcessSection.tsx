import React from 'react';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { Marquee } from '../components/Marquee';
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

const getToolIcon = (toolName: string) => {
  const nameLower = toolName.toLowerCase();
  if (nameLower.includes('react')) return <SiReact className="w-7 h-7 text-white" />;
  if (nameLower.includes('node')) return <SiNodedotjs className="w-7 h-7 text-white" />;
  if (nameLower.includes('mongo')) return <SiMongodb className="w-7 h-7 text-white" />;
  if (nameLower.includes('express')) return <SiExpress className="w-7 h-7 text-white" />;
  if (nameLower.includes('tailwind')) return <SiTailwindcss className="w-7 h-7 text-white" />;
  if (nameLower.includes('figma')) return <SiFigma className="w-7 h-7 text-white" />;
  if (nameLower.includes('github')) return <SiGithub className="w-7 h-7 text-white" />;
  if (nameLower.includes('vs code') || nameLower.includes('vscode')) return <VscVscode className="w-7 h-7 text-white" />;
  if (nameLower.includes('vite')) return <SiVite className="w-7 h-7 text-white" />;
  if (nameLower.includes('expo')) return <SiExpo className="w-7 h-7 text-white" />;

  const initials = toolName
    .split(' ')
    .map((w) => w[0])
    .join('')
    .substring(0, 2);
  return <span className="font-semibold text-white text-sm tracking-tight">{initials}</span>;
};

export const ProcessSection: React.FC = () => {
  const { process } = siteConfig;

  const titleParts = process.title.includes('…')
    ? process.title.split('…')
    : [process.title, ''];

  const line1 = titleParts[0] ? `${titleParts[0]}…` : process.title;
  const line2 = titleParts[1] ? titleParts[1].trim() : '';

  return (
    <section
      id="process"
      className="cv-section w-full py-16 sm:py-24 bg-[#000000] text-white border-t border-white/12"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10 mb-16">
        <Reveal>
          <p className="text-[14px] font-medium text-[#8a8a8a] mb-4 select-none">
            Workflow
          </p>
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
            <Reveal key={idx} delay={0.08 * idx}>
              <div className="bg-[#0b0b0b] border border-white/12 rounded-[24px] p-7 min-h-[250px] flex flex-col justify-between hover:border-white/30 hover:-translate-y-1 transition-all duration-300 h-full">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-mono text-[#8a8a8a] px-2.5 py-1 rounded-full border border-white/10">
                    Step 0{idx + 1}
                  </span>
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
            </Reveal>
          ))}
        </div>
      </div>

      {/* Toolkit Marquee */}
      <div className="mt-14">
        <Marquee speed={35} direction="left" gap="20px" mask={true} pauseOnHover={true}>
          {process.tools.map((tool, idx) => (
            <div
              key={idx}
              title={tool}
              className="px-5 h-[60px] rounded-[16px] bg-[#0b0b0b] border border-white/12 flex items-center gap-3 shrink-0 hover:border-white/30 transition-colors duration-300 cursor-pointer"
            >
              {getToolIcon(tool)}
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
