import React, { useEffect, useRef } from 'react';
import './LiquidTransition.css';

/**
 * Organic Editorial Sage & Deep Forest Moss Liquid-Flow Transition
 * - Originates directly from the clicked button coordinates (origin.x, origin.y)
 * - Simulates realistic multi-layered viscous fluid waves with dynamic harmonic perturbations
 * - Flow layers:
 *   1. Dark Moss vanguard (#2F4229)
 *   2. Deep Forest Moss (#3E5636 - primary accent)
 *   3. Organic Moss (#4F6D45)
 *   4. Soft Sage inner crest (#8B957B)
 *   5. Flooding Warm Ivory (#FFFFE3) which washes over 100% of the canvas to reveal the homepage.
 */
export default function LiquidTransition({ origin = { x: 0, y: 0 }, onComplete }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const startX = origin.x || width / 2;
    const startY = origin.y || height * 0.72;

    // Calculate maximum distance to the furthest screen corner
    const d1 = Math.hypot(startX, startY);
    const d2 = Math.hypot(width - startX, startY);
    const d3 = Math.hypot(startX, height - startY);
    const d4 = Math.hypot(width - startX, height - startY);
    const maxRadius = Math.max(d1, d2, d3, d4) * 1.35;

    const duration = 1250; // 1.25s fluid surge
    const startTime = performance.now();

    // Helper: generate smooth closed cubic spline through polar coordinates
    const drawFluidLayer = (cx, cy, currentBaseRadius, timeSec, harmonicConfig, fillColor) => {
      if (currentBaseRadius <= 0) return;

      const numPoints = 72;
      const points = [];

      for (let i = 0; i < numPoints; i++) {
        const theta = (i / numPoints) * Math.PI * 2;
        // Harmonic perturbations creating organic undulating liquid contours
        const wave1 = Math.sin(theta * harmonicConfig.f1 + timeSec * harmonicConfig.s1) * harmonicConfig.a1;
        const wave2 = Math.cos(theta * harmonicConfig.f2 - timeSec * harmonicConfig.s2) * harmonicConfig.a2;
        const wave3 = Math.sin(theta * harmonicConfig.f3 + timeSec * harmonicConfig.s3) * harmonicConfig.a3;

        // Diagonal upward flow bias
        const upwardBias = Math.sin(theta - Math.PI / 2) * (currentBaseRadius * 0.12);

        const r = Math.max(0, currentBaseRadius + wave1 + wave2 + wave3 - upwardBias);
        const x = cx + Math.cos(theta) * r;
        const y = cy + Math.sin(theta) * r;
        points.push({ x, y });
      }

      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);

      // Smooth Catmull-Rom / Bezier curve through radial perimeter points
      for (let i = 0; i < numPoints; i++) {
        const p0 = points[(i - 1 + numPoints) % numPoints];
        const p1 = points[i];
        const p2 = points[(i + 1) % numPoints];
        const p3 = points[(i + 2) % numPoints];

        const cp1x = p1.x + (p2.x - p0.x) / 6;
        const cp1y = p1.y + (p2.y - p0.y) / 6;
        const cp2x = p2.x - (p3.x - p1.x) / 6;
        const cp2y = p2.y - (p3.y - p1.y) / 6;

        ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, p2.x, p2.y);
      }

      ctx.closePath();
      ctx.fillStyle = fillColor;
      ctx.fill();
    };

    const render = (now) => {
      const elapsed = now - startTime;
      const rawProgress = Math.min(1, elapsed / duration);

      // Fluid cubic acceleration curve
      const p = rawProgress < 0.5
        ? 4 * rawProgress * rawProgress * rawProgress
        : 1 - Math.pow(-2 * rawProgress + 2, 3) / 2;

      ctx.clearRect(0, 0, width, height);

      const timeSec = elapsed / 1000;

      // 1. Dark Moss vanguard liquid wave (#2F4229)
      const r1 = p * maxRadius * 1.08;
      drawFluidLayer(
        startX, startY, r1, timeSec,
        { f1: 3, s1: 4.5, a1: 65, f2: 5, s2: 3.8, a2: 40, f3: 8, s3: 6.2, a3: 20 },
        '#2F4229'
      );

      // 2. Deep Forest Moss Green primary fluid body (#3E5636)
      const rMoss = p * maxRadius * 1.02;
      drawFluidLayer(
        startX, startY, rMoss, timeSec,
        { f1: 4, s1: 4.8, a1: 58, f2: 6, s2: 3.5, a2: 38, f3: 7, s3: 5.8, a3: 20 },
        '#3E5636'
      );

      // 3. Organic Moss fluid layer (#4F6D45)
      const r2 = p * maxRadius * 0.94;
      drawFluidLayer(
        startX, startY, r2, timeSec,
        { f1: 5, s1: 5.4, a1: 50, f2: 4, s2: 4.2, a2: 34, f3: 9, s3: 5.2, a3: 22 },
        '#4F6D45'
      );

      // 4. Soft Sage inner liquid crest (#8B957B)
      const r3 = p * maxRadius * 0.85;
      drawFluidLayer(
        startX, startY, r3, timeSec,
        { f1: 6, s1: 6.0, a1: 42, f2: 3, s2: 4.6, a2: 28, f3: 8, s3: 6.8, a3: 16 },
        '#8B957B'
      );

      // 5. FLOODING WARM IVORY CANVAS (#FFFFE3) WAVE
      // Chases the deep moss liquid starting at progress 0.28, rapidly expanding to wash over the screen
      if (rawProgress >= 0.28) {
        const ivoryProgress = (rawProgress - 0.28) / 0.72;
        const ivoryP = Math.pow(ivoryProgress, 1.8);
        const rIvory = ivoryP * maxRadius * 1.25;

        drawFluidLayer(
          startX, startY, rIvory, timeSec,
          { f1: 4, s1: 4.2, a1: 50, f2: 6, s2: 3.6, a2: 32, f3: 8, s3: 5.1, a3: 16 },
          '#FFFFE3'
        );
      }

      // If transition reached completion, finalize
      if (rawProgress >= 1) {
        ctx.fillStyle = '#FFFFE3';
        ctx.fillRect(0, 0, width, height);

        setTimeout(() => {
          onComplete();
        }, 50);
        return;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [origin, onComplete]);

  return (
    <div className="liquid-transition-wrapper" aria-hidden="true">
      <canvas ref={canvasRef} className="liquid-canvas" />
    </div>
  );
}
