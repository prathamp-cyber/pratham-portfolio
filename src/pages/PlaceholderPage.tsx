import React from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';

interface PlaceholderPageProps {
  title: string;
}

export const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title }) => {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-center items-center px-6 text-center pt-24">
      <Reveal>
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-neutral-400 mb-6">
          Coming Soon
        </span>
      </Reveal>
      <Reveal delay={0.1}>
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight mb-4">
          {title}
        </h1>
      </Reveal>
      <Reveal delay={0.2}>
        <p className="text-[#8a8a8a] text-lg max-w-md mb-8">
          This section is currently under development. Check back soon for updates.
        </p>
      </Reveal>
      <Reveal delay={0.3}>
        <Link
          to="/"
          className="inline-flex items-center px-6 py-2.5 rounded-full text-sm font-semibold bg-white text-black hover:bg-neutral-200 transition-colors"
        >
          ← Back to Home
        </Link>
      </Reveal>
    </div>
  );
};
