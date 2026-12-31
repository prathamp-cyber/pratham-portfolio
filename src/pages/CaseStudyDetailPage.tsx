import React, { useEffect, useRef } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { ProjectPreview } from '../components/ProjectPreview';
import { TiltMedia } from '../components/ui/TiltMedia';
import { useScrollVelocityTilt } from '../hooks/useScrollVelocityTilt';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';
import { CTASection } from '../sections/CTASection';
import { Footer } from '../components/Footer';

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
      document.title = `${project.title} | Case Study — Pratham Parmar`;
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

  const coverY = useTransform(() => {
    if (reduce) return 0;
    const p = Math.min(1, Math.max(0, coverProgress.get()));
    return -18 + 36 * p;
  });

  if (!project) {
    return <Navigate to="/casestudies" replace />;
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextIndex = (currentIndex + 1) % projects.length;
  const nextProject = projects[nextIndex];

  const overviewText = project?.overview || project?.summary || '';
  const overviewWords = overviewText.split(' ').filter(Boolean);
  const totalOverviewWords = overviewWords.length;

  const metaItems = [
    { label: 'Client', value: project.client || project.title },
    { label: 'Role', value: project.role },
    { label: 'Category', value: project.category || project.tag },
    { label: 'Platform', value: project.platform },
  ].filter((item) => Boolean(item.value));

  return (
    <main className="w-full bg-[#000000] text-white min-h-screen">
      {/* 1. Header / Intro Block */}
      <section className="w-full pt-[170px] pb-12 bg-[#000000] text-white">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
          <Reveal>
            <Link
              to="/work"
              className="group inline-flex items-center gap-2 text-[16px] font-medium text-[#8a8a8a] hover:text-white transition-colors mb-8 select-none"
            >
              <span className="inline-block transition-transform duration-300 group-hover:-translate-x-1.5">
                ←
              </span>
              <span>Back to work</span>
            </Link>
          </Reveal>

          <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden mb-6">
            <Reveal delay={0.1}>
              <h1 className="heading-section max-w-[1100px]">
                {project.title}
              </h1>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <p className="text-[#8a8a8a] text-[22px] leading-[1.5] max-w-[760px] font-normal mb-12">
              {project.summary}
            </p>
          </Reveal>

          {/* Meta Row */}
          <Reveal delay={0.3}>
            <div className="py-7 border-y border-white/12 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8 items-center mb-14">
              {metaItems.map((item, idx) => (
                <div key={idx}>
                  <span className="block text-[#8a8a8a] text-[14px] font-normal mb-1">
                    {item.label}
                  </span>
                  <span className="block text-white text-[17px] font-medium">
                    {item.value}
                  </span>
                </div>
              ))}

              <div className="col-span-2 md:col-span-4 lg:col-span-1 lg:justify-self-end">
                {project.liveUrl ? (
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
                ) : (
                  <span className="inline-flex items-center px-5 py-2.5 rounded-full border border-white/15 text-[#8a8a8a] text-[14px] font-medium select-none">
                    Client Hosted Deployment
                  </span>
                )}
              </div>
            </div>
          </Reveal>

          {/* 2. Cover Preview */}
          <div
            ref={coverRef}
            className="w-full aspect-[16/10] md:aspect-[16/8] rounded-[28px] overflow-hidden border border-white/12 relative bg-[#0b0b0b] mb-20 sm:mb-24"
          >
            <Reveal className="w-full h-full">
              <motion.div style={reduce ? undefined : { y: coverY }} className="w-full h-full">
                <TiltMedia tilt={tilt} className="w-full h-full">
                  <ProjectPreview
                    src={project.cover || project.image}
                    alt={project.title}
                    ratio="aspect-auto"
                    radius="28px"
                    gradientIndex={currentIndex}
                    priority={true}
                  />
                </TiltMedia>
              </motion.div>
            </Reveal>
          </div>

          {/* 3. Project Overview (What the client needed) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-14 sm:py-20 border-t border-white/12">
            <div className="lg:col-span-4">
              <Reveal>
                <span className="text-[#8a8a8a] text-[16px] font-medium sticky top-[120px] block">
                  Project overview
                </span>
              </Reveal>
            </div>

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

          {/* 4. My Role & Contribution + Tech Stack */}
          <div className="cv-section grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-14 sm:py-20 border-t border-white/12">
            <div className="lg:col-span-4">
              <Reveal>
                <span className="text-[#8a8a8a] text-[16px] font-medium block">
                  My role & contribution
                </span>
              </Reveal>
            </div>

            <div className="lg:col-span-8 space-y-8">
              {project.roleContribution && (
                <Reveal>
                  <p className="text-[20px] leading-[1.6] text-[#d6d6d6] font-normal">
                    {project.roleContribution}
                  </p>
                </Reveal>
              )}

              {(project.stack ?? []).length > 0 && (
                <Reveal delay={0.1}>
                  <div>
                    <span className="text-[14px] text-[#8a8a8a] block mb-3">
                      Tech stack
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {(project.stack ?? []).map((tech) => (
                        <span
                          key={tech}
                          className="px-4 py-2 rounded-full text-[14px] font-medium bg-[#0b0b0b] border border-white/15 text-white"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}
            </div>
          </div>

          {/* 5. Key Features Built */}
          {(project.highlights ?? []).length > 0 && (
            <div className="cv-section py-14 sm:py-20 border-t border-white/12">
              <Reveal>
                <h2 className="text-[clamp(30px,3vw,44px)] font-semibold text-white tracking-tight mb-10">
                  Key features built
                </h2>
              </Reveal>

              <div className="divide-y divide-white/12 border-t border-white/12">
                {(project.highlights ?? []).map((highlight, idx) => (
                  <Reveal key={idx} delay={idx * 0.06}>
                    <div className="py-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-10">
                      <span className="text-[15px] text-[#8a8a8a] font-mono select-none shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-[21px] font-medium text-white leading-snug">
                        {highlight}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          {/* 6. Challenges & How I Solved Them */}
          {(project.challenges ?? []).length > 0 && (
            <div className="cv-section py-14 sm:py-20 border-t border-white/12">
              <Reveal>
                <h2 className="text-[clamp(30px,3vw,44px)] font-semibold text-white tracking-tight mb-10">
                  Challenges & solutions
                </h2>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(project.challenges ?? []).map((item, idx) => (
                  <Reveal key={idx} delay={idx * 0.08}>
                    <div className="bg-[#0b0b0b] border border-white/12 rounded-[24px] p-7 sm:p-8 h-full flex flex-col justify-between gap-6">
                      <div>
                        <span className="text-[13px] font-mono text-[#8a8a8a] block mb-3">
                          Challenge 0{idx + 1}
                        </span>
                        <h3 className="text-[20px] font-medium text-white leading-snug">
                          {item.challenge}
                        </h3>
                      </div>
                      <div className="pt-5 border-t border-white/10">
                        <span className="text-[13px] font-medium text-[#8a8a8a] block mb-2">
                          How it was solved
                        </span>
                        <p className="text-[16px] text-[#b5b5b5] leading-[1.55]">
                          {item.solution}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          {/* 7. Outcome */}
          {project.outcome && (
            <div className="cv-section py-14 sm:py-20 border-t border-white/12">
              <Reveal>
                <div className="bg-[#0b0b0b] border border-white/12 rounded-[28px] p-8 sm:p-10">
                  <span className="text-[14px] font-medium text-[#8a8a8a] block mb-3">
                    Outcome
                  </span>
                  <p className="text-[22px] sm:text-[26px] font-medium text-white leading-[1.45] max-w-[820px]">
                    {project.outcome}
                  </p>
                </div>
              </Reveal>
            </div>
          )}

          {/* 8. Next Project Block */}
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
                    <div className="w-[64px] h-[64px] rounded-full border border-white/15 flex items-center justify-center shrink-0 group-hover:bg-[var(--red-500)] group-hover:border-[var(--red-500)] transition-all duration-450">
                      <MagneticInner>
                        <span className="text-2xl text-white group-hover:text-white group-hover:-rotate-45 transition-all duration-450">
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
