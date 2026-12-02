import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GitBranch, Star, CheckCircle2, GitCommit, Code2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface RepoCardData {
  id: string;
  name: string;
  stars: number;
  language: string;
  commits: number;
  matchStatus: string;
}

const MOCK_REPOS: RepoCardData[] = [
  {
    id: 'repo-1',
    name: 'alexrivera/distributed-cache-v2',
    stars: 342,
    language: 'Go / Rust',
    commits: 412,
    matchStatus: 'Contribution Matches Resume Claim ✓'
  },
  {
    id: 'repo-2',
    name: 'alexrivera/graphql-gateway-core',
    stars: 189,
    language: 'TypeScript / Node',
    commits: 265,
    matchStatus: 'Contribution Matches Resume Claim ✓'
  },
  {
    id: 'repo-3',
    name: 'alexrivera/raft-consensus-lab',
    stars: 94,
    language: 'C++',
    commits: 158,
    matchStatus: 'Contribution Matches Resume Claim ✓'
  }
];

export const GithubVerification: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      cardRefs.current.forEach((card, idx) => {
        if (card) {
          if (prefersReduced) {
            gsap.set(card, { opacity: 1, scale: 1 });
          } else {
            gsap.fromTo(
              card,
              { opacity: 0, scale: 0.95, y: 25 },
              {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.8,
                delay: idx * 0.15,
                ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 85%'
                }
              }
            );
          }
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, card: HTMLDivElement) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(card, {
      rotateY: (x / rect.width) * 14,
      rotateX: (-y / rect.height) * 14,
      duration: 0.3,
      ease: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
    });
  };

  const handleMouseLeave = (card: HTMLDivElement) => {
    gsap.to(card, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.5,
      ease: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
    });
  };

  return (
    <section
      ref={containerRef}
      id="github-roadmap"
      className="relative bg-[#F7F5EF] dark:bg-[#0A0D12] py-20 md:py-28 border-t border-[#E5E1D8] dark:border-[#242B38] transition-colors duration-500 select-none"
    >
      <div className="max-w-[1250px] mx-auto px-6 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 rounded-full bg-[#F7F5EF] dark:bg-[#141820] border border-[#E5E1D8] dark:border-[#242B38] shadow-xs">
            <GitBranch className="w-4 h-4 text-[#12925F] dark:text-[#10B981]" />
            <span className="font-mono text-xs font-semibold text-[#5B6270] dark:text-[#8E97A8] uppercase tracking-wider">
              POST-HACKATHON ROADMAP
            </span>
          </div>
          <h2 className="font-display text-fluid-section font-bold text-[#14171C] dark:text-[#F0F4F8] tracking-tight mb-4">
            GitHub Codebase Cross-Verification
          </h2>
          <p className="font-body text-base sm:text-lg text-[#5B6270] dark:text-[#8E97A8]">
            VeriCV automatically inspects real commit history, contribution graphs, and programming language density to validate claimed experience against actual code artifacts.
          </p>
        </div>

        {/* 3 Repo Cards Grid (Card 3 Light / Card 2 Dark HUD) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_REPOS.map((repo, idx) => (
            <div
              key={repo.id}
              data-repo-card={idx}
              ref={(el) => { cardRefs.current[idx] = el; }}
              onMouseMove={(e) => {
                const el = cardRefs.current[idx];
                if (el) handleMouseMove(e, el);
              }}
              onMouseLeave={() => {
                const el = cardRefs.current[idx];
                if (el) handleMouseLeave(el);
              }}
              data-cursor="VIEW"
              className="card-elevated card-gradient-border group relative p-7 rounded-2xl cursor-pointer transform-gpu"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="p-3 rounded-xl bg-[#F7F5EF] dark:bg-[#1C222E] border border-[#E5E1D8] dark:border-[#242B38]">
                  <Code2 className="w-5 h-5 text-[#2E86DE] dark:text-[#3B82F6]" />
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-[#5B6270] dark:text-[#8E97A8]">
                  <Star className="w-4 h-4 fill-[#C97A1D] text-[#C97A1D]" />
                  <span>{repo.stars}</span>
                </div>
              </div>

              <h3 className="font-mono text-base font-bold text-[#14171C] dark:text-[#F0F4F8] mb-2 truncate group-hover:text-[#2E86DE] dark:group-hover:text-[#3B82F6] transition-colors">
                {repo.name}
              </h3>

              <div className="flex items-center gap-3 text-xs font-mono text-[#5B6270] dark:text-[#8E97A8] mb-6">
                <span>{repo.language}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <GitCommit className="w-3.5 h-3.5 text-[#12925F] dark:text-[#10B981]" />
                  {repo.commits} COMMITS
                </span>
              </div>

              <div className="pt-4 border-t border-[#E5E1D8] dark:border-[#242B38] flex items-center gap-2 text-[#12925F] dark:text-[#10B981]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span className="font-mono text-[11px] font-bold">
                  {repo.matchStatus}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
