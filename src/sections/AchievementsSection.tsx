import React, { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  siteConfig,
  type AchievementBanner,
  type AchievementItem,
  type AchievementStat,
} from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';
import { TiltMedia } from '../components/ui/TiltMedia';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';
import { useScrollVelocityTilt } from '../hooks/useScrollVelocityTilt';
import { useMotionPrefs } from '../context/MotionPrefsContext';
import { ease, springs } from '../lib/motion';

const StatCounter: React.FC<{ stat: AchievementStat }> = ({ stat }) => {
  const { reduce } = useMotionPrefs();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  const countMV = useMotionValue(0);
  const displayValue = useTransform(countMV, (latest) => String(Math.round(latest)));

  useEffect(() => {
    if (!isInView) return;
    if (reduce) {
      countMV.set(stat.value);
      return;
    }

    const controls = animate(countMV, stat.value, {
      duration: 1.2,
      ease: ease.out,
    });
    return () => controls.stop();
  }, [isInView, reduce, stat.value, countMV]);

  return (
    <div ref={ref} className="border-t border-white/12 pt-[28px]">
      <div className="text-[clamp(48px,5vw,72px)] font-semibold tracking-[-0.04em] leading-none text-white tabular-nums">
        {reduce ? <span>{stat.value}</span> : <motion.span>{displayValue}</motion.span>}
      </div>
      <p className="text-[16px] text-[#8a8a8a] font-normal mt-3">
        {stat.label}
      </p>
    </div>
  );
};

const CertificateBannerCard: React.FC<{
  banner: AchievementBanner;
  issuer?: string;
}> = ({ banner, issuer }) => {
  const { reduce } = useMotionPrefs();
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (reduce || banner.image?.trim()) return;
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduce, banner.image]);

  const bannerImage = banner.image?.trim();

  if (bannerImage) {
    return (
      <div
        ref={cardRef}
        className="mt-[40px] bg-[#0b0b0b] border border-white/12 rounded-[24px] p-[32px] max-w-[520px] overflow-hidden relative"
      >
        <SmartImage
          src={bannerImage}
          alt={`${banner.title} ${banner.subtitle}`}
          ratio="aspect-[16/9]"
          radius="16px"
          className="w-full h-full object-cover"
          placeholderTitle={banner.title}
        />
      </div>
    );
  }

  return (
    <div
      ref={cardRef}
      className="mt-[40px] bg-[#0b0b0b] border border-white/12 rounded-[24px] p-[32px] max-w-[520px] overflow-hidden relative select-none"
    >
      {/* Diagonal Light Sheen (paused when off screen, disabled when reduce) */}
      {!reduce && (
        <span
          aria-hidden="true"
          style={{
            animationPlayState: isVisible ? 'running' : 'paused',
          }}
          className="achievement-sheen-band pointer-events-none absolute -top-12 -bottom-12 left-0 z-0"
        />
      )}

      <div className="relative z-10">
        {banner.footnote && (
          <p className="text-[13px] text-[#8a8a8a] mb-4">
            {banner.footnote}
          </p>
        )}

        <p className="text-[clamp(28px,2.6vw,38px)] font-semibold tracking-[-0.03em] leading-[1.15] text-white">
          {banner.title}
        </p>

        {banner.subtitle && (
          <p className="text-[20px] text-[#a8a8a8] font-normal mt-1.5">
            {banner.subtitle}
          </p>
        )}

        {(issuer || banner.footnote) && (
          <div className="mt-6 pt-4 border-t border-white/12 flex items-center gap-2.5 text-[14px] text-[#d6d6d6]">
            <svg
              viewBox="0 0 20 20"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="text-white shrink-0"
            >
              <circle cx="10" cy="10" r="8" />
              <path d="M6.8 10.2l2.2 2.2 4.4-4.6" />
            </svg>
            <span>{issuer || banner.footnote}</span>
          </div>
        )}
      </div>
    </div>
  );
};

