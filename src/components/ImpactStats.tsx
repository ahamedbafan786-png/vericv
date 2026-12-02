import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Zap, Clock, ShieldCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface StatItem {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
}

const STATS: StatItem[] = [
  {
    id: 'cost',
    value: 2,
    prefix: '$',
    suffix: 'B+',
    label: 'Annual Industry Loss',
    sublabel: 'Estimated cost of recruitment fraud worldwide',
    icon: <Zap className="w-6 h-6 text-[#C4453B] dark:text-[#EF4444]" />
  },
  {
    id: 'signals',
    value: 5,
    prefix: '',
    suffix: ' Signals',
    label: 'Deep Audit Pipeline',
    sublabel: 'Semantic skill, perplexity, embedding, timeline & PDF layers',
    icon: <ShieldCheck className="w-6 h-6 text-[#12925F] dark:text-[#10B981]" />
  },
  {
    id: 'time',
    value: 60,
    prefix: '<',
    suffix: 's',
    label: 'Verification Speed',
    sublabel: 'Reduces multi-week manual vetting down to seconds',
    icon: <Clock className="w-6 h-6 text-[#2E86DE] dark:text-[#3B82F6]" />
  }
];

export const ImpactStats: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [counts, setCounts] = useState<number[]>([0, 0, 0]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCounts(STATS.map((s) => s.value));
      return;
    }

    const ctx = gsap.context(() => {
      const targets = { v0: 0, v1: 0, v2: 0 };

      gsap.to(targets, {
        v0: STATS[0].value,
        v1: STATS[1].value,
        v2: STATS[2].value,
        duration: 1.8,
        ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%'
        },
        onUpdate: () => {
          setCounts([
            Math.round(targets.v0),
            Math.round(targets.v1),
            Math.round(targets.v2)
          ]);
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="impact"
      className="relative bg-[#F7F5EF] dark:bg-[#0A0D12] py-20 md:py-28 border-t border-[#E5E1D8] dark:border-[#242B38] transition-colors duration-500 select-none"
    >
      <div className="max-w-[1250px] mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 rounded-full bg-[#FFFFFF] dark:bg-[#141820] border border-[#E5E1D8] dark:border-[#242B38] shadow-xs">
            <Award className="w-4 h-4 text-[#12925F] dark:text-[#10B981]" />
            <span className="font-mono text-xs font-semibold text-[#5B6270] dark:text-[#8E97A8] uppercase tracking-wider">
              QUANTIFIABLE IMPACT
            </span>
          </div>
          <h2 className="font-display text-fluid-section font-bold text-[#14171C] dark:text-[#F0F4F8] tracking-tight mb-4">
            Restoring Trust to Technical Hiring
          </h2>
          <p className="font-body text-base sm:text-lg text-[#5B6270] dark:text-[#8E97A8]">
            Transforming vulnerable screening pipelines into tamper-proof verification engines.
          </p>
        </div>

        {/* 3 Count-up Stat Cards (Non-fabricated real facts) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {STATS.map((st, idx) => (
            <div
              key={st.id}
              className="card-elevated p-8 rounded-3xl text-center flex flex-col items-center justify-center"
            >
              <div className="p-4 rounded-2xl bg-[#F7F5EF] dark:bg-[#1C222E] border border-[#E5E1D8] dark:border-[#242B38] mb-5">
                {st.icon}
              </div>

              <div className="font-mono text-4xl sm:text-5xl font-bold text-[#14171C] dark:text-[#F0F4F8] mb-3 tracking-tight">
                {st.prefix}
                {counts[idx]}
                {st.suffix}
              </div>

              <h3 className="font-display text-xl font-bold text-[#14171C] dark:text-[#F0F4F8] mb-1.5">
                {st.label}
              </h3>

              <p className="font-body text-xs sm:text-sm text-[#5B6270] dark:text-[#8E97A8] leading-relaxed">
                {st.sublabel}
              </p>
            </div>
          ))}
        </div>

        {/* Tech Credits & Team Attribution Banner */}
        <div className="card-elevated p-8 sm:p-10 rounded-3xl text-center">
          <p className="font-mono text-xs font-bold text-[#2E86DE] dark:text-[#3B82F6] tracking-widest uppercase mb-3">
            TECHNICAL ARCHITECTURE & CREDITS
          </p>

          <p className="font-mono text-sm sm:text-base font-semibold text-[#14171C] dark:text-[#F0F4F8] mb-6">
            React · Vite · TypeScript · Tailwind CSS · GSAP · Lenis · Lucide Icons
          </p>

          <div className="pt-6 border-t border-[#E5E1D8] dark:border-[#242B38] max-w-2xl mx-auto">
            <span className="font-mono text-xs text-[#5B6270] dark:text-[#8E97A8] block mb-1.5">
              BUILT FOR INTELLIFY 4.0 HACKATHON · MARWADI UNIVERSITY
            </span>
            <span className="font-mono text-xs font-bold text-[#14171C] dark:text-[#F0F4F8] uppercase tracking-wider">
              TEAM NOCTURNAL BEINGS — Mayank Raj · Mukhtar Bafan · Arpit Bala · Utsav Sanghani
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
