import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { FlipLogo } from './FlipLogo';
import { MenuToggleButton } from './MenuToggleButton';

interface MenuPanelOverlayProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
}

export const MenuPanelOverlay: React.FC<MenuPanelOverlayProps> = ({
  isMenuOpen,
  setIsMenuOpen,
}) => {
  const { fullName, menuCards, menuDisabled } = siteConfig;
  const location = useLocation();

  const [cardErrors, setCardErrors] = useState<Record<number, boolean>>({});

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen, setIsMenuOpen]);

  // Lock body scroll when open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const handleBrandClick = () => {
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cardGradients = [
    'linear-gradient(135deg, #e9e9e9 0%, #bdbdbd 100%)',
    'linear-gradient(135deg, #ff7a3d 0%, #7a1f00 70%, #1c1c1c 100%)',
  ];

  return (
    <AnimatePresence>
      {isMenuOpen && (
        <motion.div
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsMenuOpen(false);
          }}
          className="fixed inset-0 z-[60] bg-[#000000] overflow-y-auto pointer-events-auto"
        >
          {/* Top-left warm glow matching hero */}
          <div
            className="absolute top-0 left-0 w-full h-[800px] pointer-events-none z-0"
            style={{
              background:
                'radial-gradient(circle 800px at 20% 0%, rgba(120, 85, 30, 0.28) 0%, rgba(60, 40, 15, 0.08) 50%, transparent 80%)',
            }}
          />

          <div className="relative z-10 flex flex-col min-h-full">
            {/* Header Row Aligned to Panel Container */}
            <div className="w-full max-w-[1420px] mx-auto px-4 sm:px-6 pt-7 lg:pt-[64px] pb-[36px] flex items-center justify-between shrink-0">
              {/* Brand Identity */}
              <Link
                to="/"
                onClick={handleBrandClick}
                aria-label="Pratham Parmar, go to home"
                className="flex items-center gap-[14px] group cursor-pointer shrink-0"
              >
                <FlipLogo />
                <span className="text-[16px] sm:text-[20px] font-medium text-white leading-[1.2] tracking-[-0.01em] whitespace-nowrap select-none shrink-0">
                  {fullName}
                </span>
              </Link>

              {/* Close Button */}
              <MenuToggleButton
                isMenuOpen={true}
                onClick={() => setIsMenuOpen(false)}
              />
            </div>

            {/* The Panel Container */}
            <div className="w-full max-w-[1420px] mx-auto px-4 sm:px-6 mb-[48px] flex-1 flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, y: -24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[#141414] rounded-[28px] lg:rounded-[40px] p-[12px] lg:p-[14px] grid grid-cols-1 lg:grid-cols-2 gap-[14px] w-full"
              >
                {/* RIGHT COLUMN (Nav List): First on Mobile, Right on Desktop */}
                <div className="lg:order-2 lg:pl-[45px] lg:pr-[40px] flex flex-col justify-between py-4 lg:py-[10px] min-h-[380px] lg:min-h-full">
                  <div className="flex flex-col justify-between h-full">
                    {/* Rendered Menu List based on Feature Flags */}
                    {(() => {
                      const items: React.ReactNode[] = [];
                      let itemIndex = 0;

                      // 1. Home
                      items.push(
                        <motion.div
                          key="/"
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: 0.1 + (itemIndex++) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <Link
                            to="/"
                            onClick={() => setIsMenuOpen(false)}
                            className="group flex items-center justify-between py-3 lg:py-5 h-[64px] sm:h-[72px] lg:h-[115px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-lg select-none"
                          >
                            <span className={`text-[24px] sm:text-[26px] lg:text-[clamp(26px,2.2vw,36px)] font-normal tracking-[-0.02em] normal-case transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[14px] ${location.pathname === '/' ? 'text-white font-medium' : 'text-[#d6d6d6] group-hover:text-white'}`}>
                              Home
                            </span>
                            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white shrink-0 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[14px]">
                              <path d="M7 17L17 7M17 7H7M17 7V17" />
                            </svg>
                          </Link>
                        </motion.div>
                      );

                      // 2. About
                      items.push(
                        <motion.div
                          key="/about"
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: 0.1 + (itemIndex++) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <Link
                            to="/about"
                            onClick={() => setIsMenuOpen(false)}
                            className="group flex items-center justify-between py-3 lg:py-5 h-[64px] sm:h-[72px] lg:h-[115px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-lg select-none"
                          >
                            <span className={`text-[24px] sm:text-[26px] lg:text-[clamp(26px,2.2vw,36px)] font-normal tracking-[-0.02em] normal-case transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[14px] ${location.pathname === '/about' ? 'text-white font-medium' : 'text-[#d6d6d6] group-hover:text-white'}`}>
                              About
                            </span>
                            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white shrink-0 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[14px]">
                              <path d="M7 17L17 7M17 7H7M17 7V17" />
                            </svg>
                          </Link>
                        </motion.div>
                      );

                      // 3. Case Studies (Active Link if features.caseStudies, else Disabled Coming Soon Row)
                      if (siteConfig.features.caseStudies) {
                        items.push(
                          <motion.div
                            key="/casestudies"
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 + (itemIndex++) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <Link
                              to="/casestudies"
                              onClick={() => setIsMenuOpen(false)}
                              className="group flex items-center justify-between py-3 lg:py-5 h-[64px] sm:h-[72px] lg:h-[115px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-lg select-none"
                            >
                              <span className={`text-[24px] sm:text-[26px] lg:text-[clamp(26px,2.2vw,36px)] font-normal tracking-[-0.02em] normal-case transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[14px] ${location.pathname === '/casestudies' ? 'text-white font-medium' : 'text-[#d6d6d6] group-hover:text-white'}`}>
                                Case Studies
                              </span>
                              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white shrink-0 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[14px]">
                                <path d="M7 17L17 7M17 7H7M17 7V17" />
                              </svg>
                            </Link>
                          </motion.div>
                        );
                      } else {
                        items.push(
                          <motion.div
                            key="cs-disabled"
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 + (itemIndex++) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                            className="flex items-center justify-between py-3 lg:py-5 h-[64px] sm:h-[72px] lg:h-[115px] cursor-default select-none"
                          >
                            <div className="flex items-center">
                              <span className="text-[24px] sm:text-[26px] lg:text-[clamp(26px,2.2vw,36px)] font-normal tracking-[-0.02em] normal-case text-[#555]">
                                Case Studies
                              </span>
                              <span className="text-[14px] sm:text-[15px] font-normal text-[#666] ml-[14px] shrink-0">
                                Coming Soon
                              </span>
                            </div>
                            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                              <path d="M7 17L17 7M17 7H7M17 7V17" />
                            </svg>
                          </motion.div>
                        );
                      }

                      // 4. Stories (if features.stories is true)
                      if (siteConfig.features.stories) {
                        items.push(
                          <motion.div
                            key="/stories"
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 + (itemIndex++) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <Link
                              to="/stories"
                              onClick={() => setIsMenuOpen(false)}
                              className="group flex items-center justify-between py-3 lg:py-5 h-[64px] sm:h-[72px] lg:h-[115px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-lg select-none"
                            >
                              <span className={`text-[24px] sm:text-[26px] lg:text-[clamp(26px,2.2vw,36px)] font-normal tracking-[-0.02em] normal-case transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[14px] ${location.pathname === '/stories' ? 'text-white font-medium' : 'text-[#d6d6d6] group-hover:text-white'}`}>
                                Stories
                              </span>
                              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white shrink-0 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[14px]">
                                <path d="M7 17L17 7M17 7H7M17 7V17" />
                              </svg>
                            </Link>
                          </motion.div>
                        );
                      }

                      // 5. Articles (Only rendered if features.articles is true; removed when false)
                      if (siteConfig.features.articles) {
                        items.push(
                          <motion.div
                            key="/articles"
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 + (itemIndex++) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <Link
                              to="/articles"
                              onClick={() => setIsMenuOpen(false)}
                              className="group flex items-center justify-between py-3 lg:py-5 h-[64px] sm:h-[72px] lg:h-[115px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded-lg select-none"
                            >
                              <span className={`text-[24px] sm:text-[26px] lg:text-[clamp(26px,2.2vw,36px)] font-normal tracking-[-0.02em] normal-case transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[14px] ${location.pathname === '/articles' ? 'text-white font-medium' : 'text-[#d6d6d6] group-hover:text-white'}`}>
                                Articles
                              </span>
                              <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white shrink-0 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[14px]">
                                <path d="M7 17L17 7M17 7H7M17 7V17" />
                              </svg>
                            </Link>
                          </motion.div>
                        );
                      }

                      // 6. Disabled Row: After Office Hours
                      items.push(
                        <motion.div
                          key="after-office-hours"
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: 0.1 + (itemIndex++) * 0.06, ease: [0.22, 1, 0.36, 1] }}
                          className="flex items-center justify-between py-3 lg:py-5 h-[64px] sm:h-[72px] lg:h-[115px] cursor-default select-none"
                        >
                          <div className="flex items-center">
                            <span className="text-[24px] sm:text-[26px] lg:text-[clamp(26px,2.2vw,36px)] font-normal tracking-[-0.02em] normal-case text-[#555]">
                              {menuDisabled.label}
                            </span>
                            <span className="text-[14px] sm:text-[15px] font-normal text-[#666] ml-[14px] shrink-0">
                              {menuDisabled.tag}
                            </span>
                          </div>
                          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#555" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                            <path d="M7 17L17 7M17 7H7M17 7V17" />
                          </svg>
                        </motion.div>
                      );

                      return items;
                    })()}

                  </div>
                </div>

                {/* LEFT COLUMN (2 Stacked Cards): Second on Mobile, Left on Desktop */}
                <div className="lg:order-1 flex flex-col gap-[14px]">
                  {menuCards.map((card, i) => {
                    const hasError = cardErrors[i] || !card.image;

                    return (
                      <a
                        key={i}
                        href={card.url || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setIsMenuOpen(false)}
                        className="group relative w-full aspect-[1376/780] rounded-[24px] lg:rounded-[32px] overflow-hidden bg-[#1c1c1c] block cursor-pointer"
                      >
                        {!hasError ? (
                          <img
                            src={card.image}
                            alt={card.alt}
                            className="w-full h-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
                            onError={() => setCardErrors((prev) => ({ ...prev, [i]: true }))}
                          />
                        ) : (
                          <div
                            className="w-full h-full flex items-center justify-center p-6 text-center transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
                            style={{ background: cardGradients[i % cardGradients.length] }}
                          >
                            <span className="text-sm font-medium text-[#666] uppercase tracking-wider">
                              Add image
                            </span>
                          </div>
                        )}
                      </a>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
