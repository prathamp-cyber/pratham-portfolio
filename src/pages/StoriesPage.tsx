import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { siteConfig, type StoryChapter } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';

import { CTASection } from '../sections/CTASection';
import { Footer } from '../components/Footer';

const ChapterRow: React.FC<{ chapter: StoryChapter; index: number }> = ({ chapter, index }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <Reveal delay={index * 0.05}>
      <motion.div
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
          <span className="text-[14px] font-mono text-[#8a8a8a] block mb-2 select-none">
            {chapter.n}
          </span>
          <motion.h2
            variants={{
              idle: { color: '#6b6b6b' },
              focused: { color: '#ffffff' },
            }}
            transition={{ duration: 0.5 }}
            className="text-[clamp(26px,2.6vw,38px)] font-medium tracking-[-0.02em] leading-tight"
          >
            {chapter.title}
          </motion.h2>
        </div>

        {/* RIGHT Column */}
        <div className="lg:col-span-8">
          <motion.p
            variants={{
              idle: { color: '#8a8a8a' },
              focused: { color: '#c9c9c9' },
            }}
            transition={{ duration: 0.5 }}
            className="text-[22px] leading-[1.6] font-normal"
          >
            {chapter.text}
          </motion.p>

          {chapter.image && !imageError && (
            <div className="mt-8 aspect-[3/2] w-full rounded-[24px] overflow-hidden border border-white/12 bg-[#0b0b0b]">
              <motion.img
                initial={{ scale: 1.04 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                src={chapter.image}
                alt={chapter.title}
                className="w-full h-full object-cover"
                onError={() => setImageError(true)}
              />
            </div>
          )}
        </div>
      </motion.div>
    </Reveal>
  );
};

export const StoriesPage: React.FC = () => {
  const { stories } = siteConfig;

  useEffect(() => {
    document.title = 'Stories | Pratham Parmar';
  }, []);

  return (
    <main className="w-full bg-[#000000] text-white min-h-screen">
      {/* 1. Header / Intro Block */}
      <section className="w-full pt-[200px] pb-12 sm:pb-16 bg-[#000000] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          <Reveal>
            <p className="text-[14px] font-medium text-[#8a8a8a] mb-6 select-none">
              {stories.label}
            </p>
          </Reveal>

          <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden mb-6">
            <Reveal delay={0.1}>
              <h1 className="heading-section">
                {stories.title}
              </h1>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <p className="text-[#a8a8a8] text-[22px] leading-[1.5] max-w-[640px] font-normal">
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
          <div className="py-[120px] pb-[80px] border-t border-white/12">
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
