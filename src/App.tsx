import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { InteractiveBackground } from './components/InteractiveBackground';
import { CustomCursor } from './components/CustomCursor';
import { AmbientChrome } from './components/AmbientChrome';
import { Hero } from './components/Hero';
import { ProblemStrip } from './components/ProblemStrip';
import { Pipeline } from './components/Pipeline';
import { LiveDemo } from './components/LiveDemo';
import { DashboardPreview } from './components/DashboardPreview';
import { GithubVerification } from './components/GithubVerification';
import { ImpactStats } from './components/ImpactStats';
import { FooterMarquee } from './components/FooterMarquee';

import { DocumentJourney } from './components/DocumentJourney';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [stageText, setStageText] = useState('STAGE 01 / 05');
  const [auditPercent, setAuditPercent] = useState(0);
  const [isChromeVisible, setIsChromeVisible] = useState(false);
  const [isDark, setIsDark] = useState(false);

  // Toggle dark class on root document
  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return next;
    });
  };

  useEffect(() => {
    // Force browser to ALWAYS start at the top of the landing page on reload
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });

    lenis.scrollTo(0, { immediate: true });
    lenis.on('scroll', ScrollTrigger.update);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    // Force scroll position to top (0,0) and refresh GSAP triggers after mount
    setTimeout(() => {
      window.scrollTo(0, 0);
      ScrollTrigger.refresh();
    }, 100);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
    };
  }, []);

  const handlePipelineProgress = (text: string, percent: number, isVisible: boolean) => {
    setStageText(text);
    setAuditPercent(percent);
    setIsChromeVisible(isVisible);
  };

  return (
    <div className="relative min-h-screen bg-[#F7F5EF] dark:bg-[#0A0D12] text-[#14171C] dark:text-[#F0F4F8] font-body transition-colors duration-500 selection:bg-[#2E86DE]/20">
      {/* Interactive Background Canvas (Drifting particles + neural connections) */}
      <InteractiveBackground isDark={isDark} />

      {/* Interactive Custom Cursor with trailing ghost element */}
      <CustomCursor />

      {/* Floating Ambient Chrome (Case Ref, Theme Toggle & Live Audit Counter) */}
      <AmbientChrome
        stageText={stageText}
        auditPercent={auditPercent}
        isVisible={isChromeVisible}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      {/* Main Single Page Sections */}
      <main className="relative z-10 w-full overflow-hidden">
        {/* Document Journey FLIP Animation System */}
        <DocumentJourney />

        {/* Section 1: Hero */}
        <Hero />

        {/* Section 2: Problem Strip (Pinned Horizontal Scrub + Full-Bleed Dark Shift) */}
        <ProblemStrip />

        {/* Section 3: The Pipeline (Signature SVG Laser Beam & 3-Beat Light Ignition) */}
        <Pipeline onProgressUpdate={handlePipelineProgress} />

        {/* Section 4: Live Demo (Interactive Clean / Flagged Candidate Audit) */}
        <LiveDemo />

        {/* Section 5: Fraud Risk Dashboard Preview */}
        <DashboardPreview />

        {/* Section 6: GitHub Verification (Roadmap) */}
        <GithubVerification />

        {/* Section 7: Impact Stats & Team Credits */}
        <ImpactStats />
      </main>

      {/* Section 8: Footer Marquee */}
      <FooterMarquee />
    </div>
  );
}

export default App;
