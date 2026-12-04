import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, useReducedMotion } from 'framer-motion';
import { FastForward } from 'lucide-react';
import ParticleField from './ParticleField';
import SceneTwo from './SceneTwo';
import LiquidTransition from './LiquidTransition';
import './WelcomeExperience.css';

/**
 * Animated Cinematic Welcome Experience
 * - Opening Screen: "WELCOME TO MY PORTFOLIO." (SceneTwo directly as the starting page)
 * - Transitions via the organic Sage & Moss liquid wave surge into the Warm Ivory homepage
 * - The previous "The First Test / Congratulations" starting page is completely removed.
 */
export default function WelcomeExperience({ onComplete }) {
  const prefersReducedMotion = useReducedMotion();
  const [scene, setScene] = useState('welcome'); // 'welcome' | 'transitioning'
  const [transitionOrigin, setTransitionOrigin] = useState({
    x: window.innerWidth / 2,
    y: window.innerHeight * 0.72,
  });

  // Handle Enter Portfolio from SceneTwo with exact button click coordinates
  const handleEnterPortfolio = useCallback((origin) => {
    if (scene === 'transitioning') return;

    if (origin) {
      setTransitionOrigin(origin);
    }

    try {
      sessionStorage.setItem('sahithya_portfolio_intro_seen', 'true');
    } catch {
      // storage unavailable
    }

    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    setScene('transitioning');
  }, [scene, prefersReducedMotion, onComplete]);

  // Handle Skip Intro
  const handleSkipIntro = useCallback(() => {
    try {
      sessionStorage.setItem('sahithya_portfolio_intro_seen', 'true');
    } catch {
      // storage unavailable
    }
    onComplete();
  }, [onComplete]);

  // Listen for Escape key to quickly skip intro
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleSkipIntro();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSkipIntro]);

  return (
    <div
      className="welcome-experience-root"
      role="dialog"
      aria-modal="true"
      aria-label="Welcome Introduction"
    >
      {/* Background Multi-Layer Sage & Moss Particle System */}
      <ParticleField />

      {/* Top Header Bar: Skip Intro Button */}
      <header className="welcome-header">
        <div className="welcome-brand">
          <span className="brand-dot" />
          <span className="brand-text">SAHITHYA.DEV</span>
        </div>

        <button
          type="button"
          className="skip-intro-btn"
          onClick={handleSkipIntro}
          aria-label="Skip Introduction (Press Escape)"
          data-magnetic
          style={{ cursor: 'pointer' }}
        >
          <span>Skip Intro</span>
          <FastForward size={14} className="skip-icon" />
          <span className="key-badge">ESC</span>
        </button>
      </header>

      {/* Main Dynamic Stage: Welcome Screen Directly as the Opening Page */}
      <main className="welcome-stage">
        <AnimatePresence mode="wait">
          {scene === 'welcome' && (
            <SceneTwo key="welcome" onEnter={handleEnterPortfolio} />
          )}
        </AnimatePresence>
      </main>

      {/* The Organic Liquid-Flow Transition */}
      {scene === 'transitioning' && (
        <LiquidTransition
          origin={transitionOrigin}
          onComplete={onComplete}
        />
      )}
    </div>
  );
}
