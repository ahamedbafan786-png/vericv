import React from 'react';
import { Sun, Moon } from 'lucide-react';

interface AmbientChromeProps {
  stageText?: string;
  auditPercent?: number;
  isVisible?: boolean;
  isDark?: boolean;
  onToggleTheme?: () => void;
}

export const AmbientChrome: React.FC<AmbientChromeProps> = ({
  stageText = 'STAGE 01 / 05',
  auditPercent = 0,
  isVisible = true,
  isDark = false,
  onToggleTheme
}) => {
  return (
    <>
      {/* Top Left Static Case Ref + Theme Toggle Button */}
      <div className="fixed top-5 left-6 z-40 flex items-center gap-3 select-none">
        <div className="hidden sm:flex items-center gap-2 bg-[#FFFFFF]/90 dark:bg-[#141820]/90 backdrop-blur-md border border-[#E5E1D8] dark:border-[#242B38] px-3.5 py-1.5 rounded-full shadow-xs">
          <span className="inline-block h-2 w-2 rounded-full bg-[#12925F] dark:bg-[#10B981] animate-pulse" />
          <span className="font-mono text-xs tracking-wider text-[#5B6270] dark:text-[#8E97A8] uppercase font-semibold">
            CASE VCV-2026-0417 · SYSTEM ACTIVE
          </span>
        </div>

        {/* Theme Toggle Button */}
        <button
          onClick={onToggleTheme}
          data-cursor="THEME"
          aria-label="Toggle dark/light theme"
          className="flex items-center gap-2 bg-[#FFFFFF]/90 dark:bg-[#141820]/90 backdrop-blur-md border border-[#E5E1D8] dark:border-[#242B38] px-3 py-1.5 rounded-full shadow-xs text-xs font-mono font-bold text-[#14171C] dark:text-[#F0F4F8] hover:border-[#2E86DE] transition-all duration-300 cursor-pointer"
        >
          {isDark ? (
            <>
              <Sun className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span className="hidden xs:inline">LIGHT MODE</span>
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5 text-[#2E86DE]" />
              <span className="hidden xs:inline">DARK MODE</span>
            </>
          )}
        </button>
      </div>

      {/* Bottom Right Live Audit Counter (visible during scroll narrative) */}
      <div
        className={`fixed bottom-6 right-6 z-40 hidden sm:flex items-center gap-3 bg-[#FFFFFF]/90 dark:bg-[#141820]/90 backdrop-blur-md border border-[#E5E1D8] dark:border-[#242B38] px-4 py-2.5 rounded-xl shadow-md transition-all duration-300 pointer-events-none select-none ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="flex flex-col text-right">
          <span className="font-mono text-[10px] text-[#5B6270] dark:text-[#8E97A8] uppercase tracking-wider font-semibold">
            LIVE AUDIT TELEMETRY
          </span>
          <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#14171C] dark:text-[#F0F4F8]">
            <span>{stageText}</span>
            <span className="text-[#E5E1D8] dark:text-[#242B38]">|</span>
            <span className="text-[#2E86DE] dark:text-[#3B82F6]">AUDIT {Math.round(auditPercent)}%</span>
          </div>
        </div>
        <div className="h-7 w-2 bg-[#E5E1D8] dark:bg-[#242B38] rounded-full overflow-hidden p-0.5">
          <div
            className="w-full bg-[#2E86DE] dark:bg-[#3B82F6] rounded-full transition-all duration-150"
            style={{ height: `${auditPercent}%` }}
          />
        </div>
      </div>
    </>
  );
};
