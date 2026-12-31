import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { SectionLabel } from '../components/ui/SectionLabel';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { CTASection } from '../sections/CTASection';
import { Footer } from '../components/Footer';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';
import { MailLink } from '../components/ui/MailLink';

export const NotFoundPage: React.FC = () => {
  const { reduce } = useMotionPrefs();

  useEffect(() => {
    document.title = 'Page Not Found | Pratham Parmar';
  }, []);

  return (
    <main className="w-full bg-[#000000] text-white min-h-screen">
      <section className="relative overflow-hidden w-full pt-[220px] pb-24 sm:pb-32 bg-[#000000] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{ background: 'var(--glow-red)' }}
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-10 text-center flex flex-col items-center">
          <Reveal>
            <SectionLabel className="justify-center mb-4">
              404
            </SectionLabel>
          </Reveal>

          <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden mb-6">
            <Reveal delay={0.1}>
              <h1 className="heading-section">
                Page not found
              </h1>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <p className="text-[#d4d4d4] text-[18px] sm:text-[20px] max-w-[480px] mb-10 font-normal">
              The page you are looking for does not exist or has been moved.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="flex flex-col items-center">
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

              <MailLink
                variant="stacked"
                leadIn="Prefer email?"
                className="mt-7 !items-center text-center"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
};

export default NotFoundPage;
