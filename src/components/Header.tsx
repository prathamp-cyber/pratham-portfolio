import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { useHeaderVisibility } from '../hooks/useHeaderVisibility';
import { useLenis } from '../context/LenisContext';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { ease } from '../lib/motion';
import { FlipLogo } from './FlipLogo';
import { MenuButton } from './ui/MenuButton';
import { MenuPanelOverlay } from './MenuPanelOverlay';

const MENU_PANEL_ID = 'site-menu-overlay';

interface HeaderProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({ isMenuOpen, setIsMenuOpen }) => {
  const { fullName } = siteConfig;
  const { hidden, scrolled } = useHeaderVisibility(isMenuOpen);
  const lenis = useLenis();
  const { reduce } = useMotionPrefs();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [searchRequestToken, setSearchRequestToken] = useState(0);

  // Global Ctrl/Cmd+K shortcut opens menu overlay and focuses SearchExpand
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsMenuOpen(true);
        setSearchRequestToken((prev) => prev + 1);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [setIsMenuOpen]);

  // Clear pending search focus token whenever menu closes so manual opens stay collapsed
  useEffect(() => {
    if (!isMenuOpen) {
      setSearchRequestToken(0);
    }
  }, [isMenuOpen]);

  const handleBrandClick = () => {
    setIsMenuOpen(false);
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: reduce ? 0.2 : 0.4, ease: ease.out }}
        onAnimationStart={() => setIsAnimating(true)}
        onAnimationComplete={() => setIsAnimating(false)}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          willChange: isAnimating ? 'transform' : 'auto',
        }}
        className={`w-full flex items-center justify-between h-[calc(64px+env(safe-area-inset-top,0px))] pt-[env(safe-area-inset-top,0px)] px-[var(--page-x)] sm:h-auto sm:px-10 lg:px-12 sm:pt-5 sm:pb-5 md:pt-6 md:pb-6 pointer-events-auto transition-colors duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? 'bg-black/60 backdrop-blur-[10px] lg:bg-black/55 lg:backdrop-blur-[14px] border-b border-[rgba(255,45,61,0.18)] shadow-lg'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        {/* Brand Identity */}
        <Link
          to="/"
          onClick={handleBrandClick}
          aria-label="Pratham Parmar, go to home"
          className="flex items-center gap-[10px] sm:gap-[14px] group cursor-pointer shrink-0"
        >
          <FlipLogo />

          <span className="text-[17px] sm:text-[20px] font-medium text-white leading-[1.2] tracking-[-0.01em] whitespace-nowrap select-none shrink-0">
            {fullName}
          </span>
        </Link>

        {/* Menu Toggle Button */}
        <MenuButton
          ref={menuButtonRef}
          open={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          ariaControls={MENU_PANEL_ID}
        />
      </motion.header>

      {/* Panel Menu Overlay */}
      <MenuPanelOverlay
        id={MENU_PANEL_ID}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        triggerRef={menuButtonRef}
        searchFocusToken={searchRequestToken}
      />
    </>
  );
};
