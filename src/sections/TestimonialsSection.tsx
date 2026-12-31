import React, { useEffect, useState } from 'react';
import { animate, motion, useMotionValue, useSpring, useTransform, useVelocity } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { SectionLabel } from '../components/ui/SectionLabel';
import { ease, springs } from '../lib/motion';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';

export const TestimonialsSection: React.FC = () => {
  const { testimonials } = siteConfig;
  const { reduce } = useMotionPrefs();

  const items = testimonials.items || [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [avatarErrors, setAvatarErrors] = useState<Record<number, boolean>>({});

  const extendedItems = items.length > 1 ? [...items, ...items, ...items] : items;
  const cardWidth = 464; // 440px card + 24px gap

  const dragX = useMotionValue(0);
  const isDragging = useMotionValue(0);
  const rawDragVelocity = useVelocity(dragX);

  const targetTilt = useTransform(() => {
    if (reduce || isDragging.get() === 0) return 0;
    const v = rawDragVelocity.get();
    const clamped = Math.max(-2000, Math.min(2000, v));
    return (clamped / 2000) * 4;
  });
  const cardRotateZ = useSpring(targetTilt, springs.tilt);

  useEffect(() => {
    const controls = animate(dragX, -currentIndex * cardWidth, {
      duration: reduce ? 0.2 : 0.6,
      ease: ease.out,
    });
    return () => controls.stop();
  }, [currentIndex, cardWidth, reduce, dragX]);

  if (!testimonials.enabled || items.length === 0) {
    return null;
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? Math.max(0, extendedItems.length - items.length - 1) : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= extendedItems.length - items.length ? 0 : prev + 1));
  };

  const handleDragStart = () => {
    if (!reduce) {
      isDragging.set(1);
    }
  };

  const handleDragEnd = () => {
    isDragging.set(0);
    const snapped = Math.round(-dragX.get() / cardWidth);
    const clamped = Math.max(0, Math.min(extendedItems.length - 1, snapped));
    if (clamped !== currentIndex) {
      setCurrentIndex(clamped);
    } else {
      animate(dragX, -clamped * cardWidth, {
        duration: reduce ? 0.2 : 0.6,
        ease: ease.out,
      });
    }
  };

  const avatarGradients = [
    'linear-gradient(135deg, #eab308 0%, #ca8a04 100%)',
    'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    'linear-gradient(135deg, #ec4899 0%, #be185d 100%)',
  ];

  const headingLines = testimonials.heading.includes('\n')
    ? testimonials.heading.split('\n')
    : testimonials.heading.split(', ').length >= 3
    ? testimonials.heading.split(', ')
    : [testimonials.heading, '', ''];

  return (
    <section className="cv-section w-full py-[var(--section-y)] sm:py-24 bg-[#000000] text-white border-t border-white/12 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-[var(--page-x)] sm:px-10">
        <Reveal>
          <SectionLabel className="mb-4">
            Client Feedback
          </SectionLabel>
        </Reveal>

        {/* Heading with Descender Mask Padding */}
        <div className="max-w-[900px] mb-14">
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
            drag={items.length > 1 ? 'x' : false}
            dragConstraints={{ left: -cardWidth * Math.max(0, extendedItems.length - 1), right: 0 }}
            style={items.length > 1 ? { x: dragX } : undefined}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            className={`flex gap-6 ${items.length > 1 ? 'cursor-grab active:cursor-grabbing' : ''}`}
          >
            {extendedItems.map((item, idx) => {
              const originalIndex = idx % items.length;
              const hasAvatarError = avatarErrors[idx];

              return (
                <motion.div
                  key={idx}
                  style={reduce ? undefined : { rotateZ: cardRotateZ }}
                  className="w-[85%] max-w-[440px] sm:w-[440px] shrink-0 bg-[#0b0b0b] border border-white/12 hover:border-white/25 transition-colors duration-300 rounded-[var(--radius-card)] sm:rounded-[28px] p-6 sm:p-9 flex flex-col justify-between select-none"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="px-3 py-1 rounded-full text-[13px] font-medium text-white bg-white/[0.05] border border-white/10">
                        {item.tag}
                      </span>
                      <span aria-hidden="true" className="text-[28px] leading-none text-white/20 font-serif">
                        “
                      </span>
                    </div>

                    <p className="text-[17px] sm:text-[18px] leading-[1.6] text-[#d0d0d0] font-normal mb-8">
                      "{item.quote}"
                    </p>
                  </div>

                  {/* Avatar Row */}
                  <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                    <div className="w-[52px] h-[52px] rounded-full overflow-hidden shrink-0 border border-white/15 bg-neutral-800 flex items-center justify-center">
                      {item.avatar && !hasAvatarError ? (
                        <img
                          src={item.avatar}
                          alt={item.name}
                          decoding="async"
                          loading="lazy"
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
                      <h3 className="text-[17px] font-semibold text-white leading-tight">
                        {item.name}
                      </h3>
                      <p className="text-[14px] text-[#8a8a8a] font-normal mt-0.5">{item.role}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Controls */}
        {items.length > 1 && (
          <Reveal delay={0.2}>
            <div className="flex items-center gap-4 mt-8">
            <Magnetic>
              <button
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-[56px] h-[56px] rounded-full border border-white/15 flex items-center justify-center text-white hover:bg-[var(--red-500)] hover:text-white hover:border-[var(--red-500)] transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)]"
              >
                <MagneticInner>←</MagneticInner>
              </button>
            </Magnetic>
            <Magnetic>
              <button
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-[56px] h-[56px] rounded-full border border-white/15 flex items-center justify-center text-white hover:bg-[var(--red-500)] hover:text-white hover:border-[var(--red-500)] transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)]"
              >
                <MagneticInner>→</MagneticInner>
              </button>
            </Magnetic>
          </div>
        </Reveal>
        )}
      </div>
    </section>
  );
};
