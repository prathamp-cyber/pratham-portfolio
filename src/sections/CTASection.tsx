import React, { useEffect, useRef } from 'react';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { SocialLinks } from '../components/SocialLinks';
import { useContactModal } from '../context/ContactModalContext';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';
import { LiquidHeart } from '../components/ui/LiquidHeart';
import { ShareButton } from '../components/ui/ShareButton';
import { MailLink } from '../components/ui/MailLink';

export const CTASection: React.FC = () => {
  const { cta, email } = siteConfig;
  const { open } = useContactModal();
  const { reduce } = useMotionPrefs();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    el.dataset.inview = 'true';
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        el.dataset.inview = entry.isIntersecting ? 'true' : 'false';
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const headingLines = cta.heading.includes('\n')
    ? cta.heading.split('\n')
    : cta.heading.split('? ').map((s, i, arr) => (i < arr.length - 1 ? `${s}?` : s));

  return (
    <section
      id="contact-cta"
      ref={sectionRef}
      data-inview="true"
      className="cv-section w-full pt-[96px] pb-[calc(40px+env(safe-area-inset-bottom,0px))] sm:pb-[64px] lg:pb-[96px] bg-[#000000] text-white border-t border-white/12"
    >
      <div className="max-w-[1280px] mx-auto px-[var(--page-x)] sm:px-10">
        {/* Top Row: Eyebrow + Social Links (tablet/desktop; mobile socials sit below action buttons) */}
        <Reveal className="mb-8 sm:mb-10 flex flex-wrap items-center justify-between gap-6">
          <div className="hidden sm:block">
            <SocialLinks hoverAccent="red" />
          </div>
          <a
            href={`mailto:${email}`}
            className="min-h-[44px] sm:min-h-0 inline-flex items-center text-[15px] text-[#8a8a8a] hover:text-white transition-colors"
          >
            {email}
          </a>
        </Reveal>

        {/* Large Heading with Descender Line Mask Padding */}
        <div className="max-w-[900px] mb-6 sm:mb-8">
          {headingLines.map((line, idx) => {
            const isLastLine = idx === headingLines.length - 1;
            const hasTrailingPeriod = isLastLine && line.endsWith('.');
            return (
              <div key={idx} className="pb-[0.18em] -mb-[0.18em] overflow-hidden">
                <Reveal delay={0.1 + idx * 0.1}>
                  <h2 className="heading-section max-w-[900px] [text-wrap:balance]">
                    {hasTrailingPeriod ? (
                      <>
                        {line.slice(0, -1)}
                        <span className="text-[var(--red-500)]">.</span>
                      </>
                    ) : (
                      line
                    )}
                  </h2>
                </Reveal>
              </div>
            );
          })}
        </div>

        {/* Muted Paragraph */}
        <Reveal delay={0.3}>
          <p className="text-[#8a8a8a] text-[17px] sm:text-[20px] leading-[1.5] max-w-[580px] font-normal mb-8 sm:mb-10">
            {cta.text}
          </p>
        </Reveal>

        {/* Action Buttons Row + LiquidHeart */}
        <Reveal delay={0.4}>
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-start sm:justify-between gap-5 sm:gap-6">
            <div className="flex flex-col items-start gap-3 sm:gap-4 w-full sm:w-auto">
              {/* Red Primary Pill Button */}
              <Magnetic className="w-full sm:w-auto">
                <div className="relative inline-flex w-full sm:w-auto">
                  {!reduce && (
                    <span aria-hidden="true" className="red-cta-pulse-ring" />
                  )}
                  <button
                    type="button"
                    onClick={(e) => open(e.currentTarget)}
                    className="red-cta-btn group relative overflow-hidden w-full sm:w-auto h-[56px] sm:h-[60px] px-[34px] rounded-full text-white text-[17px] sm:text-[18px] font-semibold inline-flex items-center justify-center gap-3 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    {!reduce && (
                      <span aria-hidden="true" className="red-cta-shine" />
                    )}
                    <MagneticInner className="relative z-10 flex items-center gap-3">
                      <span>{cta.button}</span>
                      <svg
                        viewBox="0 0 24 24"
                        width="20"
                        height="20"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="transform group-hover:-rotate-45 transition-transform duration-300"
                      >
                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                      </svg>
                    </MagneticInner>
                  </button>
                </div>
              </Magnetic>

              {/* Mobile Second Row: Full-width Share Ghost Button (52px height) */}
              <div className="w-full sm:hidden">
                <ShareButton className="touch-press w-full h-[52px] px-4 text-[15px]" />
              </div>

              {/* Visible Email Link + Copy Action directly under the button group */}
              <MailLink
                variant="stacked"
                leadIn="Prefer email? Write to me at"
                className="pt-1"
              />
            </div>

            {/* Mobile bottom row: Social icons left-aligned + LiquidHeart */}
            <div className="flex items-center justify-between gap-4 sm:block pt-1 sm:pt-2">
              <div className="sm:hidden">
                <SocialLinks hoverAccent="red" />
              </div>
              <LiquidHeart storageKey="like-site" label="Like this site" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
