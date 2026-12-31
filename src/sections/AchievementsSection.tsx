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
  type AchievementPhoto,
  type AchievementStat,
} from '../data/siteConfig';
import { Reveal } from '../components/Reveal';
import { SectionLabel } from '../components/ui/SectionLabel';
import { GlowCard } from '../components/ui/GlowCard';
import { SmartImage } from '../components/SmartImage';
import { TiltMedia } from '../components/ui/TiltMedia';
import { Magnetic, MagneticInner } from '../components/ui/Magnetic';
import { Lightbox } from '../components/ui/Lightbox';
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
    <div ref={ref} className="border-t border-white/12 pt-[20px] sm:pt-[28px]">
      <div className="text-[clamp(34px,10vw,44px)] sm:text-[clamp(48px,5vw,72px)] font-semibold tracking-[-0.04em] leading-none text-white tabular-nums">
        {reduce ? <span>{stat.value}</span> : <motion.span>{displayValue}</motion.span>}
      </div>
      <span
        aria-hidden="true"
        className="block w-[24px] sm:w-[28px] h-[2px] rounded-full bg-[var(--red-500)] mt-3 sm:mt-3.5"
      />
      <p className="text-[13px] sm:text-[16px] leading-snug text-[#8a8a8a] font-normal mt-2.5 sm:mt-3">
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
      <div ref={cardRef} className="mt-[32px] sm:mt-[40px] w-full sm:max-w-[520px]">
        <GlowCard
          scan={false}
          className="bg-[#0b0b0b] border border-white/12 rounded-[var(--radius-card)] sm:rounded-[24px] p-[24px] sm:p-[32px]"
        >
          <SmartImage
            src={bannerImage}
            alt={`${banner.title} ${banner.subtitle}`}
            ratio="aspect-[16/9]"
            radius="16px"
            className="w-full h-full object-cover"
            placeholderTitle={banner.title}
          />
        </GlowCard>
      </div>
    );
  }

  return (
    <div ref={cardRef} className="mt-[32px] sm:mt-[40px] w-full sm:max-w-[520px]">
      <GlowCard
        scan={false}
        className="bg-[#0b0b0b] border border-white/12 rounded-[var(--radius-card)] sm:rounded-[24px] p-[24px] sm:p-[32px] select-none"
      >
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
      </GlowCard>
    </div>
  );
};

interface PhotoFrameProps {
  photo: AchievementPhoto;
  sizes: string;
  gradientIndex: number;
  className?: string;
  outlineRing?: boolean;
  parallaxY: ReturnType<typeof useTransform<number, number>>;
  hoverAnimate: { x?: number; rotate?: number };
  revealDelay: number;
  onOpen: () => void;
}

