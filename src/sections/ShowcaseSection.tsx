import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';
import { TiltMedia } from '../components/ui/TiltMedia';
import { useScrollVelocityTilt } from '../hooks/useScrollVelocityTilt';

export const ShowcaseSection: React.FC = () => {
  const { showcase } = siteConfig;
  const tilt = useScrollVelocityTilt({ max: 2.5 });

  const bannerSrc = showcase.banner || '/assets/showcase/banner.png';
  const defaultTextLines =
    showcase.textLines ||
    showcase.text.split('. ').map((s, i, arr) => (i < arr.length - 1 ? s + '.' : s));

  return (
    <section className="cv-section w-full pt-[96px] pb-16 sm:pb-24 bg-[#000000] text-white">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Small Label */}
        <Reveal>
          <p className="text-[14px] font-medium text-[#8a8a8a] mb-6 select-none">
            {showcase.label}
          </p>
        </Reveal>

        {/* Banner Image / Gradient Fallback */}
        <Reveal delay={0.1}>
          <TiltMedia tilt={tilt}>
            <SmartImage
              src={bannerSrc}
              alt={showcase.title}
              ratio="aspect-[563/840] md:aspect-[1356/720] lg:aspect-[1704/720]"
              radius="28px"
              placeholderTitle={showcase.title}
            />
          </TiltMedia>
        </Reveal>

        {/* Text Block & Link below banner */}
        <div className="mt-10 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            {/* Title with descender padding */}
            <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden">
              <Reveal delay={0.15}>
                <h2 className="heading-section">
                  {showcase.title}
                </h2>
              </Reveal>
            </div>

            {/* Paragraph with fixed line breaks */}
            <Reveal delay={0.2}>
              <div className="text-[#8a8a8a] text-[18px] leading-[1.5] mt-4 space-y-1">
                {defaultTextLines.map((line, idx) => (
                  <p key={idx} className="block">
                    {line}
                  </p>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Link with arrow translate on hover (Hidden when features.caseStudies is false) */}
          {siteConfig.features.caseStudies && (
            <Reveal delay={0.25}>
              <Link
                to={showcase.linkUrl || '/casestudies'}
                className="group inline-flex items-center gap-2 text-[16px] font-medium text-white hover:text-neutral-300 transition-colors shrink-0 cursor-pointer select-none"
              >
                <span>{showcase.linkLabel}</span>
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </Link>
            </Reveal>
          )}
        </div>

        {/* 4 Tiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {showcase.tiles.map((tile, i) => {
            const tileImage = tile.image || `/assets/showcase/tile-${i + 1}.png`;
            const isClickable = siteConfig.features.caseStudies;
            const projectSlug = siteConfig.projects[i]?.slug || '';
            const tileLink = isClickable ? `/casestudies/${projectSlug}` : undefined;

            const media = (
              <TiltMedia tilt={tilt}>
                <SmartImage
                  src={tileImage}
                  alt={tile.title}
                  ratio="3/2"
                  radius="20px"
                  gradientIndex={i}
                  hoverZoom={isClickable}
                  placeholderTitle={`0${i + 1}`}
                />
              </TiltMedia>
            );

            return (
              <Reveal key={i} delay={0.1 + i * 0.1}>
                {tileLink ? (
                  <Link to={tileLink} className="group block cursor-pointer">
                    {media}
                  </Link>
                ) : (
                  <div className="cursor-default">{media}</div>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
