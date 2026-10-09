import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';

export const ShowcaseSection: React.FC = () => {
  const { showcase } = siteConfig;
  const [bannerError, setBannerError] = useState(false);
  const [tileErrors, setTileErrors] = useState<Record<number, boolean>>({});

  const bannerSrc = showcase.banner || '/assets/showcase/banner.png';
  const defaultTextLines = showcase.textLines || showcase.text.split('. ').map((s, i, arr) => (i < arr.length - 1 ? s + '.' : s));

  const gradientPlaceholders = [
    'linear-gradient(135deg, #1f1917 0%, #0d0b0a 100%)',
    'linear-gradient(135deg, #141d2b 0%, #080c14 100%)',
    'linear-gradient(135deg, #1c1c24 0%, #0b0b10 100%)',
    'linear-gradient(135deg, #17221e 0%, #090e0c 100%)',
  ];

  return (
    <section className="w-full pt-[96px] pb-16 sm:pb-24 bg-[#000000] text-white">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Small Label */}
        <Reveal>
          <p className="text-[14px] font-medium text-[#8a8a8a] mb-6 select-none">
            {showcase.label}
          </p>
        </Reveal>

        {/* Banner Image / Gradient Fallback */}
        <Reveal delay={0.1}>
          <div className="w-full aspect-[563/840] md:aspect-[1356/720] lg:aspect-[1704/720] rounded-[28px] overflow-hidden border border-white/12 relative bg-[#0b0b0b]">
            {!bannerError ? (
              <img
                src={bannerSrc}
                alt={showcase.title}
                className="w-full h-full object-cover"
                onError={() => setBannerError(true)}
              />
            ) : (
              <div
                className="w-full h-full flex items-center justify-center p-8 text-center"
                style={{
                  background: 'radial-gradient(ellipse at center, #1c1c24 0%, #0b0b0b 80%)',
                }}
              >
                <div className="max-w-md">
                  <span className="text-xs font-mono text-[#8a8a8a] uppercase tracking-widest block mb-2">
                    Showcase Feature
                  </span>
                  <h3 className="text-2xl font-semibold text-white mb-2">{showcase.title}</h3>
                </div>
              </div>
            )}
          </div>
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
            const hasError = tileErrors[i];
            const isClickable = siteConfig.features.caseStudies;
            const projectSlug = siteConfig.projects[i]?.slug || '';
            const tileLink = isClickable ? `/casestudies/${projectSlug}` : undefined;

            const TileWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
              if (tileLink) {
                return (
                  <Link
                    to={tileLink}
                    className="group block relative w-full aspect-[3/2] rounded-[20px] overflow-hidden border border-white/12 bg-[#0b0b0b] cursor-pointer"
                  >
                    {children}
                  </Link>
                );
              }
              return (
                <div className="relative w-full aspect-[3/2] rounded-[20px] overflow-hidden border border-white/12 bg-[#0b0b0b] cursor-default">
                  {children}
                </div>
              );
            };

            return (
              <Reveal key={i} delay={0.1 + i * 0.1}>
                <TileWrapper>
                  {!hasError ? (
                    <img
                      src={tileImage}
                      alt={tile.title}
                      className={`w-full h-full object-cover ${
                        isClickable ? 'transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]' : ''
                      }`}
                      onError={() => setTileErrors((prev) => ({ ...prev, [i]: true }))}
                    />
                  ) : (
                    <div
                      className={`w-full h-full flex flex-col justify-between p-6 ${
                        isClickable ? 'transition-transform duration-[600ms] ease-out group-hover:scale-[1.04]' : ''
                      }`}
                      style={{ background: gradientPlaceholders[i % gradientPlaceholders.length] }}
                    >
                      <span className="text-xs font-mono text-[#8a8a8a]">0{i + 1}</span>
                      {isClickable && (
                        <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-xs text-white">
                          ↗
                        </div>
                      )}
                    </div>
                  )}
                </TileWrapper>
              </Reveal>
            );
          })}
        </div>


      </div>
    </section>
  );
};
