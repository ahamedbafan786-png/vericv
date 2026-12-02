import { useEffect, useState } from 'react';

export interface CursorState {
  x: number;
  y: number;
  hovered: boolean;
  label: string | null;
  visible: boolean;
}

export function useCustomCursor() {
  const [cursor, setCursor] = useState<CursorState>({
    x: -100,
    y: -100,
    hovered: false,
    label: null,
    visible: false
  });

  const [isDisabled, setIsDisabled] = useState(false);

  useEffect(() => {
    // Disable on touch devices or prefers-reduced-motion
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isTouch || prefersReducedMotion) {
      setIsDisabled(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      let label: string | null = null;
      let isHovered = false;

      // Check hovered elements for data-cursor attribute or interactive tags
      const target = e.target as HTMLElement | null;
      if (target) {
        const cursorEl = target.closest('[data-cursor]') as HTMLElement | null;
        if (cursorEl) {
          label = cursorEl.getAttribute('data-cursor');
          isHovered = true;
        } else if (target.closest('button, a, input, select, label, [role="button"]')) {
          isHovered = true;
        }
      }

      setCursor({
        x: e.clientX,
        y: e.clientY,
        hovered: isHovered,
        label: label,
        visible: true
      });
    };

    const handleMouseLeave = () => {
      setCursor((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return { cursor, isDisabled };
}
