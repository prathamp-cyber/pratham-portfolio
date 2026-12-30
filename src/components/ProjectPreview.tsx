import React from 'react';
import { SmartImage } from './SmartImage';

interface ProjectPreviewProps {
  src?: string;
  alt: string;
  ratio?: string;
  radius?: string;
  gradientIndex?: number;
  hoverZoom?: boolean;
  priority?: boolean;
}

export const ProjectPreview: React.FC<ProjectPreviewProps> = ({
  src,
  alt,
  ratio = 'aspect-[16/10]',
  radius = '20px',
  gradientIndex = 0,
  hoverZoom = false,
  priority = false,
}) => {
  return (
    <SmartImage
      src={src}
      alt={alt}
      ratio={ratio}
      radius={radius}
      gradientIndex={gradientIndex}
      hoverZoom={hoverZoom}
      priority={priority}
      className="w-full h-full object-cover object-center"
      placeholderTitle={alt}
    />
  );
};
