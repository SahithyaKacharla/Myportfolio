import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { projectsHeroData } from '../../data/projectsData';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/**
 * Section 01 — Compact Editorial Projects Hero (ProjectsHero.jsx)
 * Clean typography-driven header aligned directly with Featured Builds below.
 */
export default function ProjectsHero({ revealKey = 0 }) {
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
      className="projects-hero-header"
      initial="hidden"
      animate="visible"
      aria-label="Projects Hero"
    >
      <motion.div className="projects-eyebrow" variants={fadeUpItem(0)}>
        <span className="projects-eyebrow-line" aria-hidden="true" />
        <span>{projectsHeroData.sectionLabel}</span>
        <span className="projects-eyebrow-line" aria-hidden="true" />
      </motion.div>

      <motion.h1 className="projects-hero-heading" variants={fadeUpItem(0.08)}>
        {projectsHeroData.heading}
      </motion.h1>

      <motion.p className="projects-hero-subtitle" variants={fadeUpItem(0.16)}>
        {projectsHeroData.subtitle}
      </motion.p>
    </motion.header>
  );
}
