import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { useLenis } from '../context/LenisContext';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { ease } from '../lib/motion';
import { FlipLogo } from './FlipLogo';
import { MenuToggleButton } from './MenuToggleButton';
import { SmartImage } from './SmartImage';
import { TiltMedia } from './ui/TiltMedia';
import { SearchExpand } from './SearchExpand';
import { Toggle } from './ui/Toggle';

interface MenuPanelOverlayProps {
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
  searchFocusToken?: number;
}

function getButtonCenter(triggerRef?: React.RefObject<HTMLButtonElement | null>): { x: number; y: number } {
  const rect = triggerRef?.current?.getBoundingClientRect();
  if (rect && (rect.width > 0 || rect.height > 0)) {
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }
  if (typeof window !== 'undefined') {
    return { x: window.innerWidth - 48, y: 48 };
  }
  return { x: 0, y: 0 };
}

export const MenuPanelOverlay: React.FC<MenuPanelOverlayProps> = ({
  isMenuOpen,
  setIsMenuOpen,
  triggerRef,
  searchFocusToken = 0,
}) => {
  const { fullName, menuCards, menuDisabled } = siteConfig;
  const location = useLocation();
  const lenis = useLenis();
  const { reduce, setReduce } = useMotionPrefs();

  const overlayRef = useRef<HTMLDivElement>(null);
  const [isClipAnimating, setIsClipAnimating] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  // Sync CSS variables --ox / --oy on both open and close (header may have moved)
  useLayoutEffect(() => {
    const center = getButtonCenter(triggerRef);
    if (overlayRef.current) {
      overlayRef.current.style.setProperty('--ox', `${center.x}px`);
      overlayRef.current.style.setProperty('--oy', `${center.y}px`);
    }
  }, [isMenuOpen, triggerRef]);

  // Reset mobile search-expanded UI state when overlay closes
  useEffect(() => {
    if (!isMenuOpen) {
      setIsSearchExpanded(false);
    }
  }, [isMenuOpen]);

  // Handle Escape key (respect consumed Escape inside SearchExpand)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMenuOpen) {
        if (e.defaultPrevented) return;
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen, setIsMenuOpen]);

  // Lock body & Lenis scroll when open
  useEffect(() => {
    if (isMenuOpen) {
      if (lenis) lenis.stop();
      document.body.style.overflow = 'hidden';
    } else {
      if (lenis) lenis.start();
      document.body.style.overflow = '';
    }
    return () => {
      if (lenis) lenis.start();
      document.body.style.overflow = '';
    };
  }, [isMenuOpen, lenis]);

  const handleBrandClick = () => {
    setIsMenuOpen(false);
    if (lenis) {
      lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };

  const initialOrigin = getButtonCenter(triggerRef);

  return (
    <AnimatePresence>
      {isMenuOpen && (
        <motion.div
          ref={overlayRef}
          data-lenis-prevent
          initial={
            reduce
              ? { opacity: 0 }
              : { clipPath: 'circle(0vmax at var(--ox) var(--oy))' }
          }
          animate={
            reduce
              ? { opacity: 1, transition: { duration: 0.2 } }
              : {
                  clipPath: 'circle(150vmax at var(--ox) var(--oy))',
                  transition: { duration: 0.8, ease: ease.inOut },
                }
          }
          exit={
            reduce
              ? { opacity: 0, transition: { duration: 0.2 } }
              : {
                  clipPath: 'circle(0vmax at var(--ox) var(--oy))',
                  transition: { duration: 0.6, ease: ease.inOut },
                }
          }
          onAnimationStart={() => setIsClipAnimating(true)}
          onAnimationComplete={() => setIsClipAnimating(false)}
          style={
            {
              '--ox': `${initialOrigin.x}px`,
              '--oy': `${initialOrigin.y}px`,
              willChange: isClipAnimating ? (reduce ? 'opacity' : 'clip-path') : 'auto',
            } as React.CSSProperties
          }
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
            <div className="w-full max-w-[1420px] mx-auto px-4 sm:px-6 pt-7 lg:pt-[64px] pb-[36px] flex items-center justify-between gap-3 shrink-0">
              {/* Brand Identity (hidden on mobile while search input takes full header width) */}
              <Link
                to="/"
                onClick={handleBrandClick}
                aria-label="Pratham Parmar, go to home"
                className={`items-center gap-[14px] group cursor-pointer shrink-0 ${
                  isSearchExpanded ? 'hidden sm:flex' : 'flex'
                }`}
              >
                <FlipLogo />
                <span className="text-[16px] sm:text-[20px] font-medium text-white leading-[1.2] tracking-[-0.01em] whitespace-nowrap select-none shrink-0">
                  {fullName}
                </span>
              </Link>

              {/* Right Cluster: SearchExpand just left of Close Button */}
              <div
                className={`flex items-center justify-end gap-3 min-w-0 ${
                  isSearchExpanded ? 'flex-1' : ''
                }`}
              >
                <SearchExpand
                  onCloseMenu={() => setIsMenuOpen(false)}
                  focusRequestToken={searchFocusToken}
                  onExpandChange={setIsSearchExpanded}
                />
                <MenuToggleButton
                  isMenuOpen={true}
                  onClick={() => setIsMenuOpen(false)}
                />
              </div>
            </div>

            {/* The Panel Container */}
            <div className="w-full max-w-[1420px] mx-auto px-4 sm:px-6 mb-[48px] flex-1 flex flex-col justify-center">
              <motion.div
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: -24 }}
                animate={
                  reduce
                    ? { opacity: 1, transition: { duration: 0.2 } }
                    : {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.5, delay: 0.25, ease: ease.out },
                      }
                }
                exit={
                  reduce
                    ? { opacity: 0, transition: { duration: 0.15 } }
                    : {
                        opacity: 0,
                        y: -16,
                        transition: { duration: 0.25, ease: ease.out },
                      }
                }
                className="bg-[#141414] rounded-[28px] lg:rounded-[40px] p-[12px] lg:p-[14px] grid grid-cols-1 lg:grid-cols-2 gap-[14px] w-full"
              >
                {/* RIGHT COLUMN (Nav List + Reduce Motion Footer): First on Mobile, Right on Desktop */}
                <div className="lg:order-2 lg:pl-[45px] lg:pr-[40px] flex flex-col justify-between py-4 lg:py-[10px] min-h-[380px] lg:min-h-full">
                  <div className="flex flex-col justify-between flex-1">
                    {/* Rendered Menu List based on Feature Flags */}
                    {(() => {
                      const items: React.ReactNode[] = [];
                      let itemIndex = 0;

                      const rowAnimProps = () => {
                        const idx = itemIndex++;
                        return reduce
                          ? {
                              initial: { opacity: 0 },
                              animate: { opacity: 1 },
                              transition: { duration: 0.2 },
                            }
                          : {
                              initial: { opacity: 0, y: 16 },
                              animate: { opacity: 1, y: 0 },
                              transition: {
                                duration: 0.4,
                                delay: 0.25 + idx * 0.06,
                                ease: ease.out,
                              },
                            };
                      };

                      // 1. Home
                      items.push(
                        <motion.div key="/" {...rowAnimProps()}>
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
                        <motion.div key="/about" {...rowAnimProps()}>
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
                          <motion.div key="/casestudies" {...rowAnimProps()}>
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
                            {...rowAnimProps()}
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
                          <motion.div key="/stories" {...rowAnimProps()}>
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

                      // 5. Articles (Only rendered if features.articles is true)
                      if (siteConfig.features.articles) {
                        items.push(
                          <motion.div key="/articles" {...rowAnimProps()}>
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
                          {...rowAnimProps()}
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

                  {/* Menu Panel Footer: Reduce motion toggle */}
                  <div className="pt-5 mt-4 border-t border-white/10 flex items-center justify-between gap-4">
                    <span className="text-[14px] text-[#8a8a8a] font-normal select-none">
                      Reduce motion
                    </span>
                    <Toggle
                      checked={reduce}
                      onChange={setReduce}
                      label="Reduce motion"
                    />
                  </div>
                </div>

                {/* LEFT COLUMN (2 Stacked Cards): Second on Mobile, Left on Desktop */}
                <div className="lg:order-1 flex flex-col gap-[14px]">
                  {menuCards.map((card, i) => (
                    <a
                      key={i}
                      href={card.url || '#'}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsMenuOpen(false)}
                      className="group relative block cursor-pointer"
                    >
                      <TiltMedia>
                        <SmartImage
                          src={card.image}
                          alt={card.alt}
                          ratio="1376/780"
                          radius="rounded-[24px] lg:rounded-[32px]"
                          gradientIndex={i}
                          hoverZoom={true}
                          containerClassName="!border-0 bg-[#1c1c1c]"
                        />
                      </TiltMedia>
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
