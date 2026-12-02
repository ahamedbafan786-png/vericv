import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LayoutDashboard, Activity, AlertOctagon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface SignalMetric {
  name: string;
  weight: number;
  color: string;
  darkColor: string;
  bg: string;
  status: string;
}

const SIGNALS: SignalMetric[] = [
  { name: 'Skill Risk', weight: 35, color: '#C4453B', darkColor: '#EF4444', bg: 'bg-[#C4453B] dark:bg-[#EF4444]', status: 'Unbacked claims detected' },
  { name: 'AI Text Perplexity', weight: 25, color: '#C97A1D', darkColor: '#F59E0B', bg: 'bg-[#C97A1D] dark:bg-[#F59E0B]', status: 'Synthesized phrasing score' },
  { name: 'Timeline Consistency', weight: 20, color: '#12925F', darkColor: '#10B981', bg: 'bg-[#12925F] dark:bg-[#10B981]', status: 'Timeline verified' },
  { name: 'PDF Layer Audit', weight: 20, color: '#C4453B', darkColor: '#EF4444', bg: 'bg-[#C4453B] dark:bg-[#EF4444]', status: '1,400+ Hidden tags found' }
];

export const DashboardPreview: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const gaugeCircleRef = useRef<SVGCircleElement | null>(null);
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      // Gauge Circle Stroke Dashoffset Animation with signature instrument ease
      if (gaugeCircleRef.current) {
        const circumference = 2 * Math.PI * 54;
        gsap.set(gaugeCircleRef.current, {
          strokeDasharray: circumference,
          strokeDashoffset: circumference
        });

        const targetOffset = circumference - (circumference * 78) / 100;

        if (prefersReduced) {
          gsap.set(gaugeCircleRef.current, { strokeDashoffset: targetOffset });
        } else {
          gsap.to(gaugeCircleRef.current, {
            strokeDashoffset: targetOffset,
            duration: 1.6,
            ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 75%'
            }
          });
        }
      }

      // Signal Bars Growth
      barRefs.current.forEach((bar, idx) => {
        if (bar) {
          const targetWidth = bar.getAttribute('data-weight') + '%';
          if (prefersReduced) {
            gsap.set(bar, { width: targetWidth });
          } else {
            gsap.fromTo(
              bar,
              { width: '0%' },
              {
                width: targetWidth,
                duration: 1.3,
                delay: idx * 0.15,
                ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
                scrollTrigger: {
                  trigger: containerRef.current,
                  start: 'top 75%'
                }
              }
            );
          }
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="dashboard"
      className="relative bg-[#F7F5EF] dark:bg-[#0A0D12] py-20 md:py-28 border-t border-[#E5E1D8] dark:border-[#242B38] transition-colors duration-500 select-none"
    >
      <div className="max-w-[1250px] mx-auto px-6 sm:px-8">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 rounded-full bg-[#FFFFFF] dark:bg-[#141820] border border-[#E5E1D8] dark:border-[#242B38] shadow-xs">
            <LayoutDashboard className="w-4 h-4 text-[#2E86DE] dark:text-[#3B82F6]" />
            <span className="font-mono text-xs font-semibold text-[#5B6270] dark:text-[#8E97A8] uppercase tracking-wider">
              ENTERPRISE TELEMETRY DASHBOARD
            </span>
          </div>
          <h2 className="font-display text-fluid-section font-bold text-[#14171C] dark:text-[#F0F4F8] tracking-tight mb-4">
            Unified Fraud Risk Score Engine
          </h2>
          <p className="font-body text-base sm:text-lg text-[#5B6270] dark:text-[#8E97A8]">
            Multi-signal scoring matrix aggregating skill evidence, perplexity analysis, embedding similarity, and structural document parsing.
          </p>
        </div>

        {/* Dashboard Frame (Card 3 Gradient Scanner in Light / Card 2 Dark HUD in Dark) */}
        <div id="risk-matrix-panel" className="card-elevated card-gradient-border p-8 sm:p-12 rounded-3xl">
          {/* Header row */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-8 border-b border-[#E5E1D8] dark:border-[#242B38] mb-10">
            <div className="flex items-center gap-3.5">
              <div className="p-3.5 rounded-2xl bg-[#F7F5EF] dark:bg-[#1C222E] border border-[#E5E1D8] dark:border-[#242B38]">
                <Activity className="w-6 h-6 text-[#2E86DE] dark:text-[#3B82F6]" />
              </div>
              <div>
                <span className="font-mono text-xs font-bold text-[#5B6270] dark:text-[#8E97A8] uppercase tracking-wider">
                  ACTIVE AUDIT ENGINE · VERICV 2.4
                </span>
                <h3 className="font-display text-xl font-bold text-[#14171C] dark:text-[#F0F4F8]">
                  Risk Score Composition Matrix
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F7F5EF] dark:bg-[#1C222E] border border-[#E5E1D8] dark:border-[#242B38]">
              <span className="h-2 w-2 rounded-full bg-[#12925F] dark:bg-[#10B981] animate-pulse" />
              <span className="font-mono text-xs font-bold text-[#14171C] dark:text-[#F0F4F8]">
                5-SIGNAL COMPOSITE ENGINE · VERIFIED
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* SVG Score Gauge (Left Column) */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-8 rounded-2xl bg-[#F7F5EF] dark:bg-[#1C222E] border border-[#E5E1D8] dark:border-[#242B38] shadow-inner">
              <div className="relative w-48 h-48 flex items-center justify-center mb-6">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                  {/* Background Track */}
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    className="stroke-[#E5E1D8] dark:stroke-[#242B38]"
                    strokeWidth="10"
                  />
                  {/* Animated Score Arc */}
                  <circle
                    ref={gaugeCircleRef}
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    className="stroke-[#C4453B] dark:stroke-[#EF4444] glow-flagged"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-mono text-5xl font-bold text-[#14171C] dark:text-[#F0F4F8]">
                    78
                  </span>
                  <span className="font-mono text-[11px] text-[#5B6270] dark:text-[#8E97A8] uppercase font-bold tracking-wider">
                    FRAUD RISK / 100
                  </span>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C4453B]/15 text-[#C4453B] dark:text-[#EF4444] font-mono text-xs font-bold border border-[#C4453B]/30">
                <AlertOctagon className="w-4 h-4" />
                <span>HIGH FRAUD RISK LEVEL</span>
              </span>
            </div>

            {/* 4 Signal Progress Bars (Right Column) */}
            <div className="lg:col-span-7 space-y-7">
              <h4 className="font-mono text-xs font-bold text-[#5B6270] dark:text-[#8E97A8] uppercase tracking-wider mb-2">
                FOUR-SIGNAL WEIGHT DISTRIBUTION
              </h4>

              {SIGNALS.map((sig, idx) => (
                <div key={sig.name} className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-mono font-semibold">
                    <span className="text-[#14171C] dark:text-[#F0F4F8] font-bold">{sig.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[#5B6270] dark:text-[#8E97A8]">{sig.status}</span>
                      <span className={`font-bold ${idx === 2 ? 'text-[#12925F] dark:text-[#10B981]' : idx === 1 ? 'text-[#C97A1D] dark:text-[#F59E0B]' : 'text-[#C4453B] dark:text-[#EF4444]'}`}>
                        {sig.weight}% WEIGHT
                      </span>
                    </div>
                  </div>

                  <div className="h-3.5 w-full bg-[#F7F5EF] dark:bg-[#1C222E] border border-[#E5E1D8] dark:border-[#242B38] rounded-full overflow-hidden p-0.5">
                    <div
                      ref={(el) => { barRefs.current[idx] = el; }}
                      data-weight={sig.weight * 2.5}
                      className={`h-full rounded-full transition-all ${sig.bg}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
