import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PipelineDocumentSvg } from './PipelineDocumentSvg';
import { CheckCircle2, AlertTriangle, XCircle, Search } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface PipelineStageInfo {
  num: string;
  title: string;
  description: string;
  verdict: string;
  verdictType: 'verified' | 'partial' | 'flagged';
  icon: React.ReactNode;
}

const STAGES: PipelineStageInfo[] = [
  {
    num: '01',
    title: 'Semantic Skill Cross-Examination',
    description: 'Gemini deep-reads claimed skills against actual project commit density and pull request diffs; four-tier verdict mapping.',
    verdict: 'VERIFIED EVIDENCE',
    verdictType: 'verified',
    icon: <CheckCircle2 className="w-4 h-4 text-[#12925F] dark:text-[#10B981]" />
  },
  {
    num: '02',
    title: 'Dual-Signal AI Text Detection',
    description: 'Local RoBERTa detector + Gemini linguistic perplexity analysis, computing a weighted composite human authorship score.',
    verdict: 'PARTIAL ANOMALY',
    verdictType: 'partial',
    icon: <AlertTriangle className="w-4 h-4 text-[#C97A1D] dark:text-[#F59E0B]" />
  },
  {
    num: '03',
    title: 'Cross-Candidate Plagiarism Detection',
    description: 'High-dimensional semantic embeddings + cosine similarity matrix across all applicant submissions to detect cloned repos.',
    verdict: 'VERIFIED UNIQUE',
    verdictType: 'verified',
    icon: <CheckCircle2 className="w-4 h-4 text-[#12925F] dark:text-[#10B981]" />
  },
  {
    num: '04',
    title: 'Chronological Consistency Engine',
    description: 'Algorithmic timeline validation flagging overlapping full-time roles, impossible graduation sequences, and date mismatches.',
    verdict: 'TIMELINE CONTRADICTION',
    verdictType: 'flagged',
    icon: <XCircle className="w-4 h-4 text-[#C4453B] dark:text-[#EF4444]" />
  },
  {
    num: '05',
    title: 'Visual Adversarial Injection Audit',
    description: 'Deep PDF layer parser detecting 0.5pt hidden white-text keyword dumps, prompt injections, and invisible font encodings.',
    verdict: 'CRITICAL INJECTION FLAGGED',
    verdictType: 'flagged',
    icon: <XCircle className="w-4 h-4 text-[#C4453B] dark:text-[#EF4444]" />
  }
];

interface PipelineProps {
  onProgressUpdate?: (stageText: string, percent: number, isVisible: boolean) => void;
}

