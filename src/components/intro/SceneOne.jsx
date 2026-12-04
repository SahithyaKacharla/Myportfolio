import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import './SceneOne.css';

/**
 * Scene 1: The First Test — Intentional Typography Motion
 * 1. "CONGRATULATIONS!"
 *    - Staggered individual letter animation from left to right (stagger ~24ms)
 *    - Each letter rises into place with a subtle spring/settling motion
 *    - Slight blur-to-sharp transition (blur(8px) -> blur(0px))
 *    - Zero typewriter effect
 * 2. "You've successfully passed the first test:"
 *    - Soft upward reveal combined with blur-to-focus and opacity
 *    - Starts smoothly as Congratulations begins settling
 * 3. "CLICKING THIS WEBSITE."
 *    - Card design preserved
 *    - Words "CLICKING", "THIS", and "WEBSITE" slide upward individually through overflow:hidden clipping containers
 *    - Subtle spring/settling effect per word
 *    - Final period in Moss Green (#768F68) pops in with a subtle scale spring
 *    - Subtle, non-flashy sage light sweep glides across the card after the text finishes appearing
 * 4. Progress indicator:
 *    - Smooth left-to-right fill progress
 *    - Step caption revealed with subtle fade and letter-spacing settling transition
 * 5. Coordinated continuous sequence with fluid overlapping timings, zero layout shifts,
 *    and strict prefers-reduced-motion respect.
 */
