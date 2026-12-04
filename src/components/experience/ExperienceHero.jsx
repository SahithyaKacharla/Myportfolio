import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, FileText, ChevronDown } from 'lucide-react';
import { experienceHeroData } from '../../data/experienceData';
import MagneticWrap from '../common/MagneticWrap';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/**
 * Section 01 — Centered Editorial Experience Hero (ExperienceHero.jsx)
 * Focused typographic intro ("WHAT I'VE DONE" / "Experience & Beyond")
 * with smooth entrance choreography and quick scroll / resume actions.
 */
export default function ExperienceHero({ revealKey = 0 }) {
  const prefersReduced = useReducedMotion();

  const fadeUpItem = (delay = 0) => ({
    hidden: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.62,
        delay,
        ease: EDITORIAL_EASE,
      },
    },
  });

  const handleScrollToTimeline = () => {
    const el = document.getElementById('experience-timeline');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="exp-hero-centered" aria-label="Experience Hero">
      <motion.div
        key={revealKey}
        className="exp-hero-content"
        initial="hidden"
        animate="visible"
      >
        <motion.div className="exp-eyebrow" variants={fadeUpItem(0)}>
          <span className="exp-eyebrow-line" aria-hidden="true" />
          <span>{experienceHeroData.sectionLabel}</span>
          <span className="exp-eyebrow-line" aria-hidden="true" />
        </motion.div>

        <motion.h1 className="exp-hero-heading" variants={fadeUpItem(0.1)}>
          {experienceHeroData.heading}
        </motion.h1>

        <motion.p className="exp-hero-subtitle" variants={fadeUpItem(0.2)}>
          {experienceHeroData.subtitle}
        </motion.p>

        <motion.div className="exp-hero-actions" variants={fadeUpItem(0.28)}>
          <MagneticWrap>
            <button
              type="button"
              onClick={handleScrollToTimeline}
              className="exp-hero-btn-primary"
            >
              <span>Explore Journey</span>
              <ChevronDown size={15} aria-hidden="true" />
            </button>
          </MagneticWrap>

          <MagneticWrap>
            <a
              href={experienceHeroData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="exp-hero-btn-secondary"
              aria-label="Open Resume PDF"
            >
              <FileText size={14} aria-hidden="true" />
              <span>Resume PDF</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </MagneticWrap>
        </motion.div>
      </motion.div>
    </header>
  );
}
