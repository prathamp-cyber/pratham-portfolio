import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { useHeaderVisibility } from '../hooks/useHeaderVisibility';
import { FlipLogo } from './FlipLogo';
import { MenuToggleButton } from './MenuToggleButton';
import { MenuPanelOverlay } from './MenuPanelOverlay';

interface HeaderProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({ isMenuOpen, setIsMenuOpen }) => {
  const { fullName } = siteConfig;
  const { hidden, scrolled } = useHeaderVisibility(isMenuOpen);

  const handleBrandClick = () => {
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          willChange: 'transform',
        }}
        className={`w-full flex items-center justify-between px-4 sm:px-10 lg:px-12 pt-5 pb-5 md:pt-6 md:pb-6 pointer-events-auto transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? 'bg-black/55 backdrop-blur-[14px] border-b border-white/[0.06] shadow-lg'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        {/* Brand Identity */}
        <Link
          to="/"
          onClick={handleBrandClick}
          aria-label="Pratham Parmar, go to home"
          className="flex items-center gap-[14px] group cursor-pointer shrink-0"
        >
          {/* Logo Tile with Flip effect */}
          <FlipLogo />

          {/* 1-Line Name */}
          <span className="text-[16px] sm:text-[20px] font-medium text-white leading-[1.2] tracking-[-0.01em] whitespace-nowrap select-none shrink-0">
            {fullName}
          </span>
        </Link>

        {/* 2x2 Dot Grid / Morphed Diamond Cross Menu Toggle Button */}
        <MenuToggleButton
          isMenuOpen={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        />
      </motion.header>

      {/* Panel Menu Overlay */}
      <MenuPanelOverlay isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
    </>
  );
};
