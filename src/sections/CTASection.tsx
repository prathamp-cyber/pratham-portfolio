import React, { useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { SocialLinks } from '../components/SocialLinks';
import { useContactModal } from '../context/ContactModalContext';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';
import { LiquidHeart } from '../components/ui/LiquidHeart';

export const CTASection: React.FC = () => {
  const { cta, email } = siteConfig;
  const { open } = useContactModal();
  const [copied, setCopied] = useState(false);

  const headingLines = cta.heading.includes('\n')
    ? cta.heading.split('\n')
    : cta.heading.split('? ').map((s, i, arr) => (i < arr.length - 1 ? `${s}?` : s));

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = email;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section
      id="contact-cta"
      className="cv-section w-full pt-[96px] pb-[64px] sm:pb-[96px] bg-[#000000] text-white border-t border-white/12"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Top Row: Eyebrow + Social Links */}
        <Reveal className="mb-10 flex flex-wrap items-center justify-between gap-6">
          <SocialLinks />
          <a
            href={`mailto:${email}`}
            className="text-[15px] text-[#8a8a8a] hover:text-white transition-colors"
          >
            {email}
          </a>
        </Reveal>

        {/* Large Heading with Descender Line Mask Padding */}
        <div className="max-w-[900px] mb-8">
          {headingLines.map((line, idx) => (
            <div key={idx} className="pb-[0.18em] -mb-[0.18em] overflow-hidden">
              <Reveal delay={0.1 + idx * 0.1}>
                <h2 className="heading-section max-w-[900px] [text-wrap:balance]">
                  {line}
                </h2>
              </Reveal>
            </div>
          ))}
        </div>

        {/* Muted Paragraph */}
        <Reveal delay={0.3}>
          <p className="text-[#8a8a8a] text-[20px] leading-[1.5] max-w-[580px] font-normal mb-10">
            {cta.text}
          </p>
        </Reveal>

        {/* Action Buttons Row + LiquidHeart */}
        <Reveal delay={0.4}>
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-4">
              {/* Primary Pill Button */}
              <Magnetic>
                <button
                  type="button"
                  onClick={(e) => open(e.currentTarget)}
                  className="relative overflow-hidden group border border-transparent hover:border-white rounded-full px-[32px] py-[18px] text-[18px] font-medium text-black bg-white transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center gap-3 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                >
                  <span className="absolute inset-0 bg-black transform translate-y-full group-hover:translate-y-0 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                  <MagneticInner className="relative z-10 flex items-center gap-3 group-hover:text-white transition-colors duration-350">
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
                      className="transform group-hover:-rotate-45 transition-transform duration-350"
                    >
                      <path d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </MagneticInner>
                </button>
              </Magnetic>

              {/* Ghost Copy Email Button */}
              <Magnetic>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="inline-flex items-center px-[28px] py-[18px] rounded-full text-[18px] font-medium bg-transparent text-white border border-white/20 hover:border-white transition-colors duration-300 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                >
                  <MagneticInner>{copied ? 'Copied ✓' : 'Copy email'}</MagneticInner>
                </button>
              </Magnetic>
            </div>

            <LiquidHeart storageKey="like-site" label="Like this site" />
          </div>
        </Reveal>
      </div>
    </section>
  );
};
