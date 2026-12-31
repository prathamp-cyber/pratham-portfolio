import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { GlowCard } from '../components/ui/GlowCard';
import { SectionLabel } from '../components/ui/SectionLabel';
import { SmartImage } from '../components/SmartImage';
import { TiltMedia } from '../components/ui/TiltMedia';
import { SkillsSection } from '../sections/SkillsSection';
import { CTASection } from '../sections/CTASection';
import { Footer } from '../components/Footer';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';
import { MailLink } from '../components/ui/MailLink';

const FactTextRoll: React.FC<{ text: string; disableRoll?: boolean }> = ({
  text,
  disableRoll = false,
}) => {
  if (disableRoll) {
    return <span className="inline-block select-none">{text}</span>;
  }

  return (
    <span className="relative inline-block overflow-hidden h-[1.2em] leading-[1.2]">
      <span className="flex flex-col transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1/2">
        <span>{text}</span>
        <span>{text}</span>
      </span>
    </span>
  );
};

const ScrollParagraphWord: React.FC<{
  word: string;
  isWhite: boolean;
  progress: MotionValue<number>;
  index: number;
  total: number;
}> = ({ word, isWhite, progress, index, total }) => {
  const n = Math.max(1, total);
  const rawStart = index / n;
  const start = Math.max(0, Math.min(1, rawStart));
  let end = Math.max(0, Math.min(1, start + 1.5 / n));
  if (end <= start) {
    end = Math.min(1, start + 0.001);
  }

  const opacity = useTransform(() => {
    const p = progress.get();
    const rangeSpan = end - start || 0.001;
    const t = Math.min(1, Math.max(0, (p - start) / rangeSpan));
    return 0.25 + 0.75 * t;
  });

  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.3em] ${isWhite ? 'text-white font-medium' : ''}`}
    >
      {word}
    </motion.span>
  );
};

export const AboutPage: React.FC = () => {
  const { about } = siteConfig;
  const { reduce, finePointer, isMobile } = useMotionPrefs();
  const disableRoll = reduce || !finePointer || isMobile;
  const paragraphRef = useRef<HTMLDivElement>(null);

  const portraitSources = [
    about.portrait || '/assets/about.jpg',
    '/assets/avatar.png',
    '/assets/pratham.png',
  ];

  useEffect(() => {
    document.title = 'About | Pratham Parmar';
  }, []);

  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.92', 'end 0.9'],
  });

  const statementLines = about.statement
    .split('. ')
    .map((s, i, arr) => (i < arr.length - 1 ? `${s}.` : s));

  return (
    <main className="w-full bg-[#000000] text-white min-h-screen">
      {/* 1. INTRO */}
      <section className="w-full pt-[180px] pb-16 sm:pb-24 bg-[#000000] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          <Reveal>
            <SectionLabel className="mb-6">
              {about.label}
            </SectionLabel>
          </Reveal>

          <div className="max-w-[1100px]">
            {statementLines.map((line, idx) => (
              <div key={idx} className="pb-[0.18em] -mb-[0.18em] overflow-hidden">
                <Reveal delay={0.1 + idx * 0.1}>
                  <h1 className="heading-section max-w-[1100px]">
                    {line}
                  </h1>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. TWO-COLUMN BLOCK */}
      <section className="w-full py-16 sm:py-24 bg-[#000000] text-white border-t border-white/12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* LEFT: Sticky Portrait Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-[120px] relative">
              <div
                aria-hidden="true"
                style={{
                  background: 'radial-gradient(circle, rgba(255, 45, 61, 0.12) 0%, transparent 70%)',
                  filter: 'blur(60px)',
                }}
                className="about-portrait-blob pointer-events-none absolute -inset-6 rounded-full z-0"
              />
              <div className="relative z-10">
                <Reveal>
                  <TiltMedia>
                    <div className="relative rounded-[28px]">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 left-0 w-[56px] h-[56px] rounded-tl-[28px] border-t border-l border-[rgba(255,45,61,0.55)] z-20"
                      />
                      <SmartImage
                        src={portraitSources[0]}
                        fallbackSources={portraitSources.slice(1)}
                        alt="Pratham Parmar"
                        ratio="4/5"
                        radius="28px"
                        placeholderTitle="Pratham Parmar"
                      />
                    </div>
                  </TiltMedia>
                </Reveal>
              </div>
            </div>

            {/* RIGHT: Paragraphs + Direct Link to Work */}
            <div className="lg:col-span-7 space-y-[28px] text-[22px] leading-[1.55] text-white">
              <div ref={paragraphRef} className="space-y-[28px]">
                {about.paragraphs.map((p, pIdx) => {
                  if (reduce) {
                    return (
                      <p key={pIdx} className="block">
                        {p}
                      </p>
                    );
                  }

                  const words = p.split(' ');
                  const totalWords = words.length;

                  return (
                    <div key={pIdx} className="block">
                      {words.map((word, wIdx) => {
                        const isWhite = pIdx === 0 && wIdx < 3;

                        return (
                          <ScrollParagraphWord
                            key={wIdx}
                            word={word}
                            isWhite={isWhite}
                            progress={scrollYProgress}
                            index={wIdx}
                            total={totalWords}
                          />
                        );
                      })}
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Magnetic>
                  <Link
                    to="/work"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[15px] font-medium bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer"
                  >
                    <MagneticInner className="inline-flex items-center gap-2">
                      <span>Explore Work</span>
                      <span aria-hidden="true">→</span>
                    </MagneticInner>
                  </Link>
                </Magnetic>
                {siteConfig.features.stories && (
                  <Magnetic>
                    <Link
                      to="/stories"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[15px] font-medium text-white border border-white/20 hover:border-[var(--red-500)] transition-colors cursor-pointer"
                    >
                      <MagneticInner>Read My Story</MagneticInner>
                    </Link>
                  </Magnetic>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FACTS LIST */}
      <section className="cv-section w-full py-16 sm:py-24 bg-[#000000] text-white border-t border-white/12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          <div className="divide-y divide-white/12">
            {about.facts.map((fact, idx) => (
              <Reveal key={idx} delay={idx * 0.08}>
                <div className="group relative py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-[16px] text-[#8a8a8a] font-normal">
                    {fact.label}
                  </span>

                  {fact.href?.startsWith('mailto:') ? (
                    <MailLink variant="inline" className="sm:justify-end" />
                  ) : fact.href ? (
                    <a
                      href={fact.href}
                      className="text-[22px] sm:text-[24px] font-medium text-white hover:text-neutral-300 active:text-[var(--red-400)] transition-colors sm:text-right cursor-pointer select-none"
                    >
                      <FactTextRoll text={fact.value} disableRoll={disableRoll} />
                    </a>
                  ) : (
                    <span className="text-[22px] sm:text-[24px] font-medium text-white sm:text-right">
                      {fact.value}
                    </span>
                  )}

                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-0 right-0 bottom-0 h-px bg-[var(--red-500)] origin-left scale-x-0 group-hover:scale-x-100 ${
                      reduce
                        ? 'transition-none'
                        : 'transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]'
                    }`}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW I WORK */}
      <section className="cv-section w-full py-16 sm:py-24 bg-[#000000] text-white border-t border-white/12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden mb-16">
            <Reveal>
              <h2 className="heading-section">
                {about.principles.title}
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {about.principles.items.map((principle, idx) => (
              <Reveal key={idx} delay={idx * 0.08}>
                <GlowCard className="group bg-[#0b0b0b] border border-white/12 rounded-[24px] p-8 min-h-[260px] flex flex-col justify-between h-full">
                  <span className="relative z-[1] text-[14px] font-medium text-[#8a8a8a] group-hover:text-[var(--red-400)] transition-colors duration-300">
                    0{idx + 1}
                  </span>
                  <div className="relative z-[1] mt-8">
                    <h3 className="text-[24px] font-medium text-white mb-2 leading-snug">
                      {principle.title}
                    </h3>
                    <p className="text-[16px] text-[#8a8a8a] leading-[1.5]">
                      {principle.text}
                    </p>
                  </div>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BEYOND THE CODE */}
      <section className="cv-section w-full py-16 sm:py-24 bg-[#000000] text-white border-t border-white/12">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          <Reveal>
            <div className="relative overflow-hidden bg-[#0b0b0b] border border-white/12 rounded-[28px] p-8 sm:p-[48px]">
              <span
                aria-hidden="true"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(255, 45, 61, 0.5) 50%, transparent 100%)',
                }}
                className="pointer-events-none absolute top-0 inset-x-8 h-px"
              />
              <h2 className="text-[32px] sm:text-[40px] font-semibold text-white tracking-tight mb-4">
                {about.beyond.title}
              </h2>
              <p className="text-[#8a8a8a] text-[20px] leading-[1.5] max-w-[720px] font-normal">
                {about.beyond.text}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. SKILLS */}
      <SkillsSection />

      {/* 7. FOOTER CTA */}
      <CTASection />

      {/* FOOTER */}
      <Footer />
    </main>
  );
};

export default AboutPage;
