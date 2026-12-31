import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type Variants } from 'framer-motion';
import { siteConfig } from '../../data/siteConfig';
import { SocialLinks } from '../SocialLinks';
import { useMotionPrefs } from '../../context/MotionPrefsContext';
import { ease } from '../../lib/motion';

export const HeroDesktop: React.FC = () => {
  const { headline, greeting, role, tagline, heroImage } = siteConfig;
  const { reduce } = useMotionPrefs();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const textOpacity = useTransform(() => {
    if (reduce) return 1;
    const p = Math.min(1, Math.max(0, scrollYProgress.get() / 0.45));
    return 1 - p;
  });

  const textY = useTransform(() => {
    if (reduce) return 0;
    const p = Math.min(1, Math.max(0, scrollYProgress.get() / 0.45));
    return -60 * p;
  });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const lineVariants: Variants = {
    hidden: { y: '100%' },
    visible: {
      y: 0,
      transition: {
        duration: 0.8,
        ease: ease.out,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: ease.out,
      },
    },
  };

  const imageVariants: Variants = {
    hidden: { opacity: 0, scale: 1.03 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: ease.out,
        delay: 0.1,
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[100vh] min-h-[100svh] h-[100vh] lg:h-[100svh] bg-[#000000] flex flex-col justify-between overflow-hidden pt-[130px] pb-[48px]"
    >
      {/* Background red radial glow layer (isolated from text so mask never affects text) */}
      <div
        aria-hidden="true"
        className="hero-glow absolute inset-0 pointer-events-none z-0"
      />

      {/* Faint red rim glow behind the face */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(40% 40% at 78% 38%, rgba(255, 45, 61, 0.08), transparent 70%)',
        }}
      />

      {/* Hero Content Container */}
      <div className="relative z-20 w-full max-w-[1920px] mx-auto h-full min-h-full flex flex-col justify-center px-10 lg:pl-[14vw] lg:pr-12 pointer-events-auto">
        {/* Main Text Content (Scroll-driven Fade & Move Up) */}
        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="flex flex-col justify-center flex-1 max-w-[720px]"
        >
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col"
          >
            {/* 3-Line Stacked Headline */}
            <div className="flex flex-col tracking-[-0.04em]">
              {headline.map((line, index) => (
                <div key={index} className="overflow-hidden leading-[1.15] pb-[0.18em] -mb-[0.18em]">
                  <motion.h1
                    variants={lineVariants}
                    className="heading-section select-none font-sans"
                  >
                    {line}
                  </motion.h1>
                </div>
              ))}
            </div>

            {/* Greeting & Role */}
            <motion.div variants={itemVariants} className="mt-[44px] space-y-1">
              <p className="text-white font-normal text-[clamp(20px,1.5vw,25px)] leading-[1.3] tracking-[-0.01em]">
                {greeting}
              </p>
              <p className="text-white font-normal text-[clamp(20px,1.5vw,25px)] leading-[1.3] tracking-[-0.01em]">
                {role}
              </p>
            </motion.div>

            {/* Tagline Paragraph */}
            <motion.p
              variants={itemVariants}
              className="text-[#8f8f8f] font-normal text-[clamp(15px,1.05vw,17px)] leading-[1.5] max-w-[440px] mt-[14px] [text-wrap:pretty]"
            >
              {tagline}
            </motion.p>

            {/* Social Icons Row */}
            <motion.div variants={itemVariants} className="mt-[40px]">
              <SocialLinks />
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Hero Image Layer (Desktop >= 1024px) */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          className="absolute right-0 top-0 h-[100svh] w-auto pointer-events-none z-0 hidden lg:block overflow-hidden"
        >
          <div className="relative h-full w-auto hero-portrait-mask">
            <img
              src={heroImage.src}
              alt={heroImage.alt}
              className="hero-portrait-image select-none pointer-events-none hero-portrait-filter"
              loading="eager"
            />
          </div>
        </motion.div>

        {/* Tablet Image Variant (768px to 1023px) */}
        <motion.div
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          className="lg:hidden absolute right-0 bottom-0 top-0 w-full h-full pointer-events-none z-0 opacity-20 overflow-hidden"
        >
          <div className="relative w-full h-full hero-portrait-mask">
            <img
              src={heroImage.src}
              alt={heroImage.alt}
              className="w-full h-full object-cover object-top hero-portrait-image-mobile hero-portrait-filter select-none"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
