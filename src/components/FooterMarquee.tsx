import React from 'react';

const TECH_LINE = "React · Vite · TypeScript · FastAPI · Gemini 3.5 Flash · Supabase · sentence-transformers · Lenis · GSAP · Tailwind CSS · ";

export const FooterMarquee: React.FC = () => {
  return (
    <footer className="relative bg-[#F7F5EF] dark:bg-[#0A0D12] border-t border-[#E5E1D8] dark:border-[#242B38] py-12 md:py-16 overflow-hidden select-none transition-colors duration-500">
      {/* Marquee Row 1 (Left to Right) */}
      <div className="group flex overflow-hidden whitespace-nowrap mb-5">
        <div className="flex animate-marquee-left group-hover:[animation-play-state:paused]">
          {[...Array(6)].map((_, i) => (
            <span
              key={i}
              className="font-mono text-xs font-semibold text-[#5B6270] dark:text-[#8E97A8] tracking-wider uppercase mx-4 opacity-75 hover:opacity-100 transition-opacity"
            >
              {TECH_LINE}
            </span>
          ))}
        </div>
        <div className="flex animate-marquee-left group-hover:[animation-play-state:paused]" aria-hidden="true">
          {[...Array(6)].map((_, i) => (
            <span
              key={i}
              className="font-mono text-xs font-semibold text-[#5B6270] dark:text-[#8E97A8] tracking-wider uppercase mx-4 opacity-75 hover:opacity-100 transition-opacity"
            >
              {TECH_LINE}
            </span>
          ))}
        </div>
      </div>

      {/* Marquee Row 2 (Right to Left) */}
      <div className="group flex overflow-hidden whitespace-nowrap">
        <div className="flex animate-marquee-right group-hover:[animation-play-state:paused]">
          {[...Array(6)].map((_, i) => (
            <span
              key={i}
              className="font-mono text-xs font-semibold text-[#2E86DE] dark:text-[#3B82F6] tracking-wider uppercase mx-4 opacity-85 hover:opacity-100 transition-opacity"
            >
              INTELLIFY 4.0 · PROBLEM ALPHA403 · TEAM NOCTURNAL BEINGS · MARWADI UNIVERSITY · 
            </span>
          ))}
        </div>
        <div className="flex animate-marquee-right group-hover:[animation-play-state:paused]" aria-hidden="true">
          {[...Array(6)].map((_, i) => (
            <span
              key={i}
              className="font-mono text-xs font-semibold text-[#2E86DE] dark:text-[#3B82F6] tracking-wider uppercase mx-4 opacity-85 hover:opacity-100 transition-opacity"
            >
              INTELLIFY 4.0 · PROBLEM ALPHA403 · TEAM NOCTURNAL BEINGS · MARWADI UNIVERSITY · 
            </span>
          ))}
        </div>
      </div>

      {/* Copyright Line */}
      <div className="max-w-[1250px] mx-auto px-6 sm:px-8 mt-12 pt-6 border-t border-[#E5E1D8] dark:border-[#242B38] flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#5B6270] dark:text-[#8E97A8]">
        <span>© 2026 VeriCV · Team Nocturnal Beings. Single-Page Hackathon Demo.</span>
        <span className="mt-2 sm:mt-0 font-bold text-[#14171C] dark:text-[#F0F4F8]">PROBLEM STATEMENT ALPHA403</span>
      </div>
    </footer>
  );
};
