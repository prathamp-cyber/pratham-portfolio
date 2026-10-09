import React from 'react';
import { siteConfig } from '../data/siteConfig';

export const Footer: React.FC = () => {
  const { fullName } = siteConfig;
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full py-8 bg-[#000000] text-white border-t border-white/12">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10 flex items-center justify-between text-sm text-[#8a8a8a]">
        <div>
          © {currentYear} {fullName}
        </div>
        <button
          onClick={handleScrollToTop}
          className="hover:text-white transition-colors cursor-pointer group flex items-center gap-1 font-medium"
        >
          <span>Back to top</span>
          <span className="group-hover:-translate-y-0.5 transition-transform">↑</span>
        </button>
      </div>
    </footer>
  );
};
