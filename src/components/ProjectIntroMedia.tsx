import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { SmartImage } from './SmartImage';

interface ProjectIntroMediaProps {
  video?: string;
  poster?: string;
  alt: string;
  ratio?: string;
  radius?: string;
  gradientIndex?: number;
  hoverZoom?: boolean;
  placeholderTitle?: string;
  animateIntro?: boolean;
}

/**
 * Renders a project card's looping intro video when available (`autoplay muted loop playsinline`),
 * gracefully falling back to an animated intro preview over the site's live homepage poster
 * or static dark placeholder when no video source exists.
 */
export const ProjectIntroMedia: React.FC<ProjectIntroMediaProps> = ({
  video,
  poster,
  alt,
  ratio = 'aspect-[3/2]',
  radius = '20px',
  gradientIndex = 0,
  hoverZoom = false,
  placeholderTitle,
  animateIntro = true,
}) => {
  const { reduce } = useMotionPrefs();
  const [videoError, setVideoError] = useState(false);

  const hasVideo = Boolean(video && !videoError);
  const ratioClass = ratio.startsWith('aspect-') ? ratio : '';
  const ratioStyle = !ratio.startsWith('aspect-') ? ratio : undefined;
  const radiusClass = radius.startsWith('rounded-') ? radius : '';
  const radiusStyle = !radius.startsWith('rounded-') ? radius : undefined;

  if (hasVideo) {
    return (
      <div
        style={{
          ...(ratioStyle ? { aspectRatio: ratioStyle } : {}),
          ...(radiusStyle ? { borderRadius: radiusStyle } : {}),
        }}
        className={`relative w-full ${ratioClass} ${radiusClass} overflow-hidden border border-white/12 bg-[#0b0b0b]`}
      >
        <div
          className={`w-full h-full ${
            hoverZoom
              ? 'transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]'
              : ''
          }`}
        >
          <video
            src={video}
            poster={poster}
            autoPlay={!reduce}
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setVideoError(true)}
            className="w-full h-full object-cover object-top pointer-events-none select-none"
          />
        </div>
      </div>
    );
  }

  if (!poster) {
    return (
      <SmartImage
        src={undefined}
        alt={alt}
        ratio={ratio}
        radius={radius}
        gradientIndex={gradientIndex}
        hoverZoom={hoverZoom}
        placeholderTitle={placeholderTitle}
      />
    );
  }

  return (
    <div
      style={{
        ...(ratioStyle ? { aspectRatio: ratioStyle } : {}),
        ...(radiusStyle ? { borderRadius: radiusStyle } : {}),
      }}
      className={`relative w-full ${ratioClass} ${radiusClass} overflow-hidden border border-white/12 bg-[#0b0b0b]`}
    >
      <motion.div
        className="w-full h-full pointer-events-none"
        animate={
          animateIntro && !reduce
            ? {
                scale: [1, 1.055, 1],
                y: ['0%', '-1.5%', '0%'],
              }
            : undefined
        }
        transition={
          animateIntro && !reduce
            ? {
                duration: 14,
                ease: 'easeInOut',
                repeat: Infinity,
              }
            : undefined
        }
      >
        <SmartImage
          src={poster}
          alt={alt}
          ratio="aspect-auto"
          radius="rounded-none"
          gradientIndex={gradientIndex}
          hoverZoom={hoverZoom}
          className="w-full h-full object-cover object-top pointer-events-none"
          containerClassName="w-full h-full !border-0"
          placeholderTitle={placeholderTitle}
        />
      </motion.div>
    </div>
  );
};
