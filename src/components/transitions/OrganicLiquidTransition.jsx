import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import './OrganicLiquidTransition.css';

/**
 * OrganicLiquidTransition.jsx
 *
 * Premium Animated Page Transition: Organic Liquid Reveal
 * - Originates from the clicked navigation item's coordinates
 * - Multi-layer fluid SVG wave morphing (Deep Forest Moss, Moss Green, Muted Sage, Warm Cream)
 * - Restrained depth with organic undulating bezier contours
 * - Midpoint callback triggers destination reveal while covered
 * - Retracts organically to unveil the destination page
 * - Orchestrated with Framer Motion (600–900ms total duration)
 * - Supports prefers-reduced-motion & prevents double-triggering
 */

// Cubic Bezier Spline Builder
function buildSpline(points) {
  let d = 'M ' + points[0].x.toFixed(1) + ' ' + points[0].y.toFixed(1);
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i === 0 ? 0 : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 >= points.length ? points.length - 1 : i + 2];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d +=
      ' C ' +
      cp1x.toFixed(1) +
      ' ' +
      cp1y.toFixed(1) +
      ', ' +
      cp2x.toFixed(1) +
      ' ' +
      cp2y.toFixed(1) +
      ', ' +
      p2.x.toFixed(1) +
      ' ' +
      p2.y.toFixed(1);
  }
  return d;
}

// Generate organic wave contour path (viewBox: 0 0 100 100)
function getWavePath(yPercent, originXPercent, amp, freq, phase, isRetract = false) {
  const xs = [0, 16.7, 33.3, 50.0, 66.7, 83.3, 100.0];
  const pts = xs.map((x) => {
    if (yPercent <= 0) return { x, y: 0 };
    if (yPercent >= 100) return { x, y: 100 };

    const dist = Math.abs(x - originXPercent) / 100;
    const originBulge = Math.max(0, 1 - dist * 1.5) * 18 * Math.sin((yPercent / 100) * Math.PI);
    const wave =
      Math.sin((x / 100) * Math.PI * 2 * freq + phase) * amp * Math.sin((yPercent / 100) * Math.PI);
    const py = Math.max(0, Math.min(100, yPercent + originBulge + wave));
    return { x, y: py };
  });

  if (!isRetract) {
    return buildSpline(pts) + ' L 100 0 L 0 0 Z';
  } else {
    return buildSpline(pts) + ' L 100 100 L 0 100 Z';
  }
}

export default function OrganicLiquidTransition({
  isActive,
  origin = { x: window.innerWidth / 2, y: 40 },
  onMidpoint,
  onComplete,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState('idle'); // 'idle' | 'expanding' | 'retracting'

  // Calculate originX percentage across viewport (0 to 100)
  const originXPercent = useMemo(() => {
    if (typeof window === 'undefined') return 50;
    const px = origin.x || window.innerWidth / 2;
    return Math.max(10, Math.min(90, (px / window.innerWidth) * 100));
  }, [origin.x]);

  // Handle trigger
  useEffect(() => {
    if (!isActive) return;

    if (prefersReducedMotion) {
      onMidpoint?.();
      onComplete?.();
      return;
    }

    // Phase 1: Expanding / Covering (360ms)
    const startTimer = setTimeout(() => {
      setPhase('expanding');
    }, 0);

    const midTimer = setTimeout(() => {
      onMidpoint?.();
      // Phase 2: Retracting / Revealing (380ms)
      setPhase('retracting');
    }, 360);

    const endTimer = setTimeout(() => {
      setPhase('idle');
      onComplete?.();
    }, 740);

    return () => {
      clearTimeout(startTimer);
      clearTimeout(midTimer);
      clearTimeout(endTimer);
    };
  }, [isActive, prefersReducedMotion, onMidpoint, onComplete]);

  // Color layers config (Deep Moss -> Moss Green -> Primary Sage -> Warm Cream)
  const layers = useMemo(
    () => [
      {
        id: 'layer-moss-deep',
        color: '#3E5636', // Deep Forest Moss
        amp: 14,
        freq: 2.2,
        phase: 0.2,
        expandDelay: 0,
        retractDelay: 0.08,
      },
      {
        id: 'layer-moss-mid',
        color: '#768F68', // Organic Moss Green
        amp: 11,
        freq: 2.6,
        phase: 1.1,
        expandDelay: 0.035,
        retractDelay: 0.055,
      },
      {
        id: 'layer-sage',
        color: '#899582', // Primary Muted Sage
        amp: 9,
        freq: 3.1,
        phase: 2.2,
        expandDelay: 0.065,
        retractDelay: 0.025,
      },
      {
        id: 'layer-cream',
        color: '#F6F4EF', // Warm Cream Flood
        amp: 7,
        freq: 2.0,
        phase: 0.5,
        expandDelay: 0.095,
        retractDelay: 0,
      },
    ],
    []
  );

  if (phase === 'idle' || prefersReducedMotion) return null;

  return (
    <div
      className={`organic-liquid-overlay ${phase !== 'idle' ? 'active' : ''}`}
      aria-hidden="true"
    >
      <svg
        className="organic-liquid-svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <AnimatePresence>
          {layers.map((layer) => {
            // Paths for expansion
            const expandD = [
              getWavePath(0, originXPercent, layer.amp, layer.freq, layer.phase, false),
              getWavePath(45, originXPercent, layer.amp, layer.freq, layer.phase, false),
              getWavePath(85, originXPercent, layer.amp, layer.freq, layer.phase, false),
              getWavePath(100, originXPercent, layer.amp, layer.freq, layer.phase, false),
            ];

            // Paths for retraction (peels away to reveal page)
            const retractD = [
              getWavePath(0, originXPercent, layer.amp, layer.freq, layer.phase, true),
              getWavePath(40, originXPercent, layer.amp, layer.freq, layer.phase, true),
              getWavePath(80, originXPercent, layer.amp, layer.freq, layer.phase, true),
              getWavePath(100, originXPercent, layer.amp, layer.freq, layer.phase, true),
            ];

            return (
              <motion.path
                key={layer.id}
                className="liquid-layer"
                fill={layer.color}
                initial={{
                  d: phase === 'expanding' ? expandD[0] : retractD[0],
                }}
                animate={{
                  d: phase === 'expanding' ? expandD : retractD,
                }}
                transition={{
                  duration: phase === 'expanding' ? 0.36 : 0.38,
                  ease: phase === 'expanding' ? [0.33, 1, 0.68, 1] : [0.76, 0, 0.24, 1],
                  delay: phase === 'expanding' ? layer.expandDelay : layer.retractDelay,
                }}
              />
            );
          })}
        </AnimatePresence>
      </svg>
      {/* Subtle organic editorial grain */}
      <div className="liquid-grain-overlay" />
    </div>
  );
}
