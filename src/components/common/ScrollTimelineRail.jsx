import React from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import './ScrollTimelineRail.css';

/**
 * Scroll-drawn #768F68 vertical SVG timeline connector.
 * Shares scroll + spring pathLength logic across About and Experience timelines.
 */
export default function ScrollTimelineRail({
  targetRef,
  offset = ['start 82%', 'end 82%'],
  className = '',
}) {
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset,
  });

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <svg
      className={`scroll-timeline-svg ${className}`.trim()}
      viewBox="0 0 8 1000"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M 4 0 L 4 1000"
        fill="none"
        stroke="#899582"
        strokeOpacity="0.24"
        strokeWidth="2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <motion.path
        d="M 4 0 L 4 1000"
        fill="none"
        stroke="#768F68"
        strokeWidth="2.4"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        style={{ pathLength: prefersReduced ? 1 : pathLength }}
      />
    </svg>
  );
}
