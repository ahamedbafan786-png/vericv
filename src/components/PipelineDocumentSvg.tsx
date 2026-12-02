import React from 'react';

export interface PipelineSvgRefs {
  containerRef: React.RefObject<SVGSVGElement | null>;
  scanBeamRef: React.RefObject<SVGGElement | null>;
  regionGlowRefs: React.RefObject<SVGGElement | null>[];
  regionFlashRefs: React.RefObject<SVGGElement | null>[];
  regionIconRefs: React.RefObject<SVGGElement | null>[];
}

interface PipelineDocumentSvgProps {
  svgRefs: PipelineSvgRefs;
}

export const PipelineDocumentSvg: React.FC<PipelineDocumentSvgProps> = ({ svgRefs }) => {
  return (
    <div id="pipeline-document" className="relative w-full max-w-[480px] h-[780px] mx-auto select-none">
      {/* Outer Glow Backdrop */}
      <div className="absolute inset-0 bg-[#2E86DE]/15 rounded-2xl filter blur-3xl -z-10 dark:bg-[#3B82F6]/20" />

      <svg
        ref={svgRefs.containerRef}
        viewBox="0 0 400 780"
        className="w-full h-full drop-shadow-2xl rounded-2xl overflow-hidden border border-[#E5E1D8] dark:border-[#242B38] bg-white dark:bg-[#141820]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="glowGreen" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="9" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <filter id="glowAmber" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="9" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <filter id="glowRed" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="9" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <pattern id="pipeGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E5E1D8" strokeWidth="0.5" opacity="0.4" />
          </pattern>
        </defs>

        {/* Paper Background */}
        <rect width="400" height="780" className="fill-white dark:fill-[#141820]" />
        <rect width="400" height="780" fill="url(#pipeGrid)" opacity="0.5" />

        {/* Resume Header Frame */}
        <g transform="translate(25, 20)">
          <rect width="54" height="54" rx="10" className="fill-[#F7F5EF] dark:fill-[#1C222E] stroke-[#E5E1D8] dark:stroke-[#242B38]" strokeWidth="1.5" />
          <path d="M17 44 C 17 35, 37 35, 37 44" stroke="#2E86DE" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="27" cy="23" r="7" className="fill-[#5B6270] dark:fill-[#8E97A8]" />

          <rect x="70" y="8" width="160" height="14" rx="4" className="fill-[#14171C] dark:fill-[#F0F4F8]" />
          <rect x="70" y="28" width="210" height="8" rx="2" className="fill-[#5B6270] dark:fill-[#8E97A8]" opacity="0.7" />
          <rect x="70" y="40" width="120" height="7" rx="2" fill="#2E86DE" opacity="0.9" />
        </g>

        <line x1="25" y1="88" x2="375" y2="88" className="stroke-[#E5E1D8] dark:stroke-[#242B38]" strokeWidth="1.5" />

        {/* REGION 1: Semantic Skill Cross-Examination (Y: 100 - 210) */}
        <g transform="translate(25, 100)">
          <rect width="350" height="110" rx="10" className="fill-[#F7F5EF] dark:fill-[#1C222E] stroke-[#E5E1D8] dark:stroke-[#242B38]" strokeWidth="1.2" />
          <text x="16" y="26" fontFamily="IBM Plex Mono" fontSize="10" fontWeight="600" className="fill-[#5B6270] dark:fill-[#8E97A8]">
            01 · SEMANTIC SKILL MATRIX
          </text>
          <g transform="translate(16, 42)">
            <rect width="80" height="24" rx="5" className="fill-white dark:fill-[#141820] stroke-[#E5E1D8] dark:stroke-[#242B38]" />
            <text x="10" y="16" fontFamily="IBM Plex Mono" fontSize="9" className="fill-[#14171C] dark:fill-[#F0F4F8]">React.js</text>
            <rect x="90" width="105" height="24" rx="5" className="fill-white dark:fill-[#141820] stroke-[#E5E1D8] dark:stroke-[#242B38]" />
            <text x="100" y="16" fontFamily="IBM Plex Mono" fontSize="9" className="fill-[#14171C] dark:fill-[#F0F4F8]">Node.js / TS</text>
            <rect x="205" width="95" height="24" rx="5" className="fill-white dark:fill-[#141820] stroke-[#E5E1D8] dark:stroke-[#242B38]" />
            <text x="215" y="16" fontFamily="IBM Plex Mono" fontSize="9" className="fill-[#14171C] dark:fill-[#F0F4F8]">PostgreSQL</text>
          </g>
          <rect x="16" y="78" width="280" height="8" rx="2" className="fill-[#5B6270] dark:fill-[#8E97A8]" opacity="0.35" />

          {/* Region 1 Ignition Glow Overlay */}
          <g ref={svgRefs.regionGlowRefs[0]} opacity="0">
            <rect width="350" height="110" rx="10" fill="#12925F" fillOpacity="0.12" stroke="#12925F" strokeWidth="2.5" filter="url(#glowGreen)" />
          </g>
          {/* Beat 1 White Flash Overlay */}
          <g ref={svgRefs.regionFlashRefs[0]} opacity="0">
            <rect width="350" height="110" rx="10" fill="#FFFFFF" fillOpacity="0.85" />
          </g>

          {/* Region 1 Verdict Icon */}
          <g ref={svgRefs.regionIconRefs[0]} transform="translate(310, 36)" opacity="0">
            <circle cx="14" cy="14" r="16" fill="#12925F" className="glow-verified" />
            <path d="M8 14l4 4L20 9" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>

        {/* REGION 2: Dual-Signal AI Text Detection (Y: 230 - 340) */}
        <g transform="translate(25, 230)">
          <rect width="350" height="110" rx="10" className="fill-[#F7F5EF] dark:fill-[#1C222E] stroke-[#E5E1D8] dark:stroke-[#242B38]" strokeWidth="1.2" />
          <text x="16" y="26" fontFamily="IBM Plex Mono" fontSize="10" fontWeight="600" className="fill-[#5B6270] dark:fill-[#8E97A8]">
            02 · LINGUISTIC TEXT SYNTHESIS
          </text>
          <rect x="16" y="42" width="300" height="8" rx="2" className="fill-[#5B6270] dark:fill-[#8E97A8]" opacity="0.4" />
          <rect x="16" y="58" width="260" height="8" rx="2" className="fill-[#5B6270] dark:fill-[#8E97A8]" opacity="0.4" />
          <rect x="16" y="74" width="230" height="8" rx="2" className="fill-[#5B6270] dark:fill-[#8E97A8]" opacity="0.4" />

          {/* Region 2 Ignition Glow Overlay */}
          <g ref={svgRefs.regionGlowRefs[1]} opacity="0">
            <rect width="350" height="110" rx="10" fill="#C97A1D" fillOpacity="0.12" stroke="#C97A1D" strokeWidth="2.5" filter="url(#glowAmber)" />
          </g>
          {/* Beat 1 White Flash Overlay */}
          <g ref={svgRefs.regionFlashRefs[1]} opacity="0">
            <rect width="350" height="110" rx="10" fill="#FFFFFF" fillOpacity="0.85" />
          </g>

          {/* Region 2 Verdict Icon */}
          <g ref={svgRefs.regionIconRefs[1]} transform="translate(310, 36)" opacity="0">
            <circle cx="14" cy="14" r="16" fill="#C97A1D" className="glow-partial" />
            <path d="M14 7l7 13H7l7-13z" fill="#FFFFFF" />
            <path d="M14 13v3M14 19h.01" stroke="#C97A1D" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>

        {/* REGION 3: Cross-Candidate Plagiarism Detection (Y: 360 - 470) */}
        <g transform="translate(25, 360)">
          <rect width="350" height="110" rx="10" className="fill-[#F7F5EF] dark:fill-[#1C222E] stroke-[#E5E1D8] dark:stroke-[#242B38]" strokeWidth="1.2" />
          <text x="16" y="26" fontFamily="IBM Plex Mono" fontSize="10" fontWeight="600" className="fill-[#5B6270] dark:fill-[#8E97A8]">
            03 · REPOSITORY EMBEDDING COSINE MATCH
          </text>
          <g transform="translate(16, 42)">
            <rect width="150" height="32" rx="6" className="fill-white dark:fill-[#141820] stroke-[#E5E1D8] dark:stroke-[#242B38]" />
            <text x="10" y="20" fontFamily="IBM Plex Mono" fontSize="9" className="fill-[#5B6270] dark:fill-[#8E97A8]">github.com/alex/core-api</text>
            <rect x="160" width="150" height="32" rx="6" className="fill-white dark:fill-[#141820] stroke-[#E5E1D8] dark:stroke-[#242B38]" />
            <text x="170" y="20" fontFamily="IBM Plex Mono" fontSize="9" className="fill-[#5B6270] dark:fill-[#8E97A8]">github.com/alex/auth-v2</text>
          </g>

          {/* Region 3 Ignition Glow Overlay */}
          <g ref={svgRefs.regionGlowRefs[2]} opacity="0">
            <rect width="350" height="110" rx="10" fill="#12925F" fillOpacity="0.12" stroke="#12925F" strokeWidth="2.5" filter="url(#glowGreen)" />
          </g>
          {/* Beat 1 White Flash Overlay */}
          <g ref={svgRefs.regionFlashRefs[2]} opacity="0">
            <rect width="350" height="110" rx="10" fill="#FFFFFF" fillOpacity="0.85" />
          </g>

          {/* Region 3 Verdict Icon */}
          <g ref={svgRefs.regionIconRefs[2]} transform="translate(310, 36)" opacity="0">
            <circle cx="14" cy="14" r="16" fill="#12925F" className="glow-verified" />
            <path d="M8 14l4 4L20 9" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>

        {/* REGION 4: Chronological Consistency Engine (Y: 490 - 600) */}
        <g transform="translate(25, 490)">
          <rect width="350" height="110" rx="10" className="fill-[#F7F5EF] dark:fill-[#1C222E] stroke-[#E5E1D8] dark:stroke-[#242B38]" strokeWidth="1.2" />
          <text x="16" y="26" fontFamily="IBM Plex Mono" fontSize="10" fontWeight="600" className="fill-[#5B6270] dark:fill-[#8E97A8]">
            04 · CHRONOLOGICAL TIMELINE
          </text>
          <g transform="translate(16, 52)">
            <line x1="10" y1="16" x2="290" y2="16" className="stroke-[#E5E1D8] dark:stroke-[#242B38]" strokeWidth="2.5" />
            <circle cx="20" cy="16" r="6" fill="#12925F" />
            <circle cx="110" cy="16" r="6" fill="#12925F" />
            <circle cx="200" cy="16" r="6" fill="#C4453B" />
            <circle cx="280" cy="16" r="6" fill="#C4453B" />
          </g>

          {/* Region 4 Ignition Glow Overlay */}
          <g ref={svgRefs.regionGlowRefs[3]} opacity="0">
            <rect width="350" height="110" rx="10" fill="#C4453B" fillOpacity="0.12" stroke="#C4453B" strokeWidth="2.5" filter="url(#glowRed)" />
          </g>
          {/* Beat 1 White Flash Overlay */}
          <g ref={svgRefs.regionFlashRefs[3]} opacity="0">
            <rect width="350" height="110" rx="10" fill="#FFFFFF" fillOpacity="0.85" />
          </g>

          {/* Region 4 Verdict Icon */}
          <g ref={svgRefs.regionIconRefs[3]} transform="translate(310, 36)" opacity="0">
            <circle cx="14" cy="14" r="16" fill="#C4453B" className="glow-flagged" />
            <path d="M9 9l10 10M19 9l-10 10" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>

        {/* REGION 5: Visual Adversarial Injection Audit (Y: 620 - 730) */}
        <g transform="translate(25, 620)">
          <rect width="350" height="110" rx="10" className="fill-[#F7F5EF] dark:fill-[#1C222E] stroke-[#E5E1D8] dark:stroke-[#242B38]" strokeWidth="1.2" strokeDasharray="4 4" />
          <text x="16" y="26" fontFamily="IBM Plex Mono" fontSize="10" fontWeight="600" className="fill-[#5B6270] dark:fill-[#8E97A8]">
            05 · PDF LAYER & FONT STREAM AUDIT
          </text>
          <text x="16" y="50" fontFamily="IBM Plex Mono" fontSize="9" fill="#C4453B" fontWeight="600">
            RAW METADATA: 1,400+ HIDDEN TAGS DETECTED
          </text>
          <rect x="16" y="62" width="280" height="14" rx="3" fill="#C4453B" opacity="0.18" />

          {/* Region 5 Ignition Glow Overlay */}
          <g ref={svgRefs.regionGlowRefs[4]} opacity="0">
            <rect width="350" height="110" rx="10" fill="#C4453B" fillOpacity="0.15" stroke="#C4453B" strokeWidth="2.5" filter="url(#glowRed)" />
          </g>
          {/* Beat 1 White Flash Overlay */}
          <g ref={svgRefs.regionFlashRefs[4]} opacity="0">
            <rect width="350" height="110" rx="10" fill="#FFFFFF" fillOpacity="0.85" />
          </g>

          {/* Region 5 Verdict Icon */}
          <g ref={svgRefs.regionIconRefs[4]} transform="translate(310, 36)" opacity="0">
            <circle cx="14" cy="14" r="16" fill="#C4453B" className="glow-flagged" />
            <path d="M9 9l10 10M19 9l-10 10" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          </g>
        </g>

        {/* THE SCAN BEAM (Laser Band) */}
        <g ref={svgRefs.scanBeamRef} transform="translate(0, 40)" opacity="1">
          {/* Laser beam bar */}
          <rect x="15" y="0" width="370" height="6" rx="3" fill="#2E86DE" className="glow-scan" />
          {/* Laser trail gradient */}
          <rect x="15" y="-36" width="370" height="36" fill="url(#beamTrail)" opacity="0.4" />
          <defs>
            <linearGradient id="beamTrail" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2E86DE" stopOpacity="0" />
              <stop offset="100%" stopColor="#2E86DE" stopOpacity="0.95" />
            </linearGradient>
          </defs>
        </g>
      </svg>
    </div>
  );
};
