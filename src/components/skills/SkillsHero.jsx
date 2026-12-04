import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { skillsHeroData } from '../../data/skillsData';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/**
 * Section 01 — Editorial Skills Hero (SkillsHero.jsx)
 * Clean full-width typographic header aligned directly with the Technical Arsenal bento grid below.
 */
export default function SkillsHero({ revealKey = 0 }) {
  const prefersReduced = useReducedMotion();

  const fadeUpItem = (delay = 0) => ({
    hidden: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.58,
        delay,
        ease: EDITORIAL_EASE,
      },
    },
  });

  return (
    <motion.header
      key={revealKey}
      className="skills-hero-header"
      initial="hidden"
      animate="visible"
      aria-label="Skills Hero"
    >
      <motion.div className="skills-block-eyebrow" variants={fadeUpItem(0)}>
        <span className="skills-eyebrow-line" aria-hidden="true" />
        <span>{skillsHeroData.sectionLabel}</span>
        <span className="skills-eyebrow-line" aria-hidden="true" />
      </motion.div>

      <motion.h1 className="skills-hero-heading" variants={fadeUpItem(0.08)}>
        {skillsHeroData.headingLines.map((line, index) => (
          <span key={index} className="skills-hero-heading-line">
            {line}
          </span>
        ))}
      </motion.h1>

      <motion.p className="skills-hero-subtitle" variants={fadeUpItem(0.16)}>
        {skillsHeroData.subtitle}
      </motion.p>
    </motion.header>
  );
}
