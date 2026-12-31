import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { siteConfig } from '../../data/siteConfig';
import { useMotionPrefs } from '../../context/MotionPrefsContext';
import { SectionLabel } from '../ui/SectionLabel';

const SCROLL_HEIGHT_VH_DESKTOP = 260;
const SCROLL_HEIGHT_VH_MOBILE = 200;
const UNLIT_OPACITY = 0.24;
const UNLIT_OPACITY_MOBILE = 0.28;
const SETTLED_OPACITY = 0.6;
const SPOTLIGHT_OPACITY = 0.55;
const KEYWORD_COLOR = 'var(--red-500)';
const KEYWORD_TEXT_COLOR = 'var(--red-400)';
const SPOTLIGHT_RADIAL_GRADIENT =
  'radial-gradient(ellipse at center, rgba(255,45,61,0.16) 0%, rgba(255,45,61,0.06) 35%, transparent 70%)';
const CURSOR_LIGHT_OPACITY = 0.5;
const CURSOR_LIGHT_RADIUS_PX = 170;
const DUST_COUNT_DESKTOP = 14;
const DUST_COUNT_MOBILE = 6;
const GHOST_WAVE = true;

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

function pClamp(v: number): number {
  return Number.isFinite(v) ? clamp(v, 0, 1) : 0;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  if (edge1 === edge0) return x >= edge1 ? 1 : 0;
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

// Ease-out-back curve peaking slightly near ~1.04 before settling at 1
function easeOutBack(t: number): number {
  const c1 = 1.05;
  const c3 = c1 + 1;
  const u = clamp(t, 0, 1) - 1;
  return 1 + c3 * u * u * u + c1 * u * u;
}

function normalizeToken(word: string): string {
  return word.replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface DustParticle {
  id: number;
  size: number;
  opacity: number;
  startX: number;
  startY: number;
  dx: number;
  dy: number;
  duration: number;
  delay: number;
}

interface SpotlightWordLitProps {
  word: string;
  index: number;
  totalWords: number;
  isKeyword: boolean;
  progress: MotionValue<number>;
  maxBlurPx: number;
}

const SpotlightWordLit: React.FC<SpotlightWordLitProps> = ({
  word,
  index,
  totalWords,
  isKeyword,
  progress,
  maxBlurPx,
}) => {
  const settled = isKeyword ? 1 : SETTLED_OPACITY;

  const litOpacity = useTransform(() => {
    const pv = pClamp(progress.get());
    const h = pv * (totalWords + 4) - 2;
    const d = h - index;

    if (d <= -1.5) return 0;
    if (d < 0) return smoothstep(-1.5, 0, d);
    if (d <= 1.2) return 1;
    if (d < 3.5) {
      const t = clamp((d - 1.2) / (3.5 - 1.2), 0, 1);
      return 1 + (settled - 1) * t;
    }
    return settled;
  });

  const litFilter = useTransform(() => {
    const pv = pClamp(progress.get());
    const h = pv * (totalWords + 4) - 2;
    const d = h - index;
    const x = (1 - smoothstep(-1.5, 0.2, d)) * maxBlurPx;
    return `blur(${x.toFixed(2)}px)`;
  });

  const glowOpacity = useTransform(() => {
    const pv = pClamp(progress.get());
    const h = pv * (totalWords + 4) - 2;
    const d = h - index;
    const peak = 0.9 * (1 - clamp(Math.abs(d - 0.4) / 1.8, 0, 1));

    if (!isKeyword) {
      return peak;
    }

    const pulse = Math.exp(-(((d - 0.8) / 0.6) ** 2));
    const decayT = clamp((d - 0.4) / 2.6, 0, 1);
    const baseGlow =
      d <= 0.4
        ? peak
        : Math.max(peak, 0.9 * (1 - 0.61 * decayT), 0.35 * smoothstep(0.4, 1.4, d));
    return clamp(baseGlow + pulse, 0, 1);
  });

  const liftY = useTransform(() => {
    const pv = pClamp(progress.get());
    const h = pv * (totalWords + 4) - 2;
    const d = h - index;
    return (1 - smoothstep(-1.5, 0.5, d)) * 8;
  });

  const underlineScaleX = useTransform(() => {
    if (!isKeyword) return 0;
    const pv = pClamp(progress.get());
    const h = pv * (totalWords + 4) - 2;
    const d = h - index;
    const t = smoothstep(0.3, 2.2, d);
    return t <= 0 ? 0 : easeOutBack(t);
  });

  return (
    <motion.span
      style={{ y: liftY }}
      className="relative inline-block mr-[0.26em] align-baseline"
    >
      {/* Wrapper separating settled breathing opacity (0.8 <-> 1) from glow MotionValue */}
      <span
        className={`absolute inset-0 pointer-events-none select-none ${
          isKeyword ? 'spotlight-keyword-glow-wrap spotlight-anim' : ''
        }`}
      >
        <motion.span
          style={{
            opacity: glowOpacity,
            color: KEYWORD_COLOR,
            filter: 'blur(14px)',
          }}
          className="block"
        >
          {word}
        </motion.span>
      </span>

      {/* Placeholder keeps identical inline-block layout footprint */}
      <span className="opacity-0 select-none">{word}</span>

      {/* Lit keyword/word layer with focus-pull blur */}
      <motion.span
        style={{
          opacity: litOpacity,
          filter: litFilter,
          ...(isKeyword ? { color: KEYWORD_TEXT_COLOR } : {}),
        }}
        className={`absolute inset-0 pointer-events-none select-none ${
          isKeyword ? '' : 'text-white'
        }`}
      >
        {word}
      </motion.span>

      {/* Keyword underline */}
      {isKeyword && (
        <motion.span
          style={{
            scaleX: underlineScaleX,
            backgroundColor: KEYWORD_COLOR,
            transformOrigin: 'left',
          }}
          className="absolute left-0 right-0 -bottom-[0.06em] h-[3px] rounded-[3px] pointer-events-none"
        />
      )}
    </motion.span>
  );
};

const ScrollDrivenSpotlight: React.FC<{
  label: string;
  text: string;
  words: string[];
  keywordSet: Set<string>;
  enableFlashlight: boolean;
  isMobile: boolean;
}> = ({ label, text, words, keywordSet, enableFlashlight, isMobile }) => {
  const wrapperRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const centersRef = useRef<Array<{ x: number; y: number }>>([]);
  const paraBoxRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });

  const settledRef = useRef(false);
  const [isSettled, setIsSettled] = useState(false);
  const [isCursorOver, setIsCursorOver] = useState(false);

  const cursorXMV = useMotionValue(0);
  const cursorYMV = useMotionValue(0);
  const cursorPresenceMV = useMotionValue(0);

  const cursorStateRef = useRef({
    targetX: 0,
    targetY: 0,
    curX: 0,
    curY: 0,
    targetPresence: 0,
    curPresence: 0,
    rafId: null as number | null,
  });

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  });

  const p = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    mass: 0.6,
  });

  const totalWords = words.length;

  const dustParticles = useMemo<DustParticle[]>(() => {
    const rand = mulberry32(0x5f3759df);
    return Array.from({ length: DUST_COUNT_DESKTOP }, (_, idx) => {
      const signX = rand() < 0.5 ? -1 : 1;
      const signY = rand() < 0.5 ? -1 : 1;
      const duration = 9 + rand() * 7; // 9 to 16s
      return {
        id: idx,
        size: 3 + rand() * 2, // 3 to 5px
        opacity: 0.15 + rand() * 0.35, // 0.15 to 0.5
        startX: (rand() - 0.5) * 220,
        startY: (rand() - 0.5) * 110,
        dx: signX * (30 + rand() * 40), // +-30 to +-70px
        dy: signY * (30 + rand() * 40),
        duration,
        delay: -(rand() * duration),
      };
    });
  }, []);

  const setWordRef = (idx: number, el: HTMLSpanElement | null) => {
    wordRefs.current[idx] = el;
  };

  // Single IntersectionObserver on wrapper pauses CSS animations when off screen
  useEffect(() => {
    const wrapperEl = wrapperRef.current;
    if (!wrapperEl) return;

    wrapperEl.dataset.inview = 'true';
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        wrapperEl.dataset.inview = entry.isIntersecting ? 'true' : 'false';
      },
      { threshold: 0.01 }
    );

    observer.observe(wrapperEl);
    return () => observer.disconnect();
  }, []);

  // Measure word positions once on mount + debounced ResizeObserver
  useEffect(() => {
    const paraEl = paraRef.current;
    if (!paraEl) return;

    const measure = () => {
      paraBoxRef.current = {
        w: paraEl.offsetWidth || 0,
        h: paraEl.offsetHeight || 0,
      };

      const centers: Array<{ x: number; y: number }> = [];
      for (let i = 0; i < totalWords; i++) {
        const el = wordRefs.current[i];
        if (!el) continue;
        centers.push({
          x: el.offsetLeft + el.offsetWidth / 2,
          y: el.offsetTop + el.offsetHeight / 2,
        });
      }
      centersRef.current = centers;
    };

    measure();

    let debounceId: number | null = null;
    const scheduleMeasure = () => {
      if (debounceId !== null) window.clearTimeout(debounceId);
      debounceId = window.setTimeout(measure, 120);
    };

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(scheduleMeasure);
      ro.observe(paraEl);
    } else {
      window.addEventListener('resize', scheduleMeasure, { passive: true });
    }

    return () => {
      if (debounceId !== null) window.clearTimeout(debounceId);
      if (ro) {
        ro.disconnect();
      } else {
        window.removeEventListener('resize', scheduleMeasure);
      }
    };
  }, [totalWords, text]);

  // Toggle "settled" class only when crossing threshold (with hysteresis)
  useMotionValueEvent(p, 'change', (latest) => {
    if (!settledRef.current && latest > 0.92) {
      settledRef.current = true;
      setIsSettled(true);
    } else if (settledRef.current && latest < 0.9) {
      settledRef.current = false;
      setIsSettled(false);
    }
  });

  // Clean up pointer rAF on unmount
  useEffect(() => {
    const state = cursorStateRef.current;
    return () => {
      if (state.rafId !== null) {
        window.cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
    };
  }, []);

  const ensureCursorLoop = () => {
    const state = cursorStateRef.current;
    if (state.rafId !== null) return;

    const tick = () => {
      const lerpFactor = 0.12;
      state.curX += (state.targetX - state.curX) * lerpFactor;
      state.curY += (state.targetY - state.curY) * lerpFactor;
      state.curPresence += (state.targetPresence - state.curPresence) * lerpFactor;

      if (stageRef.current) {
        stageRef.current.style.setProperty('--mx', `${state.curX.toFixed(1)}px`);
        stageRef.current.style.setProperty('--my', `${state.curY.toFixed(1)}px`);
      }

      cursorXMV.set(state.curX);
      cursorYMV.set(state.curY);
      cursorPresenceMV.set(state.curPresence);

      const distPos =
        Math.abs(state.targetX - state.curX) + Math.abs(state.targetY - state.curY);
      const distPres = Math.abs(state.targetPresence - state.curPresence);

      if (distPos < 0.2 && distPres < 0.005) {
        state.curX = state.targetX;
        state.curY = state.targetY;
        state.curPresence = state.targetPresence;
        cursorXMV.set(state.curX);
        cursorYMV.set(state.curY);
        cursorPresenceMV.set(state.curPresence);
        state.rafId = null;
        return;
      }

      state.rafId = window.requestAnimationFrame(tick);
    };

    state.rafId = window.requestAnimationFrame(tick);
  };

  const handleStagePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enableFlashlight || e.pointerType === 'touch') return;
    const rect = paraRef.current?.getBoundingClientRect();
    const state = cursorStateRef.current;
    if (rect) {
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      state.targetX = x;
      state.targetY = y;
      if (state.curPresence < 0.01) {
        state.curX = x;
        state.curY = y;
        cursorXMV.set(x);
        cursorYMV.set(y);
        if (stageRef.current) {
          stageRef.current.style.setProperty('--mx', `${x.toFixed(1)}px`);
          stageRef.current.style.setProperty('--my', `${y.toFixed(1)}px`);
        }
      }
    }
    state.targetPresence = 1;
    setIsCursorOver(true);
    ensureCursorLoop();
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enableFlashlight || e.pointerType === 'touch') return;
    const rect = paraRef.current?.getBoundingClientRect();
    if (!rect) return;
    const state = cursorStateRef.current;
    state.targetX = e.clientX - rect.left;
    state.targetY = e.clientY - rect.top;
    state.targetPresence = 1;
    if (!isCursorOver) setIsCursorOver(true);
    ensureCursorLoop();
  };

  const handleStagePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enableFlashlight || e.pointerType === 'touch') return;
    cursorStateRef.current.targetPresence = 0;
    setIsCursorOver(false);
    ensureCursorLoop();
  };

  // Ghost text stays visible (opacity 1) from first paint; fades out only during last 6%
  const stageOpacity = useTransform(() => {
    const pv = pClamp(p.get());
    return 1 - smoothstep(0.94, 1, pv);
  });

  const stageY = useTransform(() => {
    if (isMobile) return 0;
    const pv = pClamp(p.get());
    return (1 - smoothstep(0, 0.08, pv)) * 24;
  });

  const effectiveUnlitOpacity = isMobile ? UNLIT_OPACITY_MOBILE : UNLIT_OPACITY;
  const useGhostWave = !isMobile && GHOST_WAVE;
  const maxBlurPx = isMobile ? 1.5 : 2.5;

  const getBaseCenter = (): { x: number; y: number } => {
    const pv = pClamp(p.get());
    const centers = centersRef.current;
    if (centers.length > 0) {
      const h = pv * (totalWords + 4) - 2;
      const clampedHead = clamp(h, 0, centers.length - 1);
      const i0 = Math.floor(clampedHead);
      const i1 = Math.min(centers.length - 1, i0 + 1);
      const frac = clampedHead - i0;
      const c0 = centers[i0];
      const c1 = centers[i1];
      return {
        x: c0.x + (c1.x - c0.x) * frac,
        y: c0.y + (c1.y - c0.y) * frac,
      };
    }
    return {
      x: (paraBoxRef.current.w || 600) * 0.5,
      y: (paraBoxRef.current.h || 200) * pv,
    };
  };

  const spotlightX = useTransform(() => {
    const base = getBaseCenter();
    const presence = cursorPresenceMV.get();
    if (!enableFlashlight || presence <= 0) return base.x;
    const drift = clamp((cursorXMV.get() - base.x) * 0.06, -24, 24) * presence;
    return base.x + drift;
  });

  const spotlightY = useTransform(() => {
    const base = getBaseCenter();
    const presence = cursorPresenceMV.get();
    if (!enableFlashlight || presence <= 0) return base.y;
    const drift = clamp((cursorYMV.get() - base.y) * 0.06, -24, 24) * presence;
    return base.y + drift;
  });

  const dustX = useSpring(spotlightX, { stiffness: 40, damping: 18, mass: 1.2 });
  const dustY = useSpring(spotlightY, { stiffness: 40, damping: 18, mass: 1.2 });

  const spotlightOpacity = useTransform(() => {
    const pv = pClamp(p.get());
    const fadeIn = smoothstep(0.01, 0.08, pv);
    const fadeOut = 1 - smoothstep(0.92, 0.98, pv);
    return SPOTLIGHT_OPACITY * fadeIn * fadeOut;
  });

  return (
    <section
      id="statement"
      ref={wrapperRef}
      data-inview="true"
      style={
        {
          '--sh-mobile': `${SCROLL_HEIGHT_VH_MOBILE}svh`,
          '--sh-desktop': `${SCROLL_HEIGHT_VH_DESKTOP}vh`,
          '--ghost-min': Math.max(0.04, effectiveUnlitOpacity - 0.04),
          '--ghost-max': Math.min(1, effectiveUnlitOpacity + 0.06),
          contentVisibility: 'visible',
        } as React.CSSProperties
      }
      className="relative w-full bg-[#000000] text-white h-[200vh] h-[var(--sh-mobile)] md:h-[var(--sh-desktop)]"
    >
      <style>{`
        @keyframes ghost-wave {
          0%, 100% {
            opacity: var(--ghost-min, 0.2);
          }
          50% {
            opacity: var(--ghost-max, 0.3);
          }
        }

        @keyframes spotlight-breathe {
          0%, 100% {
            opacity: 0.8;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes spotlight-dust-drift {
          0% {
            transform: translate3d(0px, 0px, 0);
          }
          100% {
            transform: translate3d(var(--dx, 40px), var(--dy, -40px), 0);
          }
        }

        #statement .spotlight-stage.settled .spotlight-keyword-glow-wrap {
          animation: spotlight-breathe 4.5s ease-in-out infinite;
        }

        #statement[data-inview="false"] .spotlight-anim {
          animation-play-state: paused !important;
        }
      `}</style>

      {/* Sticky Stage */}
      <div
        ref={stageRef}
        onPointerEnter={handleStagePointerEnter}
        onPointerMove={handleStagePointerMove}
        onPointerLeave={handleStagePointerLeave}
        style={
          {
            '--mx': '-9999px',
            '--my': '-9999px',
          } as React.CSSProperties
        }
        className={`spotlight-stage sticky top-0 h-[100vh] h-[100svh] flex items-center overflow-hidden bg-[#000000] ${
          isSettled ? 'settled' : ''
        }`}
      >
        {/* Top & Bottom Soft Vignette Overlays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[18vh] bg-gradient-to-b from-[#000000] to-transparent z-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[18vh] bg-gradient-to-t from-[#000000] to-transparent z-20"
        />

        <motion.div
          style={{ opacity: stageOpacity, y: stageY }}
          className="w-full max-w-[1280px] mx-auto px-[var(--page-x)] sm:px-10 relative z-10"
        >
          <div className="max-w-[1100px]">
            <SectionLabel observe={false} className="mb-6">
              {label}
            </SectionLabel>

            <div className="relative">
              {/* Spotlight Light Container (Red Ellipse + Trailing Dust Comet) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0"
              >
                <motion.div
                  style={{
                    x: spotlightX,
                    y: spotlightY,
                    translateX: '-50%',
                    translateY: '-50%',
                    opacity: spotlightOpacity,
                    background: SPOTLIGHT_RADIAL_GRADIENT,
                    filter: isMobile ? 'blur(15px)' : 'blur(30px)',
                  }}
                  className="pointer-events-none absolute left-0 top-0 w-[120%] sm:w-[90%] md:w-[60%] h-[24svh] sm:h-[34svh] mix-blend-normal"
                />

                {/* Trailing Red Dust Group */}
                <motion.div
                  style={{
                    x: dustX,
                    y: dustY,
                    opacity: spotlightOpacity,
                    willChange: 'transform',
                  }}
                  className="pointer-events-none absolute left-0 top-0"
                >
                  {dustParticles.map((pt, pIdx) => (
                    <span
                      key={pt.id}
                      style={{
                        position: 'absolute',
                        left: `${pt.startX.toFixed(1)}px`,
                        top: `${pt.startY.toFixed(1)}px`,
                      }}
                      className={pIdx >= DUST_COUNT_MOBILE ? 'hidden md:block' : 'block'}
                    >
                      <span
                        style={
                          {
                            display: 'block',
                            width: `${pt.size.toFixed(1)}px`,
                            height: `${pt.size.toFixed(1)}px`,
                            borderRadius: '9999px',
                            backgroundColor: KEYWORD_COLOR,
                            opacity: pt.opacity,
                            filter: 'blur(0.5px)',
                            '--dx': `${pt.dx.toFixed(1)}px`,
                            '--dy': `${pt.dy.toFixed(1)}px`,
                            animationName: 'spotlight-dust-drift',
                            animationDuration: `${pt.duration.toFixed(2)}s`,
                            animationTimingFunction: 'ease-in-out',
                            animationIterationCount: 'infinite',
                            animationDirection: 'alternate',
                            animationDelay: `${pt.delay.toFixed(2)}s`,
                          } as React.CSSProperties
                        }
                        className="spotlight-anim"
                      />
                    </span>
                  ))}
                </motion.div>
              </div>

              {/* 1) Base / Ghost Layer (UNLIT_OPACITY + optional ghost-wave, crisp & always visible) */}
              <p
                ref={paraRef}
                aria-label={text}
                className="relative z-10 text-[clamp(26px,7.4vw,34px)] leading-[1.22] md:text-[clamp(32px,4.4vw,68px)] md:leading-[1.15] font-semibold tracking-[-0.035em] text-left [text-wrap:balance]"
              >
                <span className="sr-only">{text}</span>
                {words.map((word, idx) => (
                  <span
                    key={`ghost-${idx}-${word}`}
                    ref={(el) => setWordRef(idx, el)}
                    aria-hidden="true"
                    style={
                      useGhostWave
                        ? {
                            opacity: effectiveUnlitOpacity,
                            animationName: 'ghost-wave',
                            animationDuration: '8s',
                            animationTimingFunction: 'ease-in-out',
                            animationIterationCount: 'infinite',
                            animationDelay: `${idx * 140}ms`,
                          }
                        : {
                            opacity: effectiveUnlitOpacity,
                          }
                    }
                    className={`inline-block mr-[0.26em] align-baseline text-white select-none ${
                      useGhostWave ? 'spotlight-anim' : ''
                    }`}
                  >
                    {word}
                  </span>
                ))}
              </p>

              {/* 2) Cursor Flashlight Layer (strictly between ghost and lit, finePointer & !isMobile only) */}
              {enableFlashlight && (
                <motion.p
                  aria-hidden="true"
                  initial={false}
                  animate={{ opacity: isCursorOver ? 1 : 0 }}
                  transition={{ duration: isCursorOver ? 0.4 : 0.5, ease: 'easeOut' }}
                  style={{
                    maskImage: `radial-gradient(circle ${CURSOR_LIGHT_RADIUS_PX}px at var(--mx) var(--my), #000 0%, transparent 100%)`,
                    WebkitMaskImage: `radial-gradient(circle ${CURSOR_LIGHT_RADIUS_PX}px at var(--mx) var(--my), #000 0%, transparent 100%)`,
                  }}
                  className="pointer-events-none select-none absolute inset-0 z-20 text-[clamp(26px,7.4vw,34px)] leading-[1.22] md:text-[clamp(32px,4.4vw,68px)] md:leading-[1.15] font-semibold tracking-[-0.035em] text-left [text-wrap:balance]"
                >
                  {words.map((word, idx) => (
                    <span
                      key={`cursor-${idx}-${word}`}
                      style={{ opacity: CURSOR_LIGHT_OPACITY }}
                      className="inline-block mr-[0.26em] align-baseline text-white"
                    >
                      {word}
                    </span>
                  ))}
                </motion.p>
              )}

              {/* 3) Lit + Focus-Pull + Glow + Keyword Underline Layer */}
              <p
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0 z-30 text-[clamp(26px,7.4vw,34px)] leading-[1.22] md:text-[clamp(32px,4.4vw,68px)] md:leading-[1.15] font-semibold tracking-[-0.035em] text-left [text-wrap:balance]"
              >
                {words.map((word, idx) => (
                  <SpotlightWordLit
                    key={`lit-${idx}-${word}`}
                    word={word}
                    index={idx}
                    totalWords={totalWords}
                    isKeyword={keywordSet.has(normalizeToken(word))}
                    progress={p}
                    maxBlurPx={maxBlurPx}
                  />
                ))}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const SpotlightStatement: React.FC = () => {
  const { statement } = siteConfig;
  const { reduce, finePointer, isMobile } = useMotionPrefs();

  const words = useMemo(() => {
    const trimmed = statement.text.trim();
    return trimmed ? trimmed.split(/\s+/) : [];
  }, [statement.text]);

  const keywordSet = useMemo(
    () => new Set(statement.keywords.map((k) => normalizeToken(k))),
    [statement.keywords]
  );

  // Fallback for empty words list
  if (words.length === 0) {
    return (
      <section
        id="statement"
        style={{ contentVisibility: 'visible' }}
        className="relative w-full bg-[#000000] text-white py-[160px]"
      >
        <div className="max-w-[1280px] mx-auto px-[var(--page-x)] sm:px-10">
          <div className="max-w-[1100px]">
            <SectionLabel className="mb-6">
              {statement.label}
            </SectionLabel>
            <p className="text-[clamp(26px,7.4vw,34px)] leading-[1.22] md:text-[clamp(32px,4.4vw,68px)] md:leading-[1.15] font-semibold tracking-[-0.035em] text-white [text-wrap:balance]">
              {statement.text}
            </p>
          </div>
        </div>
      </section>
    );
  }

  // Static reduced-motion presentation (all normal words at SETTLED_OPACITY, keywords accented + underline)
  if (reduce) {
    return (
      <section
        id="statement"
        style={{ contentVisibility: 'visible' }}
        className="relative w-full bg-[#000000] text-white py-[160px]"
      >
        <div className="max-w-[1280px] mx-auto px-[var(--page-x)] sm:px-10">
          <div className="max-w-[1100px]">
            <SectionLabel className="mb-6">
              {statement.label}
            </SectionLabel>
            <p
              aria-label={statement.text}
              className="text-[clamp(26px,7.4vw,34px)] leading-[1.22] md:text-[clamp(32px,4.4vw,68px)] md:leading-[1.15] font-semibold tracking-[-0.035em] text-left [text-wrap:balance]"
            >
              <span className="sr-only">{statement.text}</span>
              {words.map((word, idx) => {
                const isKeyword = keywordSet.has(normalizeToken(word));
                return (
                  <span
                    key={`${idx}-${word}`}
                    aria-hidden="true"
                    className="relative inline-block mr-[0.26em] align-baseline"
                  >
                    <span
                      style={{
                        opacity: isKeyword ? 1 : SETTLED_OPACITY,
                        ...(isKeyword ? { color: KEYWORD_TEXT_COLOR } : {}),
                      }}
                      className={isKeyword ? undefined : 'text-white'}
                    >
                      {word}
                    </span>
                    {isKeyword && (
                      <span
                        style={{ backgroundColor: KEYWORD_COLOR }}
                        className="absolute left-0 right-0 -bottom-[0.06em] h-[3px] rounded-[3px] pointer-events-none"
                      />
                    )}
                  </span>
                );
              })}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <ScrollDrivenSpotlight
      label={statement.label}
      text={statement.text}
      words={words}
      keywordSet={keywordSet}
      enableFlashlight={finePointer && !isMobile}
      isMobile={isMobile}
    />
  );
};
