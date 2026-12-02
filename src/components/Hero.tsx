import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useMagnetic } from '../hooks/useMagnetic';
import { HeroDocumentSvg } from './HeroDocumentSvg';
import { ShieldAlert, ArrowDown, Zap, FileSearch } from 'lucide-react';

export const Hero: React.FC = () => {
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useMagnetic<HTMLButtonElement>(0.4);

  useEffect(() => {
    if (!headlineRef.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // Character split animation using signature instrument easing curve
    const titleText = "VeriCV";
    headlineRef.current.innerHTML = titleText
      .split("")
      .map(
        (char) =>
          `<span class="inline-block opacity-0 translate-y-8 transform transition-transform text-[#14171C] dark:text-[#F0F4F8]">${char}</span>`
      )
      .join("");

    const chars = headlineRef.current.querySelectorAll("span");

    const ctx = gsap.context(() => {
      gsap.to(chars, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.07,
        ease: "cubic-bezier(0.16, 1, 0.3, 1)",
        delay: 0.1
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const scrollToDemo = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById('live-demo');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-[95vh] flex flex-col justify-center items-center py-20 md:py-28 px-6 sm:px-8 max-w-[1250px] mx-auto text-center"
    >
      {/* Background ambient radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-gradient-to-tr from-[#2E86DE]/15 via-[#12925F]/8 to-transparent rounded-full blur-3xl pointer-events-none -z-10 dark:from-[#3B82F6]/20 dark:via-[#10B981]/10" />

      {/* Eyebrow badge */}
      <div className="inline-flex items-center gap-3 px-5 sm:px-6 py-2.5 mb-8 md:mb-10 rounded-full bg-[#FFFFFF] dark:bg-[#141820] border border-[#E5E1D8] dark:border-[#242B38] shadow-sm">
        <span className="h-2 w-2 rounded-full bg-[#2E86DE] dark:bg-[#3B82F6] animate-pulse" />
        <span className="font-mono text-xs font-bold tracking-widest text-[#5B6270] dark:text-[#8E97A8] uppercase">
          INTELLIFY 4.0 · PROBLEM ALPHA403
        </span>
      </div>

      {/* Main Fluid Headline */}
      <h1
        ref={headlineRef}
        className="font-display text-fluid-hero font-bold tracking-tight text-[#14171C] dark:text-[#F0F4F8] mb-6 md:mb-8 max-w-5xl"
      >
        VeriCV
      </h1>

      {/* Subhead */}
      <p className="font-body text-fluid-subhead font-medium text-[#5B6270] dark:text-[#8E97A8] max-w-3xl mb-8 md:mb-10 leading-relaxed px-4">
        AI-powered semantic fraud detection system for technical recruitment.
      </p>

      {/* Trust Badge Row (Honest facts: $2B+ Annual Fraud Loss / 5 Signals / <60s Audit) */}
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-[#5B6270] dark:text-[#8E97A8] text-xs sm:text-base mb-12 md:mb-16">
        <div className="flex items-center gap-3 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-[#FFFFFF] dark:bg-[#141820] border border-[#E5E1D8] dark:border-[#242B38] shadow-sm">
          <ShieldAlert className="w-4 sm:w-5 h-4 sm:h-5 text-[#C4453B] shrink-0" />
          <span><strong className="text-[#14171C] dark:text-[#F0F4F8] font-bold">$2B+</strong> Annual Fraud Loss</span>
        </div>

        <div className="flex items-center gap-3 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-[#FFFFFF] dark:bg-[#141820] border border-[#E5E1D8] dark:border-[#242B38] shadow-sm">
          <FileSearch className="w-4 sm:w-5 h-4 sm:h-5 text-[#2E86DE] shrink-0" />
          <span><strong className="text-[#14171C] dark:text-[#F0F4F8] font-bold">5</strong> Fraud Signals Audit</span>
        </div>

        <div className="flex items-center gap-3 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-[#FFFFFF] dark:bg-[#141820] border border-[#E5E1D8] dark:border-[#242B38] shadow-sm">
          <Zap className="w-4 sm:w-5 h-4 sm:h-5 text-[#12925F] shrink-0" />
          <span><strong className="text-[#14171C] dark:text-[#F0F4F8] font-bold">&lt;60s</strong> Automated Verification</span>
        </div>
      </div>

      {/* CTA Button */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-6 mb-16 md:mb-20">
        <button
          ref={buttonRef}
          onClick={scrollToDemo}
          data-cursor="SCAN"
          className="group relative inline-flex items-center gap-3 px-8 sm:px-10 py-4 sm:py-5 rounded-2xl bg-[#14171C] text-[#F7F5EF] dark:bg-[#F0F4F8] dark:text-[#14171C] font-mono text-xs sm:text-sm font-bold tracking-wide shadow-xl hover:shadow-2xl hover:bg-[#2E86DE] dark:hover:bg-[#3B82F6] dark:hover:text-white transition-all duration-300 cursor-pointer"
        >
          <span>TRY THE DEMO</span>
          <ArrowDown className="w-4 sm:w-5 h-4 sm:h-5 group-hover:translate-y-1 transition-transform duration-200" />
        </button>

        <a
          href="#pipeline"
          className="font-mono text-xs sm:text-sm font-bold tracking-wide text-[#5B6270] dark:text-[#8E97A8] hover:text-[#14171C] dark:hover:text-[#F0F4F8] transition-colors py-3 px-5 rounded-2xl hover:bg-[#14171C]/5 dark:hover:bg-[#F0F4F8]/10"
        >
          EXPLORE THE 5-STAGE PIPELINE ↓
        </a>
      </div>

      {/* Hero SVG Document (Enlarged 25-30% as clear focal point, centered idle float) */}
      <div className="w-full max-w-[620px] pt-6 mx-auto">
        <HeroDocumentSvg />
      </div>
    </section>
  );
};
