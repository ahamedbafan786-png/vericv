import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const DocumentJourney: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const proxiesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isMobile || prefersReduced) {
      return;
    }

    const ctx = gsap.context(() => {
      const heroDoc = document.getElementById('hero-document');
      const problemSection = document.getElementById('problem');
      const pipelineDoc = document.getElementById('pipeline-document');
      const problemCards = Array.from(document.querySelectorAll<HTMLElement>('[data-problem-card]'));
      const proxies = proxiesRef.current.filter(Boolean) as HTMLDivElement[];

      if (!heroDoc || !problemSection || !pipelineDoc || problemCards.length !== 5 || proxies.length !== 5) {
        return;
      }

      // Hard Gating Initial States:
      gsap.set(problemCards, { visibility: 'hidden', opacity: 0 });
      gsap.set(pipelineDoc, { visibility: 'hidden', opacity: 0 });
      gsap.set(proxies, { opacity: 0, pointerEvents: 'none' });

      // Dynamic document-relative grid region calculators for Hero Document
      const getHeroGridPos = (idx: number) => {
        const r = heroDoc.getBoundingClientRect();
        const scrollX = window.scrollX;
        const scrollY = window.scrollY;

        const regions = [
          { xRatio: 0.10, yRatio: 0.10, size: 120 }, // Top-Left (Header)
          { xRatio: 0.55, yRatio: 0.15, size: 120 }, // Top-Right (Contact/Metrics)
          { xRatio: 0.28, yRatio: 0.42, size: 130 }, // Center (Experience)
          { xRatio: 0.10, yRatio: 0.70, size: 120 }, // Bottom-Left (Skills)
          { xRatio: 0.55, yRatio: 0.78, size: 120 }, // Bottom-Right (Education)
        ];

        const reg = regions[idx] || regions[0];
        return {
          x: r.left + scrollX + r.width * reg.xRatio,
          y: r.top + scrollY + r.height * reg.yRatio,
          width: reg.size,
          height: reg.size,
        };
      };

      const getCardDocPos = (card: HTMLElement) => {
        const r = card.getBoundingClientRect();
        return {
          x: r.left + window.scrollX,
          y: r.top + window.scrollY,
          width: r.width,
          height: r.height,
        };
      };

      // Distributed Pipeline Document Target Silhouette Grid (Mirror of Act 1)
      const getPipeGridPos = (idx: number) => {
        const r = pipelineDoc.getBoundingClientRect();
        const scrollX = window.scrollX;
        const scrollY = window.scrollY;

        const pipeRegions = [
          { xRatio: 0.10, yRatio: 0.10, size: 110 }, // Top-Left Header Region
          { xRatio: 0.52, yRatio: 0.18, size: 110 }, // Top-Right Upper Region
          { xRatio: 0.25, yRatio: 0.42, size: 125 }, // Center Audit Region
          { xRatio: 0.10, yRatio: 0.68, size: 110 }, // Bottom-Left Lower Region
          { xRatio: 0.52, yRatio: 0.78, size: 110 }, // Bottom-Right Footer Region
        ];

        const reg = pipeRegions[idx] || pipeRegions[0];
        return {
          x: r.left + scrollX + r.width * reg.xRatio,
          y: r.top + scrollY + r.height * reg.yRatio,
          width: reg.size,
          height: reg.size,
        };
      };

      // ACT 1: Hero -> Problem Strip Cards (Organic Staggered Break-Apart)
      const act1Tl = gsap.timeline({
        scrollTrigger: {
          trigger: problemSection,
          start: 'top 80%',
          end: 'top 35%',
          scrub: 0.5, // Crisp 0.5s inertia for instant reverse response on scroll-up
          invalidateOnRefresh: true,
        },
      });

      // 1. Hero Document Fades continuously to 0 on scroll down & back to 1 on scroll up
      act1Tl.to(
        heroDoc,
        {
          opacity: 0,
          scale: 0.7,
          duration: 0.45,
          ease: 'none',
        },
        0
      );

      // 2. Proxies emerge with staggered offsets from Hero grid regions onto cards
      proxies.forEach((proxy, idx) => {
        const card = problemCards[idx];
        if (!card) return;

        const startTime = idx * 0.12; // 120ms staggered departure spacing

        act1Tl.fromTo(
          proxy,
          {
            x: () => getHeroGridPos(idx).x,
            y: () => getHeroGridPos(idx).y,
            width: () => getHeroGridPos(idx).width,
            height: () => getHeroGridPos(idx).height,
            opacity: 0,
            scale: 0.9,
            borderRadius: '1rem',
          },
          {
            keyframes: [
              { opacity: 1, scale: 1, duration: 0.12 },
              {
                x: () => getCardDocPos(card).x,
                y: () => getCardDocPos(card).y,
                width: () => getCardDocPos(card).width,
                height: () => getCardDocPos(card).height,
                borderRadius: '1rem',
                duration: 0.65,
                ease: 'power2.out',
              },
              { opacity: 0, duration: 0.1 },
            ],
          },
          startTime
        );

        // HARD VISIBILITY GATING: Card i appears ONLY when Proxy i completes landing
        act1Tl.to(
          card,
          {
            visibility: 'visible',
            opacity: 1,
            duration: 0.15,
            ease: 'power1.out',
          },
          startTime + 0.65
        );
      });

      // ACT 3: Problem Strip Cards -> Pipeline Document Assembled Silhouette
      const act3Tl = gsap.timeline({
        scrollTrigger: {
          trigger: pipelineDoc,
          start: 'top 85%',
          end: 'top 35%',
          scrub: 1, // Smooth inertia catch-up lag
          invalidateOnRefresh: true,
        },
      });

      // Proxies depart from each Problem Card and land onto distinct distributed silhouette regions of Pipeline Doc
      proxies.forEach((proxy, idx) => {
        const sourceCard = problemCards[idx];
        if (!sourceCard) return;

        const startTime = idx * 0.08;

        act3Tl.fromTo(
          proxy,
          {
            x: () => getCardDocPos(sourceCard).x,
            y: () => getCardDocPos(sourceCard).y,
            width: () => getCardDocPos(sourceCard).width,
            height: () => getCardDocPos(sourceCard).height,
            opacity: 0,
            scale: 1,
          },
          {
            keyframes: [
              { opacity: 0.9, duration: 0.12 },
              {
                x: () => getPipeGridPos(idx).x,
                y: () => getPipeGridPos(idx).y,
                width: () => getPipeGridPos(idx).width,
                height: () => getPipeGridPos(idx).height,
                scale: 0.95,
                borderRadius: '0.75rem',
                duration: 0.7,
                ease: 'power2.inOut',
              },
              { opacity: 0.9, duration: 0.1 },
            ],
          },
          startTime
        );
      });

      // HARD VISIBILITY GATING: As proxies form the complete 5-section silhouette, crossfade to real Pipeline Document
      act3Tl.to(
        pipelineDoc,
        {
          visibility: 'visible',
          opacity: 1,
          scale: 1,
          duration: 0.35,
          ease: 'power2.out',
        },
        0.85
      );

      // Fade out proxies simultaneously as Pipeline document finishes crossfade
      act3Tl.to(
        proxies,
        {
          opacity: 0,
          visibility: 'hidden',
          duration: 0.25,
          ease: 'power1.out',
        },
        0.9
      );

      // Force layout refresh after setup
      setTimeout(() => ScrollTrigger.refresh(), 300);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      style={{ minHeight: '100%' }}
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <div
          key={i}
          ref={(el) => {
            proxiesRef.current[i] = el;
          }}
          className="absolute rounded-2xl border border-[#E5E1D8] dark:border-[#242B38] bg-[#FFFFFF] dark:bg-[#141820] shadow-2xl backdrop-blur-md transition-colors duration-300 opacity-0"
          style={{ willChange: 'transform, opacity, width, height' }}
        />
      ))}
    </div>
  );
};
