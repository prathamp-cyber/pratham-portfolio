import React, { useEffect, useRef } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';
import { TiltMedia } from '../components/ui/TiltMedia';
import { useScrollVelocityTilt } from '../hooks/useScrollVelocityTilt';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';
import { CTASection } from '../sections/CTASection';
import { Footer } from '../components/Footer';

// Word-by-word scroll opacity component (safe function form useTransform)
const ScrollParagraphWord: React.FC<{
  word: string;
  isWhite?: boolean;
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

// Text-Roll effect for next case study title
const DetailTextRoll: React.FC<{ text: string }> = ({ text }) => {
  return (
    <span className="relative inline-block overflow-hidden h-[1.18em] leading-[1.18] select-none">
      <span className="flex flex-col transition-transform duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1/2">
        <span>{text}</span>
        <span>{text}</span>
      </span>
    </span>
  );
};

export const CaseStudyDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { projects } = siteConfig;
  const { reduce } = useMotionPrefs();
  const tilt = useScrollVelocityTilt({ max: 2.5 });

  const project = projects.find((p) => p.slug === slug);
  const overviewRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} | Pratham Parmar`;
    }
  }, [project]);

  const { scrollYProgress: overviewProgress } = useScroll({
    target: overviewRef,
    offset: ['start 0.9', 'end 0.3'],
  });

  const { scrollYProgress: coverProgress } = useScroll({
    target: coverRef,
    offset: ['start end', 'end start'],
  });

  // Parallax translate for cover image (-24px to +24px), disabled when reduce is true
  const coverY = useTransform(() => {
    if (reduce) return 0;
    const p = Math.min(1, Math.max(0, coverProgress.get()));
    return -24 + 48 * p;
  });

  if (!project) {
    return <Navigate to="/casestudies" replace />;
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextIndex = (currentIndex + 1) % projects.length;
  const nextProject = projects[nextIndex];

  const overviewWords = project.overview.split(' ');
  const totalOverviewWords = overviewWords.length;

  // Build meta items array with non-empty fields only
  const metaItems = [
    { label: 'Client', value: project.client },
    { label: 'Role', value: project.role },
    { label: 'Year', value: project.year },
    { label: 'Platform', value: project.platform },
    { label: 'Stack', value: project.stack?.join(', ') },
  ].filter((item) => Boolean(item.value));

  return (
    <main className="w-full bg-[#000000] text-white min-h-screen">
      {/* 1. Header / Intro Block */}
      <section className="w-full pt-[180px] pb-12 bg-[#000000] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          {/* Back to Case Studies Link */}
          <Reveal>
            <Link
              to="/casestudies"
              className="group inline-flex items-center gap-2 text-[16px] font-medium text-[#8a8a8a] hover:text-white transition-colors mb-8 select-none"
            >
              <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1.5">
                ←
              </span>
              <span>Back to case studies</span>
            </Link>
          </Reveal>

          {/* Title with descender padding wrapper */}
          <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden mb-6">
            <Reveal delay={0.1}>
              <h1 className="heading-section max-w-[1100px]">
                {project.title}
              </h1>
            </Reveal>
          </div>

          {/* Summary */}
          <Reveal delay={0.2}>
            <p className="text-[#8a8a8a] text-[22px] leading-[1.5] max-w-[720px] font-normal mb-12">
              {project.summary}
            </p>
          </Reveal>

          {/* Meta Row */}
          <Reveal delay={0.3}>
            <div className="py-7 border-y border-white/12 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8 items-center mb-16">
              {metaItems.map((item, idx) => (
                <div key={idx}>
                  <span className="block text-[#8a8a8a] text-[14px] font-normal mb-1">
                    {item.label}
                  </span>
                  <span className="block text-white text-[18px] font-medium">
                    {item.value}
                  </span>
                </div>
              ))}

              {/* Live Site Link Pill Button if available */}
              {project.liveUrl && (
                <div className="col-span-2 md:col-span-4 lg:col-span-1 lg:justify-self-end">
                  <Magnetic>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-[15px] font-medium hover:bg-neutral-200 transition-colors select-none"
                    >
                      <MagneticInner className="inline-flex items-center gap-2">
                        <span>Visit live site</span>
                        <svg
                          viewBox="0 0 24 24"
                          width="18"
                          height="18"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        >
                          <path d="M7 17L17 7M17 7H7M17 7V17" />
                        </svg>
                      </MagneticInner>
                    </a>
                  </Magnetic>
                </div>
              )}
            </div>
          </Reveal>

          {/* 2. Banner Cover with subtle parallax and velocity tilt */}
          <div
            ref={coverRef}
            className="w-full aspect-[4/3] md:aspect-[1704/720] rounded-[28px] overflow-hidden border border-white/12 relative bg-[#0b0b0b] mb-20 sm:mb-28"
          >
            <Reveal>
              <motion.div style={reduce ? undefined : { y: coverY }} className="w-full h-full">
                <TiltMedia tilt={tilt}>
                  <SmartImage
                    src={project.cover}
                    alt={project.title}
                    ratio="aspect-[4/3] md:aspect-[1704/720]"
                    radius="28px"
                    gradientIndex={0}
                    containerClassName="!border-0"
                  />
                </TiltMedia>
              </motion.div>
            </Reveal>
          </div>

          {/* 3. Overview Content Block: 2 Columns on Desktop (4 / 8) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-16 sm:py-24 border-t border-white/12">
            {/* Left Sticky Label */}
            <div className="lg:col-span-4">
              <Reveal>
                <span className="text-[#8a8a8a] text-[16px] font-medium sticky top-[120px] block">
                  Overview
                </span>
              </Reveal>
            </div>

            {/* Right Overview Paragraph with scroll-linked word reveal */}
            <div className="lg:col-span-8">
              <div ref={overviewRef} className="text-[22px] leading-[1.55] text-[#a8a8a8]">
                {reduce
                  ? project.overview
                  : overviewWords.map((word, wIdx) => (
                      <ScrollParagraphWord
                        key={wIdx}
                        word={word}
                        isWhite={wIdx < 3}
                        progress={overviewProgress}
                        index={wIdx}
                        total={totalOverviewWords}
                      />
                    ))}
              </div>
            </div>
          </div>

          {/* 4. Highlights Section: What we built */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="cv-section py-16 sm:py-24 border-t border-white/12">
              <Reveal>
                <h2 className="text-[clamp(32px,3.2vw,48px)] font-semibold text-white tracking-tight mb-12">
                  What we built
                </h2>
              </Reveal>

              <div className="divide-y divide-white/12 border-t border-white/12">
                {project.highlights.map((highlight, idx) => (
                  <Reveal key={idx} delay={idx * 0.08}>
                    <div className="py-7 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10">
                      <span className="text-[16px] text-[#8a8a8a] font-mono select-none shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-[24px] font-medium text-white leading-snug">
                        {highlight}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          {/* 5. Gallery Section: Render only if non-empty */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="cv-section py-16 sm:py-24 border-t border-white/12 space-y-6">
              {/* First image full width aspect 16/9 */}
              {project.gallery[0] && (
                <Reveal>
                  <TiltMedia tilt={tilt}>
                    <SmartImage
                      src={project.gallery[0]}
                      alt={`${project.title} gallery preview 1`}
                      ratio="16/9"
                      radius="24px"
                      gradientIndex={1}
                    />
                  </TiltMedia>
                </Reveal>
              )}

              {/* Remaining images 2-column grid aspect 3/2 */}
              {project.gallery.length > 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.gallery.slice(1).map((imgSrc, gIdx) => (
                    <Reveal key={gIdx} delay={0.1 + gIdx * 0.1}>
                      <TiltMedia tilt={tilt}>
                        <SmartImage
                          src={imgSrc}
                          alt={`${project.title} gallery preview ${gIdx + 2}`}
                          ratio="3/2"
                          radius="24px"
                          gradientIndex={gIdx + 2}
                        />
                      </TiltMedia>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 6. Next Project Block */}
          <div className="cv-section py-[80px] border-t border-white/12">
            <Reveal>
              <Link
                to={`/casestudies/${nextProject.slug}`}
                className="group block cursor-pointer"
              >
                <span className="text-[#8a8a8a] text-[14px] font-medium block mb-4 select-none">
                  Next case study
                </span>
                <div className="flex items-center justify-between gap-6">
                  <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden">
                    <h2 className="heading-section">
                      <DetailTextRoll text={nextProject.title} />
                    </h2>
                  </div>

                  <Magnetic>
                    <div className="w-[64px] h-[64px] rounded-full border border-white/15 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:border-white transition-all duration-450">
                      <MagneticInner>
                        <span className="text-2xl text-white group-hover:text-black group-hover:-rotate-45 transition-all duration-450">
                          →
                        </span>
                      </MagneticInner>
                    </div>
                  </Magnetic>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Footer CTA & Footer */}
      <CTASection />
      <Footer />
    </main>
  );
};

export default CaseStudyDetailPage;
