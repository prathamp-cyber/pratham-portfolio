import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';

// Helper component for text-roll button label effect (falls back to plain color change on touch)
const TextRoll: React.FC<{ text: string; disableRoll?: boolean }> = ({
  text,
  disableRoll = false,
}) => {
  if (disableRoll) {
    return <span className="block select-none">{text}</span>;
  }

  return (
    <span className="relative inline-block overflow-hidden h-[1.25em] leading-[1.25] select-none">
      <span className="flex flex-col transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1/2">
        <span>{text}</span>
        <span>{text}</span>
      </span>
    </span>
  );
};

export const CareerSection: React.FC = () => {
  const { career } = siteConfig;
  const { reduce, finePointer, isMobile } = useMotionPrefs();
  const disablePointerEffects = reduce || !finePointer || isMobile;

  return (
    <section className="cv-section w-full py-[var(--section-y)] sm:pt-14 sm:pb-24 bg-[#000000] text-white relative">
      <div className="max-w-[1280px] mx-auto px-[var(--page-x)] sm:px-10">
        {/* Heading */}
        <div className="relative z-10 pb-[0.18em] -mb-[0.18em] overflow-hidden mb-8 sm:mb-12">
          <Reveal>
            <h2 className="heading-section">
              {career.title}
            </h2>
          </Reveal>
        </div>

        {/* Full-clarity Paragraph */}
        <Reveal delay={0.08}>
          <p className="max-w-[780px] text-[18px] leading-[1.55] sm:text-[22px] sm:leading-[1.5] text-[#e5e5e5] mb-10 sm:mb-12">
            {career.text}
          </p>
        </Reveal>

        {/* Action Button */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 pb-6 w-full sm:w-auto">
          {/* View About Pill Button */}
          <Magnetic className="w-full sm:w-auto">
            <Link
              to="/about"
              className="touch-press relative overflow-hidden group border border-transparent hover:border-[var(--red-500)] active:border-[var(--red-500)] inline-flex items-center justify-center w-full sm:w-auto h-[56px] sm:h-auto px-[28px] py-[16px] rounded-full text-[16px] font-medium bg-white text-black active:bg-[var(--red-500)] active:text-white transition-colors duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)]"
            >
              <span
                aria-hidden="true"
                className={`absolute inset-0 bg-[var(--red-500)] transform translate-y-full group-hover:translate-y-0 ${
                  disablePointerEffects
                    ? 'hidden'
                    : 'transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]'
                }`}
              />
              <MagneticInner
                className={`relative z-10 inline-flex items-center group-hover:text-white ${
                  disablePointerEffects ? 'transition-none' : 'transition-colors duration-350'
                }`}
              >
                <TextRoll text="View About" disableRoll={disablePointerEffects} />
              </MagneticInner>
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
};
