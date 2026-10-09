import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';

export const TestimonialsSection: React.FC = () => {
  const { testimonials } = siteConfig;

  // Render ONLY if enabled and items exist
  if (!testimonials.enabled || !testimonials.items || testimonials.items.length === 0) {
    return null;
  }

  const items = testimonials.items;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [avatarErrors, setAvatarErrors] = useState<Record<number, boolean>>({});

  // Clone items 3x for smooth infinite looping
  const extendedItems = [...items, ...items, ...items];
  const cardWidth = 464; // 440px card + 24px gap

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? extendedItems.length - items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= extendedItems.length - items.length ? 0 : prev + 1));
  };

  const avatarGradients = [
    'linear-gradient(135deg, #eab308 0%, #ca8a04 100%)',
    'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
  ];

  // Split heading into 3 balanced lines if not explicit
  const headingLines = testimonials.heading.includes('\n')
    ? testimonials.heading.split('\n')
    : testimonials.heading.split(', ').length >= 3
    ? testimonials.heading.split(', ')
    : [testimonials.heading, '', ''];

  return (
    <section className="w-full py-16 sm:py-24 bg-[#000000] text-white border-t border-white/12 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* 3-Line Heading with Descender Mask Padding */}
        <div className="max-w-[900px] mb-16">
          {headingLines.filter(Boolean).map((line, idx) => (
            <div key={idx} className="pb-[0.18em] -mb-[0.18em] overflow-hidden">
              <Reveal delay={idx * 0.1}>
                <h2 className="heading-section">
                  {line}
                </h2>
              </Reveal>
            </div>
          ))}
        </div>

        {/* Carousel Container */}
        <div className="overflow-hidden">
          <motion.div
            drag="x"
            dragConstraints={{ left: -cardWidth * (extendedItems.length - 1), right: 0 }}
            animate={{ x: -currentIndex * cardWidth }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex gap-6 cursor-grab active:cursor-grabbing"
          >
            {extendedItems.map((item, idx) => {
              const originalIndex = idx % items.length;
              const hasAvatarError = avatarErrors[idx];

              return (
                <div
                  key={idx}
                  className="w-[85vw] sm:w-[440px] shrink-0 bg-[#0b0b0b] border border-white/12 rounded-[28px] p-9 flex flex-col justify-between select-none"
                >
                  <div>
                    {/* One-Word Tag (20px weight 600) */}
                    <h3 className="text-[20px] font-semibold text-white mb-4">
                      {item.tag}
                    </h3>
                    {/* Quote (18px, line-height 1.55, muted #b5b5b5) */}
                    <p className="text-[18px] leading-[1.55] text-[#b5b5b5] font-normal mb-8">
                      "{item.quote}"
                    </p>
                  </div>

                  {/* Avatar Row */}
                  <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                    {/* 56px Avatar Image or Gradient Fallback */}
                    <div className="w-[56px] h-[56px] rounded-full overflow-hidden shrink-0 border border-white/15 bg-neutral-800 flex items-center justify-center">
                      {item.avatar && !hasAvatarError ? (
                        <img
                          src={item.avatar}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          onError={() => setAvatarErrors((prev) => ({ ...prev, [idx]: true }))}
                        />
                      ) : (
                        <div
                          className="w-full h-full flex items-center justify-center font-semibold text-base text-white"
                          style={{
                            background: avatarGradients[originalIndex % avatarGradients.length],
                          }}
                        >
                          {item.name[0]}
                        </div>
                      )}
                    </div>
                    <div>
                      <h4 className="text-[18px] font-semibold text-white leading-tight">
                        {item.name}
                      </h4>
                      <p className="text-[15px] text-[#8a8a8a] font-normal">{item.role}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Controls: Left-aligned Back and Next circular buttons (56px) */}
        <Reveal delay={0.2}>
          <div className="flex items-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-[56px] h-[56px] rounded-full border border-white/15 flex items-center justify-center text-white hover:bg-white hover:text-black hover:border-white transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            >
              ←
            </button>
            <button
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-[56px] h-[56px] rounded-full border border-white/15 flex items-center justify-center text-white hover:bg-white hover:text-black hover:border-white transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            >
              →
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