const AchievementTimelineItem: React.FC<{
  item: AchievementItem;
  index: number;
}> = ({ item, index }) => {
  const { reduce, finePointer } = useMotionPrefs();
  const itemRef = useRef<HTMLLIElement>(null);
  const tilt = useScrollVelocityTilt({ max: 2.5 });
  const [isMediaHovered, setIsMediaHovered] = useState(false);

  const isMirrored = index % 2 === 1;
  const fanDir = isMirrored ? -1 : 1;

  const isDotActive = useInView(itemRef, {
    once: false,
    margin: '-35% 0px -35% 0px',
  });

  const { scrollYProgress: itemProgress } = useScroll({
    target: itemRef,
    offset: ['start end', 'end start'],
  });

  const photo1ParallaxY = useTransform(() => {
    if (reduce) return 0;
    const p = Math.min(1, Math.max(0, itemProgress.get()));
    return -18 + 36 * p;
  });

  const photo2ParallaxY = useTransform(() => {
    if (reduce) return 0;
    const p = Math.min(1, Math.max(0, itemProgress.get()));
    return -34 + 68 * p;
  });

  const dateText = item.dateLabel?.trim() || item.type;
  const metaLine = item.issuer?.trim() || item.place?.trim() || item.organization?.trim() || '';
  const photo1 = item.photos[0];
  const photo2 = item.photos[1];

  return (
    <li
      ref={itemRef}
      className="relative border-t border-white/12 py-[64px] lg:py-[96px]"
    >
      {/* Desktop Timeline Rail Dot */}
      <span
        aria-hidden="true"
        className="hidden lg:block absolute left-[8px] top-[102px] -translate-x-1/2 w-[12px] h-[12px] pointer-events-none z-10"
      >
        <motion.span
          initial={false}
          animate={{
            opacity: isDotActive ? 1 : 0,
            scale: isDotActive ? 1 : 0.7,
          }}
          transition={{ duration: reduce ? 0.2 : 0.45, ease: ease.out }}
          className="absolute -inset-[6px] rounded-full bg-white/[0.08]"
        />
        <span className="absolute inset-0 rounded-full bg-[#333333]" />
        <motion.span
          initial={false}
          animate={{
            opacity: isDotActive ? 1 : 0,
          }}
          transition={{ duration: reduce ? 0.2 : 0.45, ease: ease.out }}
          className="absolute inset-0 rounded-full bg-white"
        />
      </span>

      <div className="lg:pl-[56px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* TEXT COLUMN */}
        <div
          className={`lg:col-span-5 ${isMirrored ? 'lg:order-2' : 'lg:order-1'}`}
        >
          {/* Date Line + Type Pill */}
          <Reveal>
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="text-[14px] text-[#8a8a8a]">
                {dateText}
              </span>
              <span className="inline-flex items-center px-[14px] py-[6px] rounded-full border border-white/15 text-[13px] text-[#d6d6d6] leading-none">
                {item.type}
              </span>
            </div>
          </Reveal>

          {/* Item Title with Line Reveal */}
          <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden">
            <Reveal delay={0.06}>
              <h3 className="text-[clamp(28px,3vw,44px)] font-semibold tracking-[-0.03em] leading-[1.15] text-white">
                {item.title}
              </h3>
            </Reveal>
          </div>

          {/* Optional Meta Line (issuer / place / organization) */}
          {metaLine && (
            <Reveal delay={0.1}>
              <p className="text-[18px] text-[#d6d6d6] font-normal mt-3">
                {metaLine}
              </p>
            </Reveal>
          )}

          {/* Description */}
          <Reveal delay={0.14}>
            <p className="text-[20px] leading-[1.6] text-[#a8a8a8] max-w-[520px] mt-4">
              {item.description}
            </p>
          </Reveal>

          {/* Optional Credential Link Button */}
          {item.link && item.link.url && (
            <Reveal delay={0.18}>
              <div className="mt-7">
                <Magnetic>
                  <a
                    href={item.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.link.label} (opens in a new tab)`}
                    className="relative overflow-hidden group border border-transparent hover:border-white rounded-full px-[24px] py-[14px] text-[16px] font-medium text-black bg-white transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center gap-2.5 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                  >
                    <span className="absolute inset-0 bg-black transform translate-y-full group-hover:translate-y-0 transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                    <MagneticInner className="relative z-10 inline-flex items-center gap-2.5 group-hover:text-white transition-colors duration-350">
                      <span>{item.link.label}</span>
                      <svg
                        viewBox="0 0 24 24"
                        width="17"
                        height="17"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="transform group-hover:-rotate-45 transition-transform duration-350"
                      >
                        <path d="M7 17L17 7M17 7H7M17 7V17" />
                      </svg>
                    </MagneticInner>
                  </a>
                </Magnetic>
              </div>
            </Reveal>
          )}

          {/* Optional Certificate Banner */}
          {item.banner && (
            <Reveal delay={0.22}>
              <CertificateBannerCard banner={item.banner} issuer={item.issuer} />
            </Reveal>
          )}
        </div>

        {/* MEDIA COLUMN */}
        <div
          className={`lg:col-span-7 ${isMirrored ? 'lg:order-1' : 'lg:order-2'}`}
        >
          <TiltMedia tilt={tilt}>
            <div
              onPointerEnter={() => {
                if (finePointer && !reduce) setIsMediaHovered(true);
              }}
              onPointerLeave={() => {
                setIsMediaHovered(false);
              }}
              className="relative w-full aspect-[6/5]"
            >
              {/* Photo 1: Landscape 3/2, width 78%, top-left (or top-right if mirrored) */}
              {photo1 && (
                <motion.div
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28, scale: 1.03 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={
                    reduce
                      ? { duration: 0.2 }
                      : { duration: 0.9, ease: ease.out }
                  }
                  className={`absolute top-0 ${isMirrored ? 'right-0' : 'left-0'} w-[78%] z-0`}
                >
                  <motion.div style={reduce ? undefined : { y: photo1ParallaxY }}>
                    <motion.div
                      animate={
                        finePointer && !reduce && isMediaHovered
                          ? { x: -8 * fanDir, rotate: -2 * fanDir }
                          : { x: 0, rotate: 0 }
                      }
                      transition={reduce ? { duration: 0.2 } : springs.soft}
                    >
                      <SmartImage
                        src={photo1.src}
                        alt={photo1.alt}
                        ratio="aspect-[3/2]"
                        radius="24px"
                        gradientIndex={index * 2}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </motion.div>
                </motion.div>
              )}

              {/* Photo 2: Portrait 4/5, width 44%, bottom-right (or bottom-left if mirrored) overlapping */}
              {photo2 && (
                <motion.div
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28, scale: 1.03 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={
                    reduce
                      ? { duration: 0.2 }
                      : { duration: 0.9, delay: 0.15, ease: ease.out }
                  }
                  className={`absolute bottom-0 ${isMirrored ? 'left-0' : 'right-0'} w-[44%] z-10`}
                >
                  <motion.div style={reduce ? undefined : { y: photo2ParallaxY }}>
                    <motion.div
                      animate={
                        finePointer && !reduce && isMediaHovered
                          ? { x: 8 * fanDir, rotate: 3 * fanDir }
                          : { x: 0, rotate: 0 }
                      }
                      transition={reduce ? { duration: 0.2 } : springs.soft}
                    >
                      <SmartImage
                        src={photo2.src}
                        alt={photo2.alt}
                        ratio="aspect-[4/5]"
                        radius="24px"
                        gradientIndex={index * 2 + 1}
                        containerClassName="shadow-[0_0_0_6px_#000000]"
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </motion.div>
                </motion.div>
              )}
            </div>
          </TiltMedia>
        </div>
      </div>
    </li>
  );
};

export const AchievementsSection: React.FC = () => {
  const { achievements } = siteConfig;
  const { reduce } = useMotionPrefs();
  const listRef = useRef<HTMLOListElement>(null);

  const { scrollYProgress: listProgress } = useScroll({
    target: listRef,
    offset: ['start 0.7', 'end 0.5'],
  });

  const progressScaleY = useTransform(() => {
    if (reduce) return 1;
    return Math.min(1, Math.max(0, listProgress.get()));
  });

  return (
    <section
      id="achievements"
      className="w-full pt-[140px] pb-16 sm:pb-24 bg-[#000000] text-white border-t border-white/12 relative"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Section Header */}
        <Reveal>
          <p className="text-[14px] font-medium text-[#8a8a8a] mb-6 select-none">
            {achievements.label}
          </p>
        </Reveal>

        <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden">
          <Reveal delay={0.1}>
            <h2 className="heading-section">
              {achievements.title}
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <p className="text-[#a8a8a8] text-[20px] leading-[1.5] max-w-[560px] font-normal mt-5">
            {achievements.intro}
          </p>
        </Reveal>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-[56px]">
          {achievements.stats.map((stat) => (
            <StatCounter key={stat.label} stat={stat} />
          ))}
        </div>

        {/* Timeline List */}
        <ol
          ref={listRef}
          className="relative mt-[100px] list-none p-0 m-0"
        >
          {/* Desktop Vertical Rail */}
          <span
            aria-hidden="true"
            className="hidden lg:block absolute left-[8px] top-0 bottom-0 w-px bg-white/12 pointer-events-none"
          />

          {/* Desktop Scroll Progress White Rail */}
          <motion.span
            aria-hidden="true"
            style={{
              scaleY: progressScaleY,
              transformOrigin: 'top',
            }}
            className="hidden lg:block absolute left-[8px] top-0 bottom-0 w-px bg-white pointer-events-none"
          />

          {achievements.items.map((item, idx) => (
            <AchievementTimelineItem
              key={item.slug}
              item={item}
              index={idx}
            />
          ))}
        </ol>
      </div>
    </section>
  );
};
