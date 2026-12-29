import React from 'react';
import type { PreviewVariant } from '../data/siteConfig';
import { SmartImage } from './SmartImage';

interface ProjectPreviewProps {
  src?: string;
  alt: string;
  variant?: PreviewVariant;
  ratio?: string;
  radius?: string;
  gradientIndex?: number;
  hoverZoom?: boolean;
  priority?: boolean;
}

const WireframeMockup: React.FC<{ variant: PreviewVariant; hoverZoom?: boolean }> = ({
  variant,
  hoverZoom = false,
}) => {
  const zoomClass = hoverZoom
    ? 'transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]'
    : '';

  if (variant === 'shreeji') {
    return (
      <div
        className={`w-full h-full bg-[#0c0f14] p-4 sm:p-5 flex flex-col justify-between select-none ${zoomClass}`}
      >
        <div className="flex items-center justify-between text-[11px] text-[#8a8a8a] border-b border-white/10 pb-2.5">
          <span className="font-medium text-white">Shreeji Real Estate</span>
          <span>Gandhidham · Adipur</span>
        </div>
        <div className="grid grid-cols-12 gap-3 flex-1 pt-3 min-h-0">
          {/* Map Canvas */}
          <div className="col-span-7 rounded-[12px] bg-[#131922] border border-white/10 relative overflow-hidden p-3 flex flex-col justify-between">
            <div className="grid grid-cols-4 gap-2 opacity-20">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="h-4 border border-white/20 rounded-sm" />
              ))}
            </div>
            <div className="absolute top-[30%] left-[28%] w-3 h-3 rounded-full bg-amber-400 ring-4 ring-amber-400/20" />
            <div className="absolute top-[52%] left-[60%] w-3 h-3 rounded-full bg-white ring-4 ring-white/15" />
            <div className="absolute top-[68%] left-[38%] w-2.5 h-2.5 rounded-full bg-white/70" />
            <div className="relative z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 border border-white/12 text-[10px] text-white/90 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span>Map Property Explorer</span>
            </div>
          </div>

          {/* Listing Cards */}
          <div className="col-span-5 flex flex-col gap-2">
            {['Adipur Residential', 'Gandhidham Commercial', 'Corner Plot'].map((item, idx) => (
              <div
                key={item}
                className={`flex-1 rounded-[10px] border p-2.5 flex flex-col justify-center ${
                  idx === 0
                    ? 'bg-white/[0.06] border-white/25'
                    : 'bg-white/[0.02] border-white/10'
                }`}
              >
                <span className="text-[11px] font-medium text-white truncate">{item}</span>
                <span className="text-[10px] text-[#8a8a8a] mt-0.5">Verified Listing</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'cricket') {
    return (
      <div
        className={`w-full h-full bg-[#0b100e] p-4 sm:p-5 flex flex-col justify-between select-none ${zoomClass}`}
      >
        <div className="flex items-center justify-between text-[11px] border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="font-medium text-white">Live Match Center</span>
          </div>
          <span className="text-[#8a8a8a]">Auction & Scoring</span>
        </div>

        {/* Scoreboard Card */}
        <div className="rounded-[12px] bg-[#111916] border border-white/12 p-3.5 my-2.5">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-[11px] text-[#8a8a8a] block">Innings 1</span>
              <span className="text-[22px] font-semibold text-white tracking-tight">142 / 4</span>
            </div>
            <div className="text-right">
              <span className="text-[11px] text-[#8a8a8a] block">Overs</span>
              <span className="text-[16px] font-medium text-amber-300">15.4</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 mt-3">
            {['1', '4', '0', '6', 'W', '2'].map((ball, i) => (
              <span
                key={i}
                className={`w-6 h-6 rounded-full text-[10px] font-medium flex items-center justify-center border ${
                  ball === 'W'
                    ? 'border-red-400/50 text-red-300 bg-red-500/10'
                    : ball === '6' || ball === '4'
                    ? 'border-amber-400/40 text-amber-300 bg-amber-500/10'
                    : 'border-white/12 text-white/80 bg-white/[0.03]'
                }`}
              >
                {ball}
              </span>
            ))}
          </div>
        </div>

        {/* Auction Strip */}
        <div className="grid grid-cols-3 gap-2 text-[10px]">
          <div className="rounded-[8px] bg-white/[0.03] border border-white/10 px-2.5 py-1.5 text-white/85">
            Player Auction
          </div>
          <div className="rounded-[8px] bg-white/[0.03] border border-white/10 px-2.5 py-1.5 text-white/85">
            Team Purse
          </div>
          <div className="rounded-[8px] bg-white/[0.03] border border-white/10 px-2.5 py-1.5 text-white/85">
            Live Scorecard
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'bhavan') {
    return (
      <div
        className={`w-full h-full bg-[#110f0d] p-4 sm:p-5 flex flex-col justify-between select-none ${zoomClass}`}
      >
        <div className="flex items-center justify-between text-[11px] border-b border-white/10 pb-2.5">
          <span className="font-medium text-white">Lachhwani Bhavan</span>
          <span className="text-amber-300/90">Online Booking</span>
        </div>

        <div className="grid grid-cols-12 gap-3 flex-1 pt-3 min-h-0">
          {/* Calendar Grid */}
          <div className="col-span-7 rounded-[12px] bg-[#181512] border border-white/10 p-3 flex flex-col justify-between">
            <span className="text-[11px] text-[#8a8a8a]">Select Event Date</span>
            <div className="grid grid-cols-7 gap-1 mt-2">
              {Array.from({ length: 14 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-5 rounded-md flex items-center justify-center text-[10px] ${
                    i === 8
                      ? 'bg-white text-black font-semibold'
                      : i === 4 || i === 5
                      ? 'bg-white/10 text-[#666] line-through'
                      : 'bg-white/[0.03] text-white/80'
                  }`}
                >
                  {i + 10}
                </div>
              ))}
            </div>
          </div>

          {/* Booking Request Summary */}
          <div className="col-span-5 rounded-[12px] bg-[#181512] border border-white/10 p-3 flex flex-col justify-between">
            <div>
              <span className="text-[10px] text-[#8a8a8a] block">Hall Slot</span>
              <span className="text-[12px] font-medium text-white mt-0.5 block">Full Day</span>
            </div>
            <div className="space-y-1.5">
              <div className="h-2 rounded-full bg-white/15 w-full" />
              <div className="h-2 rounded-full bg-white/10 w-3/4" />
            </div>
            <div className="rounded-full bg-white text-black text-[10px] font-medium py-1.5 text-center">
              Confirm Slot
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 'janvi' or 'vadiya' fallback wireframe
  return (
    <div
      className={`w-full h-full bg-[#120e12] p-4 sm:p-5 flex flex-col justify-between select-none ${zoomClass}`}
    >
      <div className="flex items-center justify-between text-[11px] border-b border-white/10 pb-2.5">
        <span className="font-medium text-white">
          {variant === 'vadiya' ? 'Vadiya Timber Merchant' : 'Janvi Collection'}
        </span>
        <span className="text-[#8a8a8a]">
          {variant === 'vadiya' ? 'Gandhidham · Bangalore' : 'Storefront & Cart'}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5 flex-1 pt-3 min-h-0">
        {[
          variant === 'vadiya' ? 'Burmese Teak' : 'Necklace Sets',
          variant === 'vadiya' ? 'Red Sal' : 'Bridal Pieces',
          variant === 'vadiya' ? 'Kiln Timber' : 'Bangles',
        ].map((label, idx) => (
          <div
            key={label}
            className="rounded-[12px] bg-[#1a151a] border border-white/10 p-2.5 flex flex-col justify-between"
          >
            <div
              className="flex-1 rounded-[8px] mb-2 border border-white/[0.06]"
              style={{
                background:
                  idx === 0
                    ? 'linear-gradient(135deg, rgba(242,181,68,0.18), rgba(255,255,255,0.02))'
                    : 'linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.01))',
              }}
            />
            <span className="text-[11px] font-medium text-white truncate">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * Displays a real project screenshot when available, or a structured UI wireframe
 * preview tailored to the client system (no blank gradient rectangles).
 */
export const ProjectPreview: React.FC<ProjectPreviewProps> = ({
  src,
  alt,
  variant = 'janvi',
  ratio = 'aspect-[16/10]',
  radius = '20px',
  gradientIndex = 0,
  hoverZoom = false,
  priority = false,
}) => {
  if (src) {
    return (
      <SmartImage
        src={src}
        alt={alt}
        ratio={ratio}
        radius={radius}
        gradientIndex={gradientIndex}
        hoverZoom={hoverZoom}
        priority={priority}
        className="w-full h-full object-cover object-top"
        placeholderTitle={alt}
      />
    );
  }

  const ratioClass = ratio.startsWith('aspect-') ? ratio : '';
  const ratioStyle = !ratio.startsWith('aspect-') ? ratio : undefined;
  const radiusClass = radius.startsWith('rounded-') ? radius : '';
  const radiusStyle = !radius.startsWith('rounded-') ? radius : undefined;

  return (
    <div
      style={{
        ...(ratioStyle ? { aspectRatio: ratioStyle } : {}),
        ...(radiusStyle ? { borderRadius: radiusStyle } : {}),
      }}
      className={`relative w-full ${ratioClass} ${radiusClass} overflow-hidden border border-white/12 bg-[#0b0b0b]`}
    >
      <WireframeMockup variant={variant} hoverZoom={hoverZoom} />
    </div>
  );
};
