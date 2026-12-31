import React from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../../data/siteConfig';
import { SocialLinks } from '../SocialLinks';
import { useMotionPrefs } from '../../context/MotionPrefsContext';
import { ease } from '../../lib/motion';

export const HeroMobile: React.FC = () => {
  const { headline, greeting, role, tagline, heroImage } = siteConfig;
  const { reduce } = useMotionPrefs();

  return (
    <section
      style={{
        paddingBottom: 'calc(32px + env(safe-area-inset-bottom, 0px))',
      }}
      className="relative w-full bg-[#000000] overflow-x-clip isolate"
    >
      {/* a) GLOW layer (isolated below photo and text) */}
      <div
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(70% 45% at 14% 4%, rgba(200, 0, 29, 0.30) 0%, rgba(143, 0, 20, 0.14) 40%, transparent 75%), radial-gradient(60% 40% at 82% 34%, rgba(255, 45, 61, 0.10) 0%, transparent 70%)',
          WebkitMaskImage: 'linear-gradient(to bottom, #000 55%, transparent 100%)',
          maskImage: 'linear-gradient(to bottom, #000 55%, transparent 100%)',
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      {/* b) PHOTO BLOCK */}
      <motion.div
        initial={reduce ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduce ? 0.2 : 1.1, ease: ease.out }}
        style={{
          height: 'clamp(320px, calc(100svh - 360px), 560px)',
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, #000 14%, #000 64%, transparent 100%), linear-gradient(to right, transparent 0%, #000 20%, #000 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, #000 14%, #000 64%, transparent 100%), linear-gradient(to right, transparent 0%, #000 20%, #000 100%)',
          WebkitMaskComposite: 'source-in',
          maskComposite: 'intersect',
        }}
        className="relative z-[1] w-full pointer-events-none overflow-hidden"
      >
        <img
          src={heroImage.src}
          alt={heroImage.alt}
          fetchPriority="high"
          decoding="async"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '82% 50%',
            filter: 'grayscale(1) contrast(1.2) brightness(0.92)',
            mixBlendMode: 'screen',
          }}
          className="block select-none pointer-events-none"
        />
      </motion.div>

      {/* c) TEXT BLOCK (full opacity, overlaps only dark lower fade) */}
      <div className="relative z-20 px-[var(--page-x,20px)] -mt-[56px]">
        {/* Headline: 3 fixed lines with descender-safe masks */}
        <div className="flex flex-col">
          {headline.map((line, index) => (
            <div
              key={index}
              className="overflow-hidden pb-[0.18em] -mb-[0.18em]"
            >
              <motion.h1
                initial={reduce ? false : { y: '100%' }}
                animate={{ y: 0 }}
                transition={{
                  duration: reduce ? 0 : 0.8,
                  delay: reduce ? 0 : index * 0.1,
                  ease: ease.out,
                }}
                style={{
                  fontSize: 'clamp(34px, 10.4vw, 46px)',
                  fontWeight: 600,
                  lineHeight: 1.04,
                  letterSpacing: '-0.035em',
                  color: '#ffffff',
                }}
                className="font-sans select-none"
              >
                {line}
              </motion.h1>
            </div>
          ))}
        </div>

        {/* Greeting & Role */}
        <div className="mt-[28px]">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduce ? 0 : 0.6,
              delay: reduce ? 0 : 0.28,
              ease: ease.out,
            }}
            className="text-[19px] font-medium text-[#ffffff] leading-[1.3] tracking-[-0.01em]"
          >
            {greeting}
          </motion.p>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduce ? 0 : 0.6,
              delay: reduce ? 0 : 0.35,
              ease: ease.out,
            }}
            className="text-[17px] font-normal text-[#d6d6d6] leading-[1.35] [text-wrap:balance] mt-1"
          >
            {role}
          </motion.p>
        </div>

        {/* Tagline */}
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduce ? 0 : 0.6,
            delay: reduce ? 0 : 0.42,
            ease: ease.out,
          }}
          className="text-[15px] leading-[1.55] font-normal text-[#9a9a9a] max-w-[36ch] [text-wrap:pretty] mt-[14px]"
        >
          {tagline}
        </motion.p>

        {/* Social Icons Row */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduce ? 0 : 0.6,
            delay: reduce ? 0 : 0.49,
            ease: ease.out,
          }}
          className="mt-[28px]"
        >
          <SocialLinks tone="mobileHero" />
        </motion.div>
      </div>
    </section>
  );
};
