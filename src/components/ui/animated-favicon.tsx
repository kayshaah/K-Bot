
// src/components/ui/animated-favicon.tsx
'use client';

import { useEffect } from 'react';

export function AnimatedFavicon() {
  useEffect(() => {
    // K-Bot SVG path data - Initialized inside useEffect to avoid SSR issues.
    const kBotPath = new Path2D("M12 8V4H8 M2 14h2 M20 14h2 M15 13v-2a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v2 M12 18v-4");
    const kBotRect = new Path2D("M4 8h16v8h-16z");
    const kBotEyes = [new Path2D("M9 14.5 a 0.5 0.5 0 1 0 0 -1 a 0.5 0.5 0 1 0 0 1"), new Path2D("M15 14.5 a 0.5 0.5 0 1 0 0 -1 a 0.5 0.5 0 1 0 0 1")];

    const favicon = document.querySelector<HTMLLinkElement>("link[rel='icon']");
    if (!favicon) return;

    const canvas = document.createElement('canvas');
    const size = 32;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const startTime = Date.now();

    const draw = () => {
      const elapsed = Date.now() - startTime;
      const pulse = (Math.sin(elapsed / 1000) + 1) / 2; // Oscillates between 0 and 1, slowed down
      const scale = 0.9 + pulse * 0.1; // Scale between 0.9 and 1.0

      ctx.clearRect(0, 0, size, size);
      ctx.save();
      
      // Center and scale the drawing
      ctx.translate(size / 2, size / 2);
      ctx.scale(scale, scale);
      ctx.translate(-12, -12); // SVG is on a 24x24 grid, center it

      // Draw Robot
      ctx.strokeStyle = 'hsl(270 90% 65%)'; // primary color
      ctx.lineWidth = 1.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      
      // Draw the rectangle part
      ctx.stroke(kBotRect);
      // Draw the other paths
      ctx.stroke(kBotPath);

      // Draw the eyes
      ctx.fillStyle = 'hsl(270 90% 65%)'; // primary color
      kBotEyes.forEach(eye => ctx.fill(eye));
      
      ctx.restore();

      favicon.href = canvas.toDataURL('image/png');
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      // Optionally restore original favicon
      // favicon.href = '/favicon.svg'; 
    };
  }, []);

  return null;
}
