import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { personalInfo } from '../../data/resumeData';
import './SceneTwo.css';

/**
 * Scene 2: Welcome to My Portfolio (Unified Warm Ivory & Sage)
 * - Large charcoal typography on Warm Off-White (#F6F4EF)
 * - "WELCOME TO" revealed between horizontal sage accent lines
 * - "MY PORTFOLIO." rises through an overflow clipping mask
 * - "SAHITHYA KACHARLA" enters via smooth spring animation
 * - Tagline transitions from soft blur to sharp text
 * - Enter Portfolio button in Muted Sage (#899582) initiating the sage liquid-flow transition
 */
export default function SceneTwo({ onEnter }) {
  const buttonRef = useRef(null);
  const [isActivating, setIsActivating] = useState(false);

  const handleClick = useCallback(() => {
    if (isActivating) return;
    setIsActivating(true);

    let origin = { x: window.innerWidth / 2, y: window.innerHeight * 0.72 };
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      origin = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    }

    // Brief tactile button compression before sage liquid surge
    setTimeout(() => {
      onEnter(origin);
    }, 180);
  }, [isActivating, onEnter]);

  // Keyboard shortcut: Press Enter to trigger button
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter') {
        handleClick();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleClick]);

  return (
    <motion.section
      className="scene-two-sage-root"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.3 } }}
      aria-label="Scene 2: Welcome"
    >
      <div className="sage-ambient-center-glow" />

      <div className="scene-two-sage-content">
        {/* A. WELCOME TO between animated horizontal sage lines */}
        <div className="sage-eyebrow-row">
          <motion.span
            className="sage-eyebrow-rule"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.span
            className="sage-eyebrow-text"
            initial={{ opacity: 0, letterSpacing: '0.15em' }}
            animate={{ opacity: 1, letterSpacing: '0.35em' }}
            transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          >
            WELCOME TO
          </motion.span>
          <motion.span
            className="sage-eyebrow-rule"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        {/* B. MY PORTFOLIO rising through a clipping mask */}
        <div className="sage-title-clipping-mask">
          <motion.h1
            className="sage-scene-title"
            initial={{ y: '115%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            MY PORTFOLIO<span className="sage-title-dot">.</span>
          </motion.h1>
        </div>

        {/* C. SAHITHYA KACHARLA entering via spring animation */}
        <motion.div
          className="sage-name-pill"
          initial={{ scale: 0.9, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{
            type: 'spring',
            stiffness: 260,
            damping: 20,
            delay: 0.6,
          }}
        >
          <div className="sage-sparkle-box" aria-hidden="true">
            <Sparkles size={15} />
          </div>
          <span className="sage-name-text">{personalInfo.name.toUpperCase()}</span>
        </motion.div>

        {/* D. Tagline with movement and blur reduction */}
        <motion.p
          className="sage-tagline"
          initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.65, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          &ldquo;{personalInfo.tagline}&rdquo;
        </motion.p>

        {/* E. Enter Portfolio Button in Muted Sage */}
        <motion.div
          className="sage-enter-btn-wrapper"
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            ref={buttonRef}
            type="button"
            className={`sage-enter-btn ${isActivating ? 'is-compressing' : ''}`}
            onClick={handleClick}
            autoFocus
            aria-label={`Enter ${personalInfo.name}'s Portfolio`}
            data-magnetic
            style={{ cursor: 'pointer' }}
          >
            <span className="btn-ambient-sage-halo" aria-hidden="true" />

            <span className="btn-label-text text-white" style={{ color: '#FFFFFF' }}>ENTER PORTFOLIO</span>
            <span className="btn-arrow-box" aria-hidden="true">
              <ArrowRight size={20} className="arrow-svg text-white" style={{ color: '#FFFFFF', stroke: '#FFFFFF' }} />
            </span>

            {isActivating && <span className="sage-energy-burst" />}
          </button>

          <span className="sage-enter-hint">Press Enter ↵ or click to trigger fluid flow</span>
        </motion.div>
      </div>
    </motion.section>
  );
}
