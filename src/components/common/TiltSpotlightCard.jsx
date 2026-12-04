import React, { useCallback, useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import './TiltSpotlightCard.css';

const TILT_SPRING = { stiffness: 260, damping: 24, mass: 0.45 };
const SPOT_OPACITY_SPRING = { stiffness: 280, damping: 28 };

/**
 * Shared 3D perspective tilt + cursor-tracking sage (#899582/15) glass spotlight card.
 * Preserves parent layout animations and inner tooltip overflow by clipping only the sheen shell.
 */
export default function TiltSpotlightCard({
  as = 'article',
  className = '',
  maxTilt = 4,
  spotlightRadius = 420,
  hoverY = -4,
  whileHover,
  style,
  children,
  onMouseMove,
  onMouseEnter,
  onMouseLeave,
  ref,
  ...rest
}) {
  const cardRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const mergedRef = useCallback(
    (node) => {
      cardRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref && typeof ref === 'object') {
        ref.current = node;
      }
    },
    [ref]
  );

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, TILT_SPRING);
  const rotateY = useSpring(rawRotateY, TILT_SPRING);

  const spotX = useMotionValue(-spotlightRadius);
  const spotY = useMotionValue(-spotlightRadius);
  const rawSpotOpacity = useMotionValue(0);
  const spotOpacity = useSpring(rawSpotOpacity, SPOT_OPACITY_SPRING);

  const surfaceSpotlight = useMotionTemplate`radial-gradient(${spotlightRadius}px circle at ${spotX}px ${spotY}px, rgba(137, 149, 130, 0.15), transparent 68%)`;
  const borderSpotlight = useMotionTemplate`radial-gradient(280px circle at ${spotX}px ${spotY}px, rgba(118, 143, 104, 0.46), rgba(137, 149, 130, 0.24) 44%, transparent 72%)`;

  const updatePointer = (e) => {
    const el = cardRef.current;
    if (!el || prefersReduced) return;

    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    spotX.set(relX);
    spotY.set(relY);

    const normX = Math.max(0, Math.min(1, relX / rect.width));
    const normY = Math.max(0, Math.min(1, relY / rect.height));
    rawRotateX.set((0.5 - normY) * 2 * maxTilt);
    rawRotateY.set((normX - 0.5) * 2 * maxTilt);
  };

  const handleMouseEnter = (e) => {
    if (!prefersReduced) {
      updatePointer(e);
      rawSpotOpacity.set(1);
    }
    onMouseEnter?.(e);
  };

  const handleMouseMove = (e) => {
    if (!prefersReduced) {
      updatePointer(e);
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e) => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawSpotOpacity.set(0);
    onMouseLeave?.(e);
  };

  const MotionTag = as === 'div' ? motion.div : motion.article;
  const resolvedWhileHover =
    whileHover !== undefined
      ? whileHover
      : prefersReduced || !hoverY
        ? undefined
        : { y: hoverY };

  return (
    <MotionTag
      ref={mergedRef}
      className={`tilt-spotlight-card ${prefersReduced ? '' : 'has-3d-tilt'} ${className}`.trim()}
      style={{
        ...style,
        ...(prefersReduced
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 960,
            }),
      }}
      whileHover={resolvedWhileHover}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      <div className="tilt-spotlight-clip" aria-hidden="true">
        <motion.div
          className="tilt-spotlight-surface"
          style={{
            opacity: prefersReduced ? 0 : spotOpacity,
            background: surfaceSpotlight,
          }}
        />
        <motion.div
          className="tilt-spotlight-border"
          style={{
            opacity: prefersReduced ? 0 : spotOpacity,
            background: borderSpotlight,
          }}
        />
      </div>
      {children}
    </MotionTag>
  );
}
