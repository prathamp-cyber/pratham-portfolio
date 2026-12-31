import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { siteConfig, type StoryChapter } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { SectionLabel } from '../components/ui/SectionLabel';
import { SmartImage } from '../components/SmartImage';
import { TiltMedia } from '../components/ui/TiltMedia';
import { LiquidHeart } from '../components/ui/LiquidHeart';
import { ease } from '../lib/motion';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { useLenis } from '../context/LenisContext';
import { CTASection } from '../sections/CTASection';
import { Footer } from '../components/Footer';

const ChapterRow: React.FC<{ chapter: StoryChapter; index: number }> = ({ chapter, index }) => {
  const { reduce } = useMotionPrefs();

  return (
    <Reveal delay={index * 0.05}>
      <motion.div
        id={`chapter-${chapter.n}`}
        initial="idle"
        whileInView="focused"
        viewport={{ margin: '-30% 0px -30% 0px' }}
        variants={{
          idle: {},
          focused: {},
        }}
        className="py-[64px] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
      >
        {/* LEFT Column (Sticky on Desktop) */}
        <div className="lg:col-span-4 lg:sticky lg:top-[120px] lg:self-start">
          <motion.span
            variants={{
              idle: { color: '#b5b5b5' },
              focused: { color: 'var(--red-400)' },
            }}
            transition={{ duration: reduce ? 0.2 : 0.5, ease: ease.out }}
            className="text-[14px] font-mono block mb-2 select-none"
          >
            {chapter.n}
          </motion.span>
          <motion.h2
            variants={{
              idle: { color: '#e5e5e5' },
              focused: { color: '#ffffff' },
            }}
            transition={{ duration: reduce ? 0.2 : 0.5, ease: ease.out }}
            className="text-[clamp(26px,2.6vw,38px)] font-medium tracking-[-0.02em] leading-tight"
          >
            {chapter.title}
          </motion.h2>
        </div>

        {/* RIGHT Column */}
        <div className="lg:col-span-8">
          <motion.p
            variants={{
              idle: { color: '#d4d4d4' },
              focused: { color: '#f5f5f5' },
            }}
            transition={{ duration: reduce ? 0.2 : 0.5, ease: ease.out }}
            className="text-[22px] leading-[1.6] font-normal"
          >
            {chapter.text}
          </motion.p>

          <div className="mt-5">
            <LiquidHeart
              storageKey={`like-story-${chapter.n}`}
              showMicrocopy={false}
              label={`Like chapter ${chapter.n}: ${chapter.title}`}
            />
          </div>

          {chapter.image && (
            <div className="mt-8">
              <TiltMedia>
                <SmartImage
                  src={chapter.image}
                  alt={chapter.title}
                  ratio="3/2"
                  radius="24px"
                  gradientIndex={index}
                />
              </TiltMedia>
            </div>
          )}
        </div>
      </motion.div>
    </Reveal>
  );
};

export const StoriesPage: React.FC = () => {
  const { stories } = siteConfig;
  const { hash } = useLocation();
  const lenis = useLenis();
  const { reduce } = useMotionPrefs();

  useEffect(() => {
    document.title = 'Stories | Pratham Parmar';
  }, []);

  // Scroll to #chapter-{n} anchor with 120px offset when hash exists
  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    if (!id) return;

    const timer = window.setTimeout(() => {
      const targetEl = document.getElementById(id);
      if (!targetEl) return;

      if (lenis) {
        lenis.scrollTo(targetEl, { offset: -120, force: true });
      } else {
        const top = targetEl.getBoundingClientRect().top + window.scrollY - 120;
        window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
      }
    }, 80);

    return () => window.clearTimeout(timer);
  }, [hash, lenis, reduce]);

  return (
    <main className="w-full bg-[#000000] text-white min-h-screen">
      {/* 1. Header / Intro Block */}
      <section className="w-full pt-[200px] pb-12 sm:pb-16 bg-[#000000] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          <Reveal>
            <SectionLabel className="mb-6">
              {stories.label}
            </SectionLabel>
          </Reveal>

          <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden mb-6">
            <Reveal delay={0.1}>
              <h1 className="heading-section">
                {stories.title}
              </h1>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <p className="text-[#d6d6d6] text-[22px] leading-[1.5] max-w-[640px] font-normal">
              {stories.intro}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 2. Chapters Section */}
      <section className="w-full bg-[#000000] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          <div className="divide-y divide-white/12 border-t border-white/12">
            {stories.chapters.map((chapter, idx) => (
              <ChapterRow key={chapter.n} chapter={chapter} index={idx} />
            ))}
          </div>

          {/* 3. Closing Section */}
          <div className="cv-section py-[120px] pb-[80px] border-t border-white/12">
            <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden">
              <Reveal>
                <h2 className="text-[clamp(32px,4vw,56px)] font-semibold tracking-[-0.03em] text-white leading-tight">
                  {stories.closing}
                </h2>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Footer CTA & Footer */}
      <CTASection />
      <Footer />
    </main>
  );
};

export default StoriesPage;
