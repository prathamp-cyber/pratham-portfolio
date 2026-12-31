import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { SectionLabel } from '../components/ui/SectionLabel';
import { useContactModal } from '../context/ContactModalContext';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { CTASection } from '../sections/CTASection';
import { Footer } from '../components/Footer';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';
import { MailLink } from '../components/ui/MailLink';

export const ComingSoonPage: React.FC = () => {
  const { open } = useContactModal();
  const { reduce } = useMotionPrefs();

  useEffect(() => {
    document.title = 'Coming Soon | Pratham Parmar';
  }, []);

  return (
    <main className="w-full bg-[#000000] text-white min-h-screen">
      <section className="relative overflow-hidden w-full pt-[200px] pb-20 sm:pb-28 bg-[#000000] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{ background: 'var(--glow-red)' }}
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-10">
          <Reveal>
            <SectionLabel className="mb-6">
              Case Studies
            </SectionLabel>
          </Reveal>

          <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden mb-6">
            <Reveal delay={0.1}>
              <h1 className="heading-section">
                Coming soon
              </h1>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <p className="text-[#8a8a8a] text-[20px] leading-[1.5] max-w-[560px] font-normal mb-10">
              I'm putting the finishing touches on this page. Please check back soon.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="flex flex-wrap items-center gap-4">
              {/* Red Primary Back to Home Pill Button */}
              <Magnetic>
                <div className="relative inline-flex">
                  {!reduce && (
                    <span aria-hidden="true" className="red-cta-pulse-ring" />
                  )}
                  <Link
                    to="/"
                    className="red-cta-btn group relative overflow-hidden inline-flex items-center justify-center h-[56px] px-[28px] rounded-full text-[16px] font-semibold text-white cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    {!reduce && (
                      <span aria-hidden="true" className="red-cta-shine" />
                    )}
                    <MagneticInner className="relative z-10 inline-flex items-center">
                      <span>Back to home</span>
                    </MagneticInner>
                  </Link>
                </div>
              </Magnetic>

              {/* Let's Talk Outlined Pill Button */}
              <Magnetic>
                <button
                  onClick={(e) => open(e.currentTarget)}
                  className="group inline-flex items-center h-[56px] px-[28px] rounded-full text-[16px] font-medium bg-transparent text-white border border-white/20 hover:border-[var(--red-500)] transition-colors cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)]"
                >
                  <MagneticInner>
                    <span>Let's talk</span>
                  </MagneticInner>
                </button>
              </Magnetic>
            </div>

            <MailLink
              variant="stacked"
              leadIn="Prefer email?"
              className="mt-7"
            />
          </Reveal>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
};

export default ComingSoonPage;
