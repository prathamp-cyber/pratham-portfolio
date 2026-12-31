import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { useLenis } from '../context/LenisContext';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { ease } from '../lib/motion';
import { FlipLogo } from './FlipLogo';
import { MenuButton } from './ui/MenuButton';
import { SmartImage } from './SmartImage';
import { GlowCard } from './ui/GlowCard';
import { SearchExpand } from './SearchExpand';
import { Toggle } from './ui/Toggle';

interface MenuPanelOverlayProps {
  id?: string;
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
  id = 'site-menu-overlay',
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

  useEffect(() => {
    if (!isMenuOpen) {
      setIsSearchExpanded(false);
    }
  }, [isMenuOpen]);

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

  const isWorkActive =
    location.pathname === '/work' || location.pathname.startsWith('/casestudies');

  const pageLinks = [
    { label: 'Home', to: '/', active: location.pathname === '/' },
    { label: 'Work', to: '/work', active: isWorkActive },
    { label: 'About', to: '/about', active: location.pathname === '/about' },
    ...(siteConfig.features.stories
      ? [{ label: 'Stories', to: '/stories', active: location.pathname === '/stories' }]
      : []),
    { label: 'Contact', to: '/contact', active: location.pathname === '/contact' },
  ];

  return (
    <AnimatePresence>
      {isMenuOpen && (
        <motion.div
          id={id}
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
          {/* Top-left red glow */}
          <div
            className="absolute top-0 left-0 w-full h-[800px] pointer-events-none z-0"
            style={{
              background:
                'radial-gradient(circle 800px at 20% 0%, rgba(255, 45, 61, 0.12) 0%, rgba(143, 0, 20, 0.05) 50%, transparent 80%)',
            }}
          />

          <div className="relative z-10 flex flex-col min-h-full">
            {/* Header Row Aligned to Panel Container */}
            <div className="w-full max-w-[1420px] mx-auto px-4 sm:px-6 pt-7 lg:pt-[56px] pb-[28px] flex items-center justify-between gap-3 shrink-0">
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

              <div
                className={`flex items-center justify-end gap-3 min-w-0 ${
                  isSearchExpanded ? 'flex-1' : ''
                }`}
              >
                <div className={`relative z-[2] ${isSearchExpanded ? 'flex-1 flex justify-end' : ''}`}>
                  <SearchExpand
                    onCloseMenu={() => setIsMenuOpen(false)}
                    focusRequestToken={searchFocusToken}
                    onExpandChange={setIsSearchExpanded}
                  />
                </div>
                <MenuButton
                  open={true}
                  onClick={() => setIsMenuOpen(false)}
                  ariaControls={id}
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
                {/* RIGHT COLUMN (Multi-page Nav List + Reduce Motion Footer) */}
                <div className="lg:order-2 lg:pl-[45px] lg:pr-[40px] flex flex-col justify-between py-4 lg:py-[14px] min-h-[380px] lg:min-h-full">
                  <nav aria-label="Menu navigation" className="flex flex-col justify-between flex-1">
                    {pageLinks.map((item, idx) => (
                      <motion.div
                        key={item.to}
                        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={
                          reduce
                            ? { duration: 0.2 }
                            : {
                                duration: 0.4,
                                delay: 0.25 + idx * 0.05,
                                ease: ease.out,
                              }
                        }
                      >
                        <Link
                          to={item.to}
                          onClick={() => setIsMenuOpen(false)}
                          className="group flex items-center justify-between py-3 lg:py-4 h-[60px] sm:h-[68px] lg:h-[88px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] rounded-lg select-none"
                        >
                          <span
                            className={`inline-flex items-center gap-3 text-[24px] sm:text-[26px] lg:text-[clamp(26px,2.2vw,34px)] font-normal tracking-[-0.02em] ${
                              reduce
                                ? ''
                                : 'transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[14px]'
                            } ${
                              item.active
                                ? 'text-white font-medium'
                                : 'text-[#d6d6d6] group-hover:text-white'
                            }`}
                          >
                            {item.active && (
                              <span
                                aria-hidden="true"
                                className="w-[8px] h-[8px] rounded-full bg-[var(--red-500)] shrink-0"
                              />
                            )}
                            <span>{item.label}</span>
                          </span>
                          <svg
                            viewBox="0 0 24 24"
                            width="26"
                            height="26"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={`text-white shrink-0 group-hover:text-[var(--red-400)] ${
                              reduce
                                ? ''
                                : 'transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[14px]'
                            }`}
                          >
                            <path d="M7 17L17 7M17 7H7M17 7V17" />
                          </svg>
                        </Link>
                      </motion.div>
                    ))}

                    {/* Disabled Row: After Office Hours */}
                    <motion.div
                      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={
                        reduce
                          ? { duration: 0.2 }
                          : {
                              duration: 0.4,
                              delay: 0.25 + pageLinks.length * 0.05,
                              ease: ease.out,
                            }
                      }
                      className="flex items-center justify-between py-3 lg:py-4 h-[60px] sm:h-[68px] lg:h-[88px] cursor-default select-none"
                    >
                      <div className="flex items-center">
                        <span className="text-[24px] sm:text-[26px] lg:text-[clamp(26px,2.2vw,34px)] font-normal tracking-[-0.02em] text-[#555]">
                          {menuDisabled.label}
                        </span>
                        <span className="text-[14px] sm:text-[15px] font-normal text-[#666] ml-[14px] shrink-0">
                          {menuDisabled.tag}
                        </span>
                      </div>
                      <svg
                        viewBox="0 0 24 24"
                        width="26"
                        height="26"
                        fill="none"
                        stroke="#555"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="shrink-0"
                      >
                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                      </svg>
                    </motion.div>
                  </nav>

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

                {/* LEFT COLUMN (2 Stacked Sanskrit Shloka Cards): Second on Mobile, Left on Desktop */}
                <div className="lg:order-1 flex flex-col gap-[14px]">
                  {menuCards.map((card, i) => {
                    const cardMedia = (
                      <GlowCard
                        tiltMax={0}
                        scan={false}
                        innerGlow={false}
                        className="rounded-[24px] lg:rounded-[32px]"
                      >
                        <SmartImage
                          src={card.image}
                          alt={card.alt}
                          ratio="1376/780"
                          radius="rounded-[24px] lg:rounded-[32px]"
                          gradientIndex={i}
                          hoverZoom={true}
                          containerClassName="!border-0 bg-[#1c1c1c]"
                        />
                      </GlowCard>
                    );

                    if (card.url && card.url !== '#') {
                      return (
                        <Link
                          key={i}
                          to={card.url}
                          onClick={() => setIsMenuOpen(false)}
                          className="group relative block cursor-pointer"
                        >
                          {cardMedia}
                        </Link>
                      );
                    }

                    return (
                      <div key={i} className="group relative block">
                        {cardMedia}
                      </div>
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
