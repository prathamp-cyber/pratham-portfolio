import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ease } from '../lib/motion';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { Skeleton } from './ui/Skeleton';

interface SmartImageProps {
  src?: string;
  alt: string;
  ratio?: string;
  aspectRatio?: string;
  radius?: string;
  priority?: boolean;
  fallbackSources?: readonly string[];
  className?: string;
  gradientIndex?: number;
  containerClassName?: string;
  hoverZoom?: boolean;
  placeholderTitle?: string;
  sizes?: string;
  imgStyle?: React.CSSProperties;
}

const GRADIENT_PLACEHOLDERS = [
  'linear-gradient(135deg, #1f1917 0%, #0d0b0a 100%)',
  'linear-gradient(135deg, #141d2b 0%, #080c14 100%)',
  'linear-gradient(135deg, #1c1c24 0%, #0b0b10 100%)',
  'linear-gradient(135deg, #17221e 0%, #090e0c 100%)',
];

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  ratio,
  aspectRatio = 'aspect-[3/2]',
  radius = '24px',
  priority = false,
  fallbackSources,
  className = 'w-full h-full object-cover',
  gradientIndex = 0,
  containerClassName = '',
  hoverZoom = false,
  placeholderTitle,
  sizes,
  imgStyle,
}) => {
  const { reduce } = useMotionPrefs();

  const sources = React.useMemo(() => {
    const list: string[] = [];
    if (src) list.push(src);
    if (fallbackSources) {
      for (const s of fallbackSources) {
        if (s && !list.includes(s)) list.push(s);
      }
    }
    return list;
  }, [src, fallbackSources]);

  const [sourceIndex, setSourceIndex] = useState(0);
  const activeSrc = sources[sourceIndex];

  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(activeSrc ? 'loading' : 'error');
  const [skippedSkeleton, setSkippedSkeleton] = useState(false);
  const [isAnimatingReveal, setIsAnimatingReveal] = useState(false);

  const imgRef = useRef<HTMLImageElement>(null);
  const skeletonShownAtRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);
  const cancelledRef = useRef(false);

  // Reset state when source list changes
  useEffect(() => {
    setSourceIndex(0);
  }, [src]);

  useLayoutEffect(() => {
    cancelledRef.current = false;
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (!activeSrc) {
      setStatus('error');
      setSkippedSkeleton(true);
      return;
    }

    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setSkippedSkeleton(true);
      setStatus('loaded');
      return;
    }

    setSkippedSkeleton(false);
    setStatus('loading');
    skeletonShownAtRef.current = performance.now();

    return () => {
      cancelledRef.current = true;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [activeSrc]);

  const finishReveal = () => {
    if (cancelledRef.current) return;
    const elapsed = performance.now() - skeletonShownAtRef.current;
    const remaining = skippedSkeleton ? 0 : Math.max(0, 250 - elapsed);

    if (remaining > 0) {
      timerRef.current = window.setTimeout(() => {
        if (!cancelledRef.current) {
          setIsAnimatingReveal(!reduce);
          setStatus('loaded');
        }
      }, remaining);
    } else {
      setIsAnimatingReveal(!skippedSkeleton && !reduce);
      setStatus('loaded');
    }
  };

  const handleLoad = () => {
    const img = imgRef.current;
    if (img && typeof img.decode === 'function') {
      img
        .decode()
        .catch(() => {
          // Ignore decode rejection for formats where decode rejects after load
        })
        .finally(finishReveal);
    } else {
      finishReveal();
    }
  };

  const handleError = () => {
    if (sourceIndex + 1 < sources.length) {
      setSourceIndex((prev) => prev + 1);
    } else {
      setStatus('error');
      setIsAnimatingReveal(false);
    }
  };

  const ratioClass = ratio?.startsWith('aspect-') ? ratio : !ratio ? aspectRatio : '';
  const ratioStyle = ratio && !ratio.startsWith('aspect-') ? ratio : undefined;
  const radiusClass = radius.startsWith('rounded-') ? radius : '';
  const radiusStyle = !radius.startsWith('rounded-') ? radius : undefined;

  return (
    <div
      style={{
        ...(ratioStyle ? { aspectRatio: ratioStyle } : {}),
        ...(radiusStyle ? { borderRadius: radiusStyle } : {}),
      }}
      className={`relative w-full ${ratioClass} ${radiusClass} overflow-hidden border border-white/12 bg-[#0b0b0b] ${containerClassName}`}
    >
      {status !== 'error' && activeSrc ? (
        <>
          {/* Shimmer Skeleton while loading (skipped when cached) */}
          <AnimatePresence>
            {status === 'loading' && !skippedSkeleton && (
              <motion.div
                key="skeleton"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduce ? 0.2 : 0.6, ease: ease.out }}
                className="absolute inset-0 z-10 rounded-[inherit]"
              >
                <Skeleton className="w-full h-full" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Image Layer with optional outer hover zoom */}
          <div
            className={`w-full h-full ${
              hoverZoom
                ? 'transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]'
                : ''
            }`}
          >
            <motion.img
              ref={imgRef}
              src={activeSrc}
              alt={alt}
              sizes={sizes}
              decoding="async"
              loading={priority ? 'eager' : 'lazy'}
              onLoad={handleLoad}
              onError={handleError}
              initial={false}
              animate={
                status === 'loaded'
                  ? {
                      opacity: 1,
                      scale: 1,
                      filter: 'blur(0px)',
                      transition: skippedSkeleton
                        ? { duration: 0 }
                        : reduce
                        ? { duration: 0.2 }
                        : { duration: 0.8, ease: ease.out },
                    }
                  : {
                      opacity: 0,
                      scale: skippedSkeleton || reduce ? 1 : 1.03,
                      filter: skippedSkeleton || reduce ? 'blur(0px)' : 'blur(12px)',
                      transition: { duration: 0 },
                    }
              }
              onAnimationComplete={() => setIsAnimatingReveal(false)}
              style={{
                willChange: isAnimatingReveal ? 'transform, opacity' : 'auto',
                ...imgStyle,
              }}
              className={className}
            />
          </div>
        </>
      ) : (
        /* Static Dark Gradient Placeholder on Error (No Shimmer) */
        <div
          className={`w-full h-full flex flex-col items-center justify-center p-6 text-center select-none ${
            hoverZoom
              ? 'transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]'
              : ''
          }`}
          style={{
            background: GRADIENT_PLACEHOLDERS[gradientIndex % GRADIENT_PLACEHOLDERS.length],
          }}
        >
          <span className="text-xs font-mono text-[#8a8a8a]">
            {placeholderTitle || alt}
          </span>
        </div>
      )}
    </div>
  );
};