const PhotoFrame: React.FC<PhotoFrameProps> = ({
  photo,
  sizes,
  gradientIndex,
  className = '',
  outlineRing = false,
  parallaxY,
  hoverAnimate,
  revealDelay,
  onOpen,
}) => {
  const { reduce, finePointer, isMobile } = useMotionPrefs();
  const disableParallax = reduce || !finePointer || isMobile;
  const fitClass = photo.fit === 'contain' ? 'w-full h-full object-contain' : 'w-full h-full object-cover';

  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28, scale: 1.03 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={
        reduce
          ? { duration: 0.2 }
          : { duration: 0.9, delay: revealDelay, ease: ease.out }
      }
      className={className}
    >
      <motion.div style={disableParallax ? undefined : { y: parallaxY }}>
        <motion.div
          animate={hoverAnimate}
          transition={reduce ? { duration: 0.2 } : springs.soft}
        >
          <button
            type="button"
            onClick={onOpen}
            aria-label={`View larger: ${photo.alt}`}
            className={`group block w-full text-left rounded-[24px] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
              finePointer ? 'cursor-zoom-in' : 'cursor-pointer'
            }`}
          >
            <SmartImage
              src={photo.src}
              alt={photo.alt}
              sizes={sizes}
              ratio={`${photo.width} / ${photo.height}`}
              radius="24px"
              gradientIndex={gradientIndex}
              containerClassName={`bg-[#0b0b0b] ${outlineRing ? 'shadow-[0_0_0_6px_#000000]' : ''}`}
              className={fitClass}
              imgStyle={photo.position ? { objectPosition: photo.position } : undefined}
            />
          </button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const AchievementTimelineItem: React.FC<{
  item: AchievementItem;
  index: number;
  onOpenLightbox: (photos: AchievementPhoto[], photoIndex: number) => void;
}> = ({ item, index, onOpenLightbox }) => {
  const { reduce, finePointer, isMobile } = useMotionPrefs();
  const disableParallax = reduce || !finePointer || isMobile;
  const itemRef = useRef<HTMLLIElement>(null);
  const tilt = useScrollVelocityTilt({ max: 2.5 });
  const [isMediaHovered, setIsMediaHovered] = useState(false);

  const isMirrored = index % 2 === 1;
  const fanDir = isMirrored ? -1 : 1;
  const photos = item.photos;
  const isThreePhoto = photos.length >= 3;

  const isDotActive = useInView(itemRef, {
    once: false,
    margin: '-35% 0px -35% 0px',
  });

  const { scrollYProgress: itemProgress } = useScroll({
    target: itemRef,
    offset: ['start end', 'end start'],
  });

  // Parallax ranges: 3-photo (+-14, +-28, +-40) vs 2-photo (+-18, +-34)
  const photo1ParallaxY = useTransform(() => {
    if (disableParallax) return 0;
    const p = Math.min(1, Math.max(0, itemProgress.get()));
    return isThreePhoto ? -14 + 28 * p : -18 + 36 * p;
  });

  const photo2ParallaxY = useTransform(() => {
    if (disableParallax) return 0;
    const p = Math.min(1, Math.max(0, itemProgress.get()));
    return isThreePhoto ? -28 + 56 * p : -34 + 68 * p;
  });

  const photo3ParallaxY = useTransform(() => {
    if (disableParallax) return 0;
    const p = Math.min(1, Math.max(0, itemProgress.get()));
    return -40 + 80 * p;
  });

  const dateText = item.dateLabel?.trim() || item.type;
  const metaLine = item.issuer?.trim() || item.place?.trim() || item.organization?.trim() || '';

  // Order 2-photo items so any wider landscape photo always occupies the larger big slot
  let bigSlotIndex = 0;
  let smallSlotIndex = 1;
  if (!isThreePhoto && photos.length >= 2) {
    const ratio0 = photos[0].width / Math.max(1, photos[0].height);
    const ratio1 = photos[1].width / Math.max(1, photos[1].height);
    if (ratio1 > ratio0 && ratio1 >= 1.1 && ratio0 < 1.1) {
      bigSlotIndex = 1;
      smallSlotIndex = 0;
    }
  }

  const bigPhoto = photos[bigSlotIndex];
  const smallPhoto = photos[smallSlotIndex];
  const isBigPortrait = Boolean(bigPhoto && bigPhoto.height > bigPhoto.width);

  return (
    <li
      ref={itemRef}
      className="relative border-t border-white/12 py-[56px] lg:py-[96px]"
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
          className="absolute -inset-[6px] rounded-full bg-[rgba(255,45,61,0.25)]"
        />
        <span className="absolute inset-0 rounded-full bg-[#333333]" />
        <motion.span
          initial={false}
          animate={{
            opacity: isDotActive ? 1 : 0,
          }}
          transition={{ duration: reduce ? 0.2 : 0.45, ease: ease.out }}
          className="absolute inset-0 rounded-full bg-[var(--red-500)]"
        />
      </span>

      <div className="lg:pl-[56px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* TEXT COLUMN */}
        <div
          className={`lg:col-span-5 ${isMirrored ? 'lg:order-2' : 'lg:order-1'}`}
        >
          <Reveal>
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="text-[14px] text-[#8a8a8a]">
                {dateText}
              </span>
              <span className="inline-flex items-center gap-2 px-[14px] py-[6px] rounded-full border border-[rgba(255,45,61,0.4)] text-[13px] text-[#d6d6d6] leading-none">
                <span
                  aria-hidden="true"
                  className="w-[6px] h-[6px] rounded-full bg-[var(--red-500)] shrink-0"
                />
                <span>{item.type}</span>
              </span>
            </div>
          </Reveal>

          <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden">
            <Reveal delay={0.06}>
              <h3 className="text-[clamp(26px,7.4vw,32px)] sm:text-[clamp(28px,3vw,44px)] font-semibold tracking-[-0.03em] leading-[1.15] text-white">
                {item.title}
              </h3>
            </Reveal>
          </div>

          {metaLine && (
            <Reveal delay={0.1}>
              <p className="text-[16px] sm:text-[18px] text-[#d6d6d6] font-normal mt-3">
                {metaLine}
              </p>
            </Reveal>
          )}

          <Reveal delay={0.14}>
            <p className="text-[17px] leading-[1.6] sm:text-[20px] sm:leading-[1.6] text-[#d4d4d4] max-w-[520px] mt-4">
              {item.description}
            </p>
          </Reveal>

          {item.link && item.link.url && (
            <Reveal delay={0.18} className="w-full sm:w-auto">
              <div className="mt-7 w-full sm:w-auto">
                <Magnetic className="w-full sm:w-auto">
                  <div className="relative inline-flex w-full sm:w-auto">
                    {!reduce && (
                      <span aria-hidden="true" className="red-cta-pulse-ring" />
                    )}
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.link.label} (opens in a new tab)`}
                      className="red-cta-btn group relative overflow-hidden w-full sm:w-auto h-[52px] sm:h-[56px] px-[28px] rounded-full text-white text-[16px] font-semibold inline-flex items-center justify-center gap-2.5 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red-400)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                    >
                      {!reduce && (
                        <span aria-hidden="true" className="red-cta-shine" />
                      )}
                      <MagneticInner className="relative z-10 inline-flex items-center gap-2.5">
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
                          className="transform group-hover:-rotate-45 transition-transform duration-300"
                        >
                          <path d="M7 17L17 7M17 7H7M17 7V17" />
                        </svg>
                      </MagneticInner>
                    </a>
                  </div>
                </Magnetic>
              </div>
            </Reveal>
          )}

          {item.banner && (
            <Reveal delay={0.22}>
              <CertificateBannerCard banner={item.banner} issuer={item.issuer} />
            </Reveal>
          )}
        </div>

        {/* MEDIA COLUMN */}
        <div
          className={`lg:col-span-7 overflow-hidden p-2 sm:p-0 ${isMirrored ? 'lg:order-1' : 'lg:order-2'}`}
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
              {isThreePhoto && photos[0] && photos[1] && photos[2] ? (
                <>
                  {/* Photo 1 (landscape group photo): top-left, width 72% */}
                  <PhotoFrame
                    photo={photos[0]}
                    sizes="(max-width: 1023px) 72vw, 490px"
                    gradientIndex={index * 3}
                    className={`absolute top-[4%] ${isMirrored ? 'right-0' : 'left-0'} w-[72%] z-0`}
                    parallaxY={photo1ParallaxY}
                    hoverAnimate={
                      finePointer && !reduce && isMediaHovered
                        ? { x: -6 * fanDir, rotate: -2 * fanDir }
                        : { x: 0, rotate: 0 }
                    }
                    revealDelay={0}
                    onOpen={() => onOpenLightbox(photos, 0)}
                  />

                  {/* Photo 2 (portrait): right side, width 38%, vertically centered slightly below top */}
                  <PhotoFrame
                    photo={photos[1]}
                    sizes="(max-width: 1023px) 38vw, 260px"
                    gradientIndex={index * 3 + 1}
                    outlineRing={true}
                    className={`absolute top-[10%] ${isMirrored ? 'left-0' : 'right-0'} w-[38%] z-10`}
                    parallaxY={photo2ParallaxY}
                    hoverAnimate={
                      finePointer && !reduce && isMediaHovered
                        ? { x: 6 * fanDir, rotate: 3 * fanDir }
                        : { x: 0, rotate: 0 }
                    }
                    revealDelay={0.15}
                    onOpen={() => onOpenLightbox(photos, 1)}
                  />

                  {/* Photo 3 (portrait): bottom-left, width 32%, overlapping lower edge of photo-1 */}
                  <PhotoFrame
                    photo={photos[2]}
                    sizes="(max-width: 1023px) 32vw, 220px"
                    gradientIndex={index * 3 + 2}
                    outlineRing={true}
                    className={`absolute bottom-[3%] ${isMirrored ? 'right-[4%]' : 'left-[4%]'} w-[32%] z-20`}
                    parallaxY={photo3ParallaxY}
                    hoverAnimate={
                      finePointer && !reduce && isMediaHovered
                        ? { x: -6 * fanDir, rotate: -3 * fanDir }
                        : { x: 0, rotate: 0 }
                    }
                    revealDelay={0.3}
                    onOpen={() => onOpenLightbox(photos, 2)}
                  />
                </>
              ) : (
                <>
                  {/* Two-photo composition */}
                  {bigPhoto && (
                    <PhotoFrame
                      photo={bigPhoto}
                      sizes="(max-width: 1023px) 75vw, 520px"
                      gradientIndex={index * 2}
                      className={`absolute top-0 ${
                        isMirrored ? 'right-0' : 'left-0'
                      } ${isBigPortrait ? 'w-[58%]' : 'w-[78%]'} z-0`}
                      parallaxY={photo1ParallaxY}
                      hoverAnimate={
                        finePointer && !reduce && isMediaHovered
                          ? { x: -8 * fanDir, rotate: -2 * fanDir }
                          : { x: 0, rotate: 0 }
                      }
                      revealDelay={0}
                      onOpen={() => onOpenLightbox(photos, bigSlotIndex)}
                    />
                  )}

                  {smallPhoto && (
                    <PhotoFrame
                      photo={smallPhoto}
                      sizes="(max-width: 1023px) 44vw, 310px"
                      gradientIndex={index * 2 + 1}
                      outlineRing={true}
                      className={`absolute bottom-0 ${
                        isBigPortrait
                          ? isMirrored
                            ? 'left-[4%] w-[46%]'
                            : 'right-[4%] w-[46%]'
                          : isMirrored
                          ? 'left-0 w-[44%]'
                          : 'right-0 w-[44%]'
                      } z-10`}
                      parallaxY={photo2ParallaxY}
                      hoverAnimate={
                        finePointer && !reduce && isMediaHovered
                          ? { x: 8 * fanDir, rotate: 3 * fanDir }
                          : { x: 0, rotate: 0 }
                      }
                      revealDelay={0.15}
                      onOpen={() => onOpenLightbox(photos, smallSlotIndex)}
                    />
                  )}
                </>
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

  const [lightboxState, setLightboxState] = useState<{
    photos: AchievementPhoto[];
    index: number | null;
  }>({
    photos: [],
    index: null,
  });

  const { scrollYProgress: listProgress } = useScroll({
    target: listRef,
    offset: ['start 0.7', 'end 0.5'],
  });

  const progressScaleY = useTransform(() => {
    if (reduce) return 1;
    return Math.min(1, Math.max(0, listProgress.get()));
  });

  const handleOpenLightbox = (photos: AchievementPhoto[], photoIndex: number) => {
    setLightboxState({ photos, index: photoIndex });
  };

  const handleCloseLightbox = () => {
    setLightboxState((prev) => ({ ...prev, index: null }));
  };

  const handleChangeLightboxIndex = (nextIndex: number) => {
    setLightboxState((prev) => ({ ...prev, index: nextIndex }));
  };

  return (
    <section
      id="achievements"
      className="w-full py-[var(--section-y)] sm:pt-[140px] sm:pb-24 bg-[#000000] text-white border-t border-white/12 relative"
    >
      <div className="max-w-[1280px] mx-auto px-[var(--page-x)] sm:px-10">
        {/* Section Header */}
        <Reveal>
          <SectionLabel className="mb-6">
            {achievements.label}
          </SectionLabel>
        </Reveal>

        <div className="pb-[0.18em] -mb-[0.18em] overflow-hidden">
          <Reveal delay={0.1}>
            <h2 className="heading-section">
              {achievements.title}
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <p className="text-[#d4d4d4] text-[17px] sm:text-[20px] leading-[1.5] max-w-[560px] font-normal mt-4 sm:mt-5">
            {achievements.intro}
          </p>
        </Reveal>

        {/* Stats Row (3 columns kept on phones) */}
        <div className="grid grid-cols-3 gap-3 sm:gap-8 mt-[44px] sm:mt-[56px]">
          {achievements.stats.map((stat) => (
            <StatCounter key={stat.label} stat={stat} />
          ))}
        </div>

        {/* Timeline List */}
        <ol
          ref={listRef}
          className="relative mt-[64px] sm:mt-[100px] list-none p-0 m-0"
        >
          <span
            aria-hidden="true"
            className="hidden lg:block absolute left-[8px] top-0 bottom-0 w-px bg-white/12 pointer-events-none"
          />

          <motion.span
            aria-hidden="true"
            style={{
              scaleY: progressScaleY,
              transformOrigin: 'top',
              backgroundColor: 'var(--red-500)',
              boxShadow: '0 0 12px var(--red-glow)',
            }}
            className="hidden lg:block absolute left-[8px] top-0 bottom-0 w-px pointer-events-none"
          />

          {achievements.items.map((item, idx) => (
            <AchievementTimelineItem
              key={item.slug}
              item={item}
              index={idx}
              onOpenLightbox={handleOpenLightbox}
            />
          ))}
        </ol>
      </div>

      {/* Lightbox Photo Viewer */}
      <Lightbox
        photos={lightboxState.photos}
        activeIndex={lightboxState.index}
        onClose={handleCloseLightbox}
        onChangeIndex={handleChangeLightboxIndex}
      />
    </section>
  );
};
