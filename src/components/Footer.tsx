import React from 'react';
import { siteConfig } from '../data/siteConfig';
import { useLenis } from '../context/LenisContext';
import { useMotionPrefs } from '../context/MotionPrefsContext';

export const Footer: React.FC = () => {
  const { fullName } = siteConfig;
  const currentYear = new Date().getFullYear();
  const lenis = useLenis();
  const { reduce } = useMotionPrefs();

  const handleScrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };

  return (
    <footer className="cv-section w-full pt-8 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] sm:py-8 bg-[#000000] text-white border-t border-white/12">
      <div className="max-w-[1280px] mx-auto px-[var(--page-x)] sm:px-10 flex items-center justify-between text-sm text-[#8a8a8a]">
        <div>
          © {currentYear} {fullName}
        </div>
        <button
          onClick={handleScrollToTop}
          className="touch-press min-h-[44px] sm:min-h-0 hover:text-white transition-colors cursor-pointer group flex items-center gap-1 font-medium"
        >
          <span>Back to top</span>
          <span className="group-hover:-translate-y-0.5 transition-transform">↑</span>
        </button>
      </div>
    </footer>
  );
};