export default function SceneOne({ onNext }) {
  const [pulseActive, setPulseActive] = useState(false);
  const [sweepActive, setSweepActive] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    // Checkmark pulse & particle burst
    const pulseTimer = setTimeout(() => {
      setPulseActive(true);
    }, 920);

    // Trigger subtle sage light sweep after text has fully settled
    const sweepTimer = setTimeout(() => {
      setSweepActive(true);
    }, 2450);

    return () => {
      clearTimeout(pulseTimer);
      clearTimeout(sweepTimer);
    };
  }, []);

  const congratsLetters = Array.from('CONGRATULATIONS!');

  return (
    <motion.section
      className="scene-one-sage-root"
      onClick={onNext}
      title="Click anywhere to continue"
      initial={{ opacity: 0, backgroundColor: '#FAF9F6' }}
      animate={{ opacity: 1, backgroundColor: '#F6F4EF' }}
      exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Scene 1: The First Test"
    >
      <div className="scene-one-sage-content">
        {/* Animated Sage Checkmark with Soft Ripple & Burst */}
        <div className="sage-checkmark-stage">
          <motion.div
            className={`sage-checkmark-badge ${pulseActive ? 'is-settled' : ''}`}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Soft Expanding Sage Ripple */}
            {pulseActive && <div className="sage-ripple-ring" />}

            {/* Tiny Sage & Moss Particle Burst */}
            {pulseActive && (
              <div className="sage-spark-burst" aria-hidden="true">
                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                  <span
                    key={i}
                    className="sage-spark-speck"
                    style={{ transform: `rotate(${angle}deg) translateY(-26px)` }}
                  />
                ))}
              </div>
            )}

            <svg
              className="sage-checkmark-svg"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Sage Circular Outline Drawing */}
              <motion.circle
                cx="32"
                cy="32"
                r="28"
                stroke="#899582"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              />

              {/* Sage Checkmark Stroke Drawing */}
              <motion.path
                d="M20 33L28.5 41.5L44 23"
                stroke="#899582"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: prefersReducedMotion ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.42, delay: 0.62, ease: 'easeOut' }}
              />
            </svg>
          </motion.div>
        </div>

        {/* 1. "CONGRATULATIONS!" Individual Letter Motion */}
        <div className="sage-congrats-mask">
          <div className="sage-congrats-inner">
            <motion.span
              className="sage-glyph"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.9, scale: 1 }}
              transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : 0.95 }}
              aria-hidden="true"
            >
              ✦
            </motion.span>

            <h2 className="sage-congrats-title" aria-label="CONGRATULATIONS!">
              <span className="congrats-letters-cluster">
                {congratsLetters.map((char, index) => (
                  <span key={index} className="congrats-char-mask">
                    <motion.span
                      className="congrats-letter-char"
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                          : { y: '110%', opacity: 0, filter: 'blur(8px)' }
                      }
                      animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                      transition={{
                        type: 'spring',
                        stiffness: 220,
                        damping: 18,
                        delay: prefersReducedMotion ? 0 : 1.05 + index * 0.024,
                      }}
                    >
                      {char}
                    </motion.span>
                  </span>
                ))}
              </span>
            </h2>

            <motion.span
              className="sage-glyph"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.9, scale: 1 }}
              transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : 1.4 }}
              aria-hidden="true"
            >
              ✦
            </motion.span>
          </div>
        </div>

        {/* 2. Soft & Elegant Subtext Reveal (Starts as Congratulations begins settling) */}
        <motion.p
          className="sage-first-test-subtext"
          initial={
            prefersReducedMotion
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { y: 16, opacity: 0, filter: 'blur(5px)' }
          }
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          transition={{
            duration: 0.65,
            delay: prefersReducedMotion ? 0 : 1.42,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          You&apos;ve successfully passed the first test:
        </motion.p>

        {/* 3. "CLICKING THIS WEBSITE." Individual Word Reveals & Moss Dot Pop */}
        <motion.div
          className="sage-punchline-card"
          initial={
            prefersReducedMotion
              ? { opacity: 1, y: 0 }
              : { y: 18, opacity: 0 }
          }
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, delay: prefersReducedMotion ? 0 : 1.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="sage-card-glow" />
          <div className={`punchline-sweep-overlay ${sweepActive ? 'is-sweeping' : ''}`} />

          <h1 className="sage-punchline-text" aria-label="CLICKING THIS WEBSITE.">
            {/* Word 1: CLICKING */}
            <span className="punchline-word-mask">
              <motion.span
                className="punchline-word-span"
                initial={prefersReducedMotion ? { y: '0%', opacity: 1 } : { y: '115%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 210,
                  damping: 20,
                  delay: prefersReducedMotion ? 0 : 1.78,
                }}
              >
                CLICKING
              </motion.span>
            </span>

            {/* Word 2: THIS */}
            <span className="punchline-word-mask">
              <motion.span
                className="punchline-word-span"
                initial={prefersReducedMotion ? { y: '0%', opacity: 1 } : { y: '115%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 210,
                  damping: 20,
                  delay: prefersReducedMotion ? 0 : 1.94,
                }}
              >
                THIS
              </motion.span>
            </span>

            {/* Word 3: WEBSITE with final Moss Green dot pop */}
            <span className="punchline-word-mask website-wrap">
              <motion.span
                className="punchline-word-span"
                initial={prefersReducedMotion ? { y: '0%', opacity: 1 } : { y: '115%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 210,
                  damping: 20,
                  delay: prefersReducedMotion ? 0 : 2.10,
                }}
              >
                WEBSITE
              </motion.span>
              <motion.span
                className="sage-dot-pop"
                initial={prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 350,
                  damping: 14,
                  delay: prefersReducedMotion ? 0 : 2.32,
                }}
              >
                .
              </motion.span>
            </span>
          </h1>
        </motion.div>

        {/* 4. Progress Indicator with Smooth Bar Fill & Settling Caption */}
        <div className="sage-stage-indicator">
          <div className="sage-track">
            <motion.div
              className="sage-fill"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{
                duration: 2.3,
                delay: prefersReducedMotion ? 0 : 2.55,
                ease: 'linear',
              }}
            />
          </div>
          <motion.span
            className="sage-caption"
            initial={
              prefersReducedMotion
                ? { opacity: 1, letterSpacing: '0.1em' }
                : { opacity: 0, letterSpacing: '0.04em' }
            }
            animate={{ opacity: 1, letterSpacing: '0.1em' }}
            transition={{
              duration: 0.65,
              delay: prefersReducedMotion ? 0 : 2.55,
              ease: 'easeOut',
            }}
          >
            Step 1 of 2 • Click anywhere to advance
          </motion.span>
        </div>
      </div>
    </motion.section>
  );
}