export const Pipeline: React.FC<PipelineProps> = ({ onProgressUpdate }) => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const cardBoxRef = useRef<HTMLDivElement | null>(null);

  // SVG Refs
  const svgContainerRef = useRef<SVGSVGElement | null>(null);
  const scanBeamRef = useRef<SVGGElement | null>(null);

  const glowRef0 = useRef<SVGGElement | null>(null);
  const glowRef1 = useRef<SVGGElement | null>(null);
  const glowRef2 = useRef<SVGGElement | null>(null);
  const glowRef3 = useRef<SVGGElement | null>(null);
  const glowRef4 = useRef<SVGGElement | null>(null);

  const flashRef0 = useRef<SVGGElement | null>(null);
  const flashRef1 = useRef<SVGGElement | null>(null);
  const flashRef2 = useRef<SVGGElement | null>(null);
  const flashRef3 = useRef<SVGGElement | null>(null);
  const flashRef4 = useRef<SVGGElement | null>(null);

  const iconRef0 = useRef<SVGGElement | null>(null);
  const iconRef1 = useRef<SVGGElement | null>(null);
  const iconRef2 = useRef<SVGGElement | null>(null);
  const iconRef3 = useRef<SVGGElement | null>(null);
  const iconRef4 = useRef<SVGGElement | null>(null);

  const glowRefs = [glowRef0, glowRef1, glowRef2, glowRef3, glowRef4];
  const flashRefs = [flashRef0, flashRef1, flashRef2, flashRef3, flashRef4];
  const iconRefs = [iconRef0, iconRef1, iconRef2, iconRef3, iconRef4];

  const updateScannerAndIgnition = (progress: number) => {
    const startY = 40;
    const endY = 675;

    // 1. Move scan beam 1:1 with scroll progress
    const currentBeamY = startY + progress * (endY - startY);
    if (scanBeamRef.current) {
      gsap.set(scanBeamRef.current, {
        attr: { transform: `translate(0, ${currentBeamY})` }
      });
    }

    // 2. Tactile 3-Beat Light-Signal Ignition Sequence
    const regionRanges = [
      { start: 0.04, flashPeak: 0.10, glowPeak: 0.16, end: 0.20 },
      { start: 0.22, flashPeak: 0.28, glowPeak: 0.34, end: 0.40 },
      { start: 0.42, flashPeak: 0.48, glowPeak: 0.54, end: 0.60 },
      { start: 0.62, flashPeak: 0.68, glowPeak: 0.74, end: 0.80 },
      { start: 0.82, flashPeak: 0.88, glowPeak: 0.94, end: 0.98 }
    ];

    regionRanges.forEach((range, idx) => {
      const glowEl = glowRefs[idx]?.current;
      const flashEl = flashRefs[idx]?.current;
      const iconEl = iconRefs[idx]?.current;

      if (glowEl && flashEl && iconEl) {
        if (progress < range.start) {
          gsap.set(flashEl, { opacity: 0 });
          gsap.set(glowEl, { opacity: 0 });
          gsap.set(iconEl, { opacity: 0, transform: 'scale(0.3)' });
        } else if (progress >= range.start && progress <= range.flashPeak) {
          const flashFactor = (progress - range.start) / (range.flashPeak - range.start);
          gsap.set(flashEl, { opacity: Math.sin(flashFactor * Math.PI) * 0.9 });
          gsap.set(glowEl, { opacity: flashFactor * 0.5 });
          gsap.set(iconEl, { opacity: flashFactor, transform: `scale(${0.3 + flashFactor * 0.95})` });
        } else if (progress > range.flashPeak && progress <= range.glowPeak) {
          const glowFactor = (progress - range.flashPeak) / (range.glowPeak - range.flashPeak);
          gsap.set(flashEl, { opacity: (1 - glowFactor) * 0.4 });
          gsap.set(glowEl, { opacity: 0.5 + glowFactor * 0.4 });
          gsap.set(iconEl, { opacity: 1, transform: 'scale(1)' });
        } else {
          gsap.set(flashEl, { opacity: 0 });
          gsap.set(glowEl, { opacity: 0.85 });
          gsap.set(iconEl, { opacity: 1, transform: 'scale(1)' });
        }
      }
    });

    // 3. Update Telemetry Counter
    const stageIndex = Math.min(5, Math.floor(progress * 5) + 1);
    const stageText = `STAGE 0${stageIndex} / 05`;
    const auditPercent = Math.min(100, progress * 100);

    onProgressUpdate?.(stageText, auditPercent, true);
  };

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 1024px)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!sectionRef.current) return;

    if (isMobile || prefersReduced) {
      const cards = sectionRef.current.querySelectorAll('.pipeline-card');
      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );

        if (glowRefs[idx]?.current && iconRefs[idx]?.current) {
          gsap.to(glowRefs[idx].current, { opacity: 0.85, duration: 0.5 });
          gsap.to(iconRefs[idx].current, { opacity: 1, scale: 1, duration: 0.5 });
        }
      });
      return;
    }

    const section = sectionRef.current;

    const ctx = gsap.context(() => {
      // Clean 1:1 ScrollTrigger for Laser Beam & Ignition Sequence
      const trigger = ScrollTrigger.create({
        trigger: section,
        start: 'top 65%',
        end: 'bottom 35%',
        scrub: 0.5,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          updateScannerAndIgnition(self.progress);
        },
        onToggle: (self) => {
          onProgressUpdate?.('STAGE 01 / 05', 0, self.isActive);
        }
      });

      return () => trigger.kill();
    }, section);

    return () => ctx.revert();
  }, [onProgressUpdate]);

  return (
    <section
      ref={sectionRef}
      id="pipeline"
      className="relative bg-[#F7F5EF] dark:bg-[#0A0D12] py-16 md:py-24 transition-colors duration-500 select-none"
    >
      <div className="w-full max-w-[1250px] mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 mb-4 rounded-full bg-[#FFFFFF] dark:bg-[#141820] border border-[#E5E1D8] dark:border-[#242B38] shadow-xs">
            <Search className="w-4 h-4 text-[#2E86DE] dark:text-[#3B82F6]" />
            <span className="font-mono text-xs font-bold text-[#5B6270] dark:text-[#8E97A8] uppercase tracking-wider">
              VERIFIED ENGINE ARCHITECTURE
            </span>
          </div>
          <h2 className="font-display text-fluid-section font-bold text-[#14171C] dark:text-[#F0F4F8] tracking-tight mb-4">
            The 5-Stage Forensic Audit Pipeline
          </h2>
          <p className="font-body text-xs sm:text-base text-[#5B6270] dark:text-[#8E97A8]">
            Scroll through the section to trigger the real-time laser beam audit and stage ignition.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start py-2 md:py-4"
        >
          {/* Left Column: SVG Document */}
          <div id="pipeline-document" className="lg:col-span-5 flex justify-center items-center lg:sticky lg:top-28">
            <PipelineDocumentSvg
              svgRefs={{
                containerRef: svgContainerRef,
                scanBeamRef: scanBeamRef,
                regionGlowRefs: glowRefs,
                regionFlashRefs: flashRefs,
                regionIconRefs: iconRefs
              }}
            />
          </div>

          {/* Right Column: All 5 Stage Cards in Full View */}
          <div
            ref={cardBoxRef}
            className="lg:col-span-7 flex flex-col gap-4"
          >
            {STAGES.map((stage) => (
              <div
                key={stage.num}
                className={`pipeline-card relative p-5 sm:p-6 rounded-2xl border transition-all duration-300 ${
                  stage.verdictType === 'verified'
                    ? 'border-l-4 border-l-[#12925F] dark:border-l-[#10B981] bg-[#FFFFFF] dark:bg-[#141820] border-[#E5E1D8] dark:border-[#242B38]'
                    : stage.verdictType === 'partial'
                    ? 'border-l-4 border-l-[#C97A1D] dark:border-l-[#F59E0B] bg-[#FFFFFF] dark:bg-[#141820] border-[#E5E1D8] dark:border-[#242B38]'
                    : 'border-l-4 border-l-[#C4453B] dark:border-l-[#EF4444] bg-[#FFFFFF] dark:bg-[#141820] border-[#E5E1D8] dark:border-[#242B38]'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#2E86DE] dark:text-[#3B82F6] bg-[#2E86DE]/10 dark:bg-[#3B82F6]/15 px-3 py-1 rounded-lg">
                      STAGE {stage.num}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-xs font-bold px-3 py-1 rounded-lg border ${
                        stage.verdictType === 'verified'
                          ? 'bg-[#12925F]/15 border-[#12925F]/30 text-[#12925F] dark:text-[#10B981]'
                          : stage.verdictType === 'partial'
                          ? 'bg-[#C97A1D]/15 border-[#C97A1D]/30 text-[#C97A1D] dark:text-[#F59E0B]'
                          : 'bg-[#C4453B]/15 border-[#C4453B]/30 text-[#C4453B] dark:text-[#EF4444]'
                      }`}
                    >
                      {stage.icon}
                      <span>{stage.verdict}</span>
                    </span>
                  </div>
                </div>

                <h3 className="font-display text-base sm:text-xl font-bold text-[#14171C] dark:text-[#F0F4F8] mb-1.5">
                  {stage.title}
                </h3>

                <p className="font-body text-xs sm:text-sm text-[#5B6270] dark:text-[#8E97A8] leading-relaxed">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
