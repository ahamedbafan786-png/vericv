import React from 'react';

export const HeroDocumentSvg: React.FC = () => {
  return (
    <div id="hero-document" className="relative w-full max-w-[540px] aspect-[1/1.3] mx-auto animate-float">
      {/* Outer Multi-layered Glow / Shadow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2E86DE]/20 via-[#12925F]/10 to-transparent rounded-2xl filter blur-2xl -z-10" />

      {/* SVG Resume Frame */}
      <svg
        viewBox="0 0 400 520"
        className="w-full h-full drop-shadow-2xl rounded-2xl overflow-hidden border border-[#E5E1D8] dark:border-[#242B38] bg-white dark:bg-[#141820]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Paper Background Grid */}
        <rect width="400" height="520" className="fill-white dark:fill-[#141820]" />
        <rect width="400" height="520" fill="url(#heroPaperGrid)" opacity="0.5" />

        <defs>
          <pattern id="heroPaperGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E5E1D8" strokeWidth="0.5" opacity="0.6" />
          </pattern>
        </defs>

        {/* Resume Header */}
        <g transform="translate(30, 30)">
          {/* Avatar Placeholder */}
          <rect width="54" height="54" rx="10" className="fill-[#F7F5EF] dark:fill-[#1C222E] stroke-[#E5E1D8] dark:stroke-[#242B38]" strokeWidth="1.5" />
          <path d="M17 44 C 17 35, 37 35, 37 44" stroke="#2E86DE" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="27" cy="24" r="7" className="fill-[#14171C] dark:fill-[#F0F4F8]" />

          {/* Candidate Name & Title Lines */}
          <rect x="70" y="10" width="160" height="14" rx="4" className="fill-[#14171C] dark:fill-[#F0F4F8]" />
          <rect x="70" y="30" width="220" height="8" rx="2" className="fill-[#5B6270] dark:fill-[#8E97A8]" opacity="0.8" />
          <rect x="70" y="44" width="130" height="6" rx="2" fill="#2E86DE" opacity="0.9" />
        </g>

        <line x1="30" y1="105" x2="370" y2="105" className="stroke-[#E5E1D8] dark:stroke-[#242B38]" strokeWidth="1.5" />

        {/* Region 1: Skills */}
        <g transform="translate(30, 120)">
          <rect width="80" height="8" rx="2" className="fill-[#14171C] dark:fill-[#F0F4F8]" opacity="0.8" />
          <rect y="16" width="65" height="18" rx="5" className="fill-[#F7F5EF] dark:fill-[#1C222E] stroke-[#E5E1D8] dark:stroke-[#242B38]" />
          <rect x="73" y="16" width="75" height="18" rx="5" className="fill-[#F7F5EF] dark:fill-[#1C222E] stroke-[#E5E1D8] dark:stroke-[#242B38]" />
          <rect x="156" y="16" width="85" height="18" rx="5" className="fill-[#F7F5EF] dark:fill-[#1C222E] stroke-[#E5E1D8] dark:stroke-[#242B38]" />
          <rect x="249" y="16" width="90" height="18" rx="5" className="fill-[#F7F5EF] dark:fill-[#1C222E] stroke-[#E5E1D8] dark:stroke-[#242B38]" />
        </g>

        {/* Region 2: Text / Perplexity */}
        <g transform="translate(30, 190)">
          <rect width="110" height="8" rx="2" className="fill-[#14171C] dark:fill-[#F0F4F8]" opacity="0.8" />
          <rect y="18" width="340" height="6" rx="2" className="fill-[#5B6270] dark:fill-[#8E97A8]" opacity="0.5" />
          <rect y="30" width="310" height="6" rx="2" className="fill-[#5B6270] dark:fill-[#8E97A8]" opacity="0.5" />
          <rect y="42" width="280" height="6" rx="2" className="fill-[#5B6270] dark:fill-[#8E97A8]" opacity="0.5" />
        </g>

        {/* Region 3: Repositories */}
        <g transform="translate(30, 270)">
          <rect width="90" height="8" rx="2" className="fill-[#14171C] dark:fill-[#F0F4F8]" opacity="0.8" />
          <rect y="16" width="160" height="32" rx="6" className="fill-[#F7F5EF] dark:fill-[#1C222E] stroke-[#E5E1D8] dark:stroke-[#242B38]" />
          <rect x="175" y="16" width="165" height="32" rx="6" className="fill-[#F7F5EF] dark:fill-[#1C222E] stroke-[#E5E1D8] dark:stroke-[#242B38]" />
        </g>

        {/* Region 4: Timeline */}
        <g transform="translate(30, 345)">
          <rect width="100" height="8" rx="2" className="fill-[#14171C] dark:fill-[#F0F4F8]" opacity="0.8" />
          <circle cx="10" cy="24" r="4" fill="#2E86DE" />
          <line x1="10" y1="24" x2="330" y2="24" className="stroke-[#E5E1D8] dark:stroke-[#242B38]" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="120" cy="24" r="4" fill="#2E86DE" />
          <circle cx="240" cy="24" r="4" fill="#12925F" />
          <circle cx="330" cy="24" r="4" fill="#12925F" />
        </g>

        {/* Region 5: PDF Structure / Metadata Audit */}
        <g transform="translate(30, 420)">
          <rect width="340" height="60" rx="8" className="fill-[#F7F5EF] dark:fill-[#1C222E] stroke-[#2E86DE]" strokeWidth="1" strokeDasharray="3 3" />
          <text x="15" y="24" fontFamily="IBM Plex Mono" fontSize="9" fontWeight="600" fill="#2E86DE">
            PDF/UA STREAM AUDIT: ENCODING VERIFIED
          </text>
          <text x="15" y="42" fontFamily="IBM Plex Mono" fontSize="9" className="fill-[#5B6270] dark:fill-[#8E97A8]">
            SHA256: 8f9a2b1c4e5d6a7b8c9d0e1f2a3b4c5d
          </text>
        </g>
      </svg>
    </div>
  );
};
