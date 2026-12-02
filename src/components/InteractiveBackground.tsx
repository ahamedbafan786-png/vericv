import React, { useEffect, useRef } from 'react';

interface InteractiveBackgroundProps {
  isDark?: boolean;
}

interface DataNode {
  x: number;
  y: number;
  speed: number;
  text: string;
  opacity: number;
}

const MATRIX_TAGS = ['0x41', 'VERIFIED', 'SHA256', 'AUDIT:OK', 'COSINE:0.98', 'PDF/UA', 'DIFF:CLEAN', 'PERPLEXITY:LOW', 'STITCH:V3'];

export const InteractiveBackground: React.FC<InteractiveBackgroundProps> = ({ isDark = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const dpr = window.devicePixelRatio || 1;
    let width = window.innerWidth;
    let height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    let mouseX = -1000;
    let mouseY = -1000;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    // Floating Matrix Telemetry Nodes
    const numNodes = 18;
    const nodes: DataNode[] = Array.from({ length: numNodes }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      speed: Math.random() * 0.4 + 0.2,
      text: MATRIX_TAGS[Math.floor(Math.random() * MATRIX_TAGS.length)],
      opacity: Math.random() * 0.4 + 0.2,
    }));

    let time = 0;

    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Solid Background Fill for crisp light/dark theme distinction
      ctx.fillStyle = isDark ? '#0A0D12' : '#F7F5EF';
      ctx.fillRect(0, 0, width, height);

      // 1. Interactive Blueprint Grid with Mouse Distortion
      const gridSize = 55;
      ctx.strokeStyle = isDark ? 'rgba(59, 130, 246, 0.12)' : 'rgba(46, 134, 222, 0.12)';
      ctx.lineWidth = 1;

      ctx.beginPath();
      for (let x = 0; x < width; x += gridSize) {
        for (let y = 0; y < height; y += gridSize) {
          let drawX = x;
          let drawY = y;

          // Mouse ripple distortion
          const dx = mouseX - x;
          const dy = mouseY - y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            const factor = (1 - dist / 180) * 12;
            drawX -= (dx / dist) * factor;
            drawY -= (dy / dist) * factor;
          }

          if (x === 0) ctx.moveTo(drawX, drawY);
          ctx.lineTo(drawX, drawY);
        }
      }
      ctx.stroke();

      // 2. Cyber Kinetic Waves
      ctx.lineWidth = 1.5;
      const waveColor = isDark ? 'rgba(59, 130, 246, 0.25)' : 'rgba(46, 134, 222, 0.22)';
      ctx.strokeStyle = waveColor;

      ctx.beginPath();
      for (let x = 0; x < width; x += 8) {
        const y = height * 0.5 + Math.sin(x * 0.005 + time) * 45 + Math.cos(x * 0.002 - time * 0.5) * 25;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Second emerald wave
      const accentWaveColor = isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(18, 146, 95, 0.18)';
      ctx.strokeStyle = accentWaveColor;
      ctx.beginPath();
      for (let x = 0; x < width; x += 8) {
        const y = height * 0.65 + Math.sin(x * 0.004 - time * 0.8) * 35 + Math.cos(x * 0.003 + time) * 20;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // 3. Floating Matrix Telemetry Nodes
      ctx.font = '10px "IBM Plex Mono", monospace';
      nodes.forEach((node) => {
        node.y -= node.speed;
        if (node.y < -20) {
          node.y = height + 20;
          node.x = Math.random() * width;
        }

        const textColor = isDark ? `rgba(147, 197, 253, ${node.opacity})` : `rgba(46, 134, 222, ${node.opacity})`;
        ctx.fillStyle = textColor;
        ctx.fillText(node.text, node.x, node.y);
      });

      // 4. Interactive Mouse Energy Glow Ring
      if (mouseX > 0 && mouseY > 0) {
        const radGrad = ctx.createRadialGradient(mouseX, mouseY, 10, mouseX, mouseY, 200);
        radGrad.addColorStop(0, isDark ? 'rgba(59, 130, 246, 0.12)' : 'rgba(46, 134, 222, 0.10)');
        radGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = radGrad;
        ctx.beginPath();
        ctx.arc(mouseX, mouseY, 200, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-colors duration-500"
    />
  );
};
