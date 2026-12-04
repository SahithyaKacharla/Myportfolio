import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { aboutHeroData } from '../../data/aboutData';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/**
 * Block 1 — Centered Editorial Hero (AboutHero.jsx)
 * Symmetrical single-column intro featuring eyebrow, headline, bio paragraph,
 * and subtly floating role pills without a portrait arch split.
 */
export default function AboutHero({ revealKey = 0 }) {
  const prefersReduced = useReducedMotion();

  const fadeUpItem = (delay = 0) => ({
    hidden: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        delay,
        ease: EDITORIAL_EASE,
      },
    },
  });

  return (
    <header className="about-hero-centered" aria-label="About Sahithya Kacharla">
      <motion.div
        key={revealKey}
        className="about-hero-content"
        initial="hidden"
        animate="visible"
      >
        {/* 1. Symmetrical Centered Monospace Eyebrow (0ms) */}
        <motion.div className="about-block-eyebrow" variants={fadeUpItem(0)}>
          <span className="eyebrow-accent-line" aria-hidden="true" />
          <span>{aboutHeroData.sectionLabel}</span>
          <span className="eyebrow-accent-line" aria-hidden="true" />
        </motion.div>

        {/* 2. Main Headline (100ms) */}
        <motion.h1
          className="about-hero-heading"
          aria-label={aboutHeroData.heading}
          variants={fadeUpItem(0.1)}
        >
          {aboutHeroData.heading}
        </motion.h1>

        {/* 3. Bio Paragraph (200ms) */}
        <motion.p className="about-hero-bio" variants={fadeUpItem(0.2)}>
          {aboutHeroData.bio}
        </motion.p>

        {/* 4. Skill Pills (300ms + 100ms intervals) */}
        <div className="about-hero-pills">
          {aboutHeroData.pills.map((pill, idx) => (
            <motion.div key={pill} variants={fadeUpItem(0.3 + idx * 0.1)}>
              <motion.div
                animate={
                  prefersReduced
                    ? undefined
                    : { y: idx % 2 === 0 ? [-2.5, 2.5, -2.5] : [2.5, -2.5, 2.5] }
                }
                transition={{
                  duration: 4 + idx * 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <span className="about-hero-pill">{pill}</span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </header>
  );
}
