import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../sections/CTASection';
import { Footer } from '../components/Footer';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';

export const NotFoundPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Page Not Found | Pratham Parmar';
  }, []);

  return (
    <main className="w-full bg-[#000000] text-white min-h-screen">
      <section className="w-full pt-[220px] pb-24 sm:pb-32 bg-[#000000] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10 text-center flex flex-col items-center">
          <Reveal>
            <p className="text-[14px] font-medium text-[#8a8a8a] mb-4 select-none">
              404
            </p>
          </Reveal>

          <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden mb-6">
            <Reveal delay={0.1}>
              <h1 className="heading-section">
                Page not found
              </h1>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <p className="text-[#8a8a8a] text-[18px] sm:text-[20px] max-w-[480px] mb-10 font-normal">
              The page you are looking for does not exist or has been moved.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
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
          </Reveal>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
};

export default NotFoundPage;
