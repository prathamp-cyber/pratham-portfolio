import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { useContactModal } from '../context/ContactModalContext';
import { CTASection } from '../sections/CTASection';
import { Footer } from '../components/Footer';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';

export const ComingSoonPage: React.FC = () => {
  const { open } = useContactModal();

  useEffect(() => {
    document.title = 'Coming Soon | Pratham Parmar';
  }, []);

  return (
    <main className="w-full bg-[#000000] text-white min-h-screen">
      <section className="w-full pt-[200px] pb-20 sm:pb-28 bg-[#000000] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          <Reveal>
            <p className="text-[14px] font-medium text-[#8a8a8a] mb-6 select-none">
              Case Studies
            </p>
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
              {/* Back to Home Pill Button */}
              <Magnetic>
                <Link
                  to="/"
                  className="group inline-flex items-center px-[28px] py-[16px] rounded-full text-[16px] font-medium bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer select-none"
                >
                  <MagneticInner>
                    <span>Back to home</span>
                  </MagneticInner>
                </Link>
              </Magnetic>

              {/* Let's Talk Outlined Pill Button */}
              <Magnetic>
                <button
                  onClick={(e) => open(e.currentTarget)}
                  className="group inline-flex items-center px-[28px] py-[16px] rounded-full text-[16px] font-medium bg-transparent text-white border border-white/20 hover:border-white transition-colors cursor-pointer select-none"
                >
                  <MagneticInner>
                    <span>Let's talk</span>
                  </MagneticInner>
                </button>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
};

export default ComingSoonPage;
