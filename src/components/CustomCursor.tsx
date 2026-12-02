import React, { useEffect, useState } from 'react';
import { useCustomCursor } from '../hooks/useCustomCursor';

export const CustomCursor: React.FC = () => {
  const { cursor, isDisabled } = useCustomCursor();
  const [trailPos, setTrailPos] = useState({ x: -100, y: -100 });

  // Spring-lagged trailing circle update
  useEffect(() => {
    if (isDisabled || !cursor.visible) return;

    let animationFrameId: number;

    const updateTrail = () => {
      setTrailPos((prev) => {
        const dx = cursor.x - prev.x;
        const dy = cursor.y - prev.y;
        return {
          x: prev.x + dx * 0.18, // Smooth spring lag factor
          y: prev.y + dy * 0.18,
        };
      });
      animationFrameId = requestAnimationFrame(updateTrail);
    };

    animationFrameId = requestAnimationFrame(updateTrail);

    return () => cancelAnimationFrame(animationFrameId);
  }, [cursor.x, cursor.y, cursor.visible, isDisabled]);

  if (isDisabled || !cursor.visible) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      aria-hidden="true"
    >
      {/* Trailing Ghost Circle */}
      <div
        className="pointer-events-none fixed left-0 top-0 h-2 w-2 rounded-full bg-[#2E86DE] opacity-60 transition-transform duration-75 ease-out dark:bg-[#3B82F6]"
        style={{
          transform: `translate3d(${trailPos.x}px, ${trailPos.y}px, 0) translate(-50%, -50%)`,
        }}
      />

      {/* Main Cursor Ring (Semi-transparent so text underneath is 100% readable) */}
      <div
        className={`pointer-events-none fixed left-0 top-0 flex items-center justify-center rounded-full transition-all duration-150 ease-out ${
          cursor.hovered
            ? 'h-8 w-8 border-2 border-[#2E86DE] bg-[#2E86DE]/15 dark:border-[#3B82F6] dark:bg-[#3B82F6]/15 scale-110 shadow-sm'
            : 'h-3.5 w-3.5 bg-[#14171C]/60 dark:bg-[#F0F4F8]/60 rounded-full scale-100'
        }`}
        style={{
          transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0) translate(-50%, -50%)`,
        }}
      >
        {cursor.hovered && !cursor.label && (
          <div className="h-1.5 w-1.5 rounded-full bg-[#2E86DE] dark:bg-[#3B82F6]" />
        )}

        {/* Floating Label Badge (Offset to top-right so it never covers button text!) */}
        {cursor.label && (
          <div
            className="absolute left-full top-0 ml-2.5 -mt-3.5 px-2 py-0.5 rounded bg-[#14171C]/90 dark:bg-[#F0F4F8]/90 text-white dark:text-[#14171C] font-mono text-[10px] font-bold tracking-wider uppercase shadow-lg backdrop-blur-xs whitespace-nowrap pointer-events-none border border-white/20 dark:border-black/20"
          >
            {cursor.label}
          </div>
        )}
      </div>
    </div>
  );
};
