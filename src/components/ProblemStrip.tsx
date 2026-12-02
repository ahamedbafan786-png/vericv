import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Bot, Copy, TrendingUp, EyeOff, Users, AlertOctagon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface VectorCard {
  id: string;
  num: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  tag: string;
  accentColor: string;
}

const ATTACK_VECTORS: VectorCard[] = [
  {
    id: 'ai-resumes',
    num: '01',
    title: 'AI-Generated Resumes',
    description: 'LLM-synthesized work histories crafted to bypass keyword ATS filters while masking true capability gaps.',
    icon: <Bot className="w-6 h-6 text-[#C4453B] dark:text-[#EF4444]" />,
    tag: 'SYNTHETIC TEXT',
    accentColor: 'border-l-[#C4453B] dark:border-l-[#EF4444]'
  },
  {
    id: 'plagiarism',
    num: '02',
    title: 'Plagiarized Portfolios',
    description: 'Copy-pasting high-star open source repositories and claiming primary authorship of complex backend architectures.',
    icon: <Copy className="w-6 h-6 text-[#C97A1D] dark:text-[#F59E0B]" />,
    tag: 'CODE PLAGIARISM',
    accentColor: 'border-l-[#C97A1D] dark:border-l-[#F59E0B]'
  },
  {
    id: 'skill-inflation',
    num: '03',
    title: 'Unbacked Skill Inflation',
    description: 'Listing enterprise tech stacks like Kubernetes, Rust, or Distributed Systems with zero commit or PR evidence.',
    icon: <TrendingUp className="w-6 h-6 text-[#C97A1D] dark:text-[#F59E0B]" />,
    tag: 'EVIDENCE GAP',
    accentColor: 'border-l-[#C97A1D] dark:border-l-[#F59E0B]'
  },
  {
    id: 'adversarial-text',
    num: '04',
    title: 'Adversarial White-Text',
    description: 'Embedding 0.5pt white font keyword dumps inside PDF layers to silently manipulate automated scoring algorithms.',
    icon: <EyeOff className="w-6 h-6 text-[#C4453B] dark:text-[#EF4444]" />,
    tag: 'PROMPT INJECTION',
    accentColor: 'border-l-[#C4453B] dark:border-l-[#EF4444]'
  },
  {
    id: 'collusion',
    num: '05',
    title: 'Candidate Collusion',
    description: 'Syndicated networks using identical template structures and shared project repositories across multiple applicants.',
    icon: <Users className="w-6 h-6 text-[#C4453B] dark:text-[#EF4444]" />,
    tag: 'COHORT ANOMALY',
    accentColor: 'border-l-[#C4453B] dark:border-l-[#EF4444]'
  }
];

export const ProblemStrip: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isMobile || prefersReduced || !sectionRef.current || !trackRef.current) {
      return;
    }

    const section = sectionRef.current;
    const track = trackRef.current;

    const ctx = gsap.context(() => {
      const getScrollAmount = () => {
        return -(track.scrollWidth - window.innerWidth + 140);
      };

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: () => `+=${track.scrollWidth}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            // Signature spring velocity tilt
            const velocity = self.getVelocity() / 1200;
            const clampedVel = Math.max(-5, Math.min(5, velocity));
            gsap.to(track.children, {
              rotateZ: clampedVel * 0.6,
              skewX: clampedVel * 0.4,
              duration: 0.25,
              ease: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
              overwrite: 'auto'
            });
          }
        }
      });

      return () => tween.kill();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="problem"
      className="relative bg-[#F7F5EF] dark:bg-[#0A0D12] py-20 md:py-28 border-y border-[#E5E1D8] dark:border-[#242B38] overflow-hidden select-none transition-colors duration-500"
    >
      {/* Background Section Accent Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#2E86DE_1px,transparent_1px)] [background-size:24px_24px] opacity-15 dark:opacity-10 pointer-events-none" />

      {/* Section Header */}
      <div className="max-w-[1250px] mx-auto px-6 sm:px-8 mb-12 md:mb-16 relative z-10">
        <div className="inline-flex items-center gap-2.5 px-4 py-2 mb-4 rounded-full bg-[#FFFFFF] dark:bg-[#141820] border border-[#E5E1D8] dark:border-[#242B38] shadow-xs">
          <AlertOctagon className="w-4 h-4 text-[#C4453B]" />
          <span className="font-mono text-xs font-bold text-[#C4453B] uppercase tracking-wider">
            ATTACK VECTORS IN MODERN RECRUITMENT
          </span>
        </div>
        <h2 className="font-display text-fluid-section font-bold text-[#14171C] dark:text-[#F0F4F8] max-w-3xl leading-tight">
          Traditional ATS platforms are completely blind to sophisticated fraud.
        </h2>
      </div>

      {/* 5-Card Responsive Grid Container */}
      <div className="relative w-full z-10 max-w-[1250px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {ATTACK_VECTORS.map((item, idx) => (
            <div
              key={item.id}
              data-problem-card={idx}
              className={`group relative w-full bg-[#FFFFFF] dark:bg-[#141820] border border-[#E5E1D8] dark:border-[#242B38] border-l-4 ${item.accentColor} p-6 rounded-2xl shadow-lg dark:shadow-2xl hover:border-r-[#2E86DE] dark:hover:border-r-[#3B82F6] transition-all duration-300 transform-gpu hover:-translate-y-2 cursor-pointer flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <div className="p-3 rounded-xl bg-[#F7F5EF] dark:bg-[#0A0D12] border border-[#E5E1D8] dark:border-[#242B38]">
                      {item.icon}
                    </div>
                    <span className="font-mono text-[10px] font-bold text-[#5B6270] dark:text-[#8E97A8] tracking-wider px-2.5 py-1 bg-[#F7F5EF] dark:bg-[#0A0D12] rounded-lg border border-[#E5E1D8] dark:border-[#242B38]">
                      {item.tag}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-bold text-[#5B6270] dark:text-[#8E97A8]">
                    {item.num}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-[#14171C] dark:text-[#F0F4F8] mb-2.5 group-hover:text-[#2E86DE] dark:group-hover:text-[#3B82F6] transition-colors leading-snug">
                  {item.title}
                </h3>

                <p className="font-body text-xs text-[#5B6270] dark:text-[#8E97A8] leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5E1D8] dark:border-[#242B38] flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold text-[#C4453B] dark:text-[#EF4444]">
                  HIGH EXPLOIT VULNERABILITY
                </span>
                <span className="h-2 w-2 rounded-full bg-[#C4453B] dark:bg-[#EF4444] animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
