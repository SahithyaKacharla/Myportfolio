import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { beyondCodeData } from '../../data/skillsData';
import { StarIcon } from '../common/Icons';
import MagneticWrap from '../common/MagneticWrap';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/**
 * Section 04 — Beyond the Code (BeyondCode.jsx)
 * Minimal 4-column horizontal strip:
 * - Animated olive top divider draws left-to-right (0% -> 100%) on hover
 * - Number (`01`-`04`) subtly shifts and `✦` rotates 90deg on hover
 * - Subtle closing CTA row leading cleanly into the Footer
 */
export default function BeyondCode({ onNavigate, isTransitioning = false }) {
  const prefersReduced = useReducedMotion();

  const handleCtaNavigate = (e, destination) => {
    e.preventDefault();
    if (isTransitioning) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const originPoint = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };

    if (onNavigate) {
      onNavigate(destination, originPoint);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: EDITORIAL_EASE },
    },
  };

  return (
    <section
      id="skills-beyond"
      className="skills-beyond-wrapper skills-section-block"
      aria-label="How I Collaborate"
    >
      {/* Header */}
      <motion.div
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
      >
        <div className="skills-block-eyebrow">
          <span className="skills-eyebrow-line" aria-hidden="true" />
          <span>{beyondCodeData.sectionLabel}</span>
        </div>
        <h2 className="skills-block-heading">{beyondCodeData.heading}</h2>
      </motion.div>

      {/* Compact 4-Column Horizontal Strip */}
      <motion.div
        className="skills-habits-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {beyondCodeData.habits.map((habit) => (
          <motion.article
            key={habit.num}
            className="skills-habit-card"
            variants={itemVariants}
            tabIndex={0}
          >
            {/* Animated Top Hairline Rule (draws 0% -> 100% in deep olive on hover) */}
            <div className="skills-habit-divider-track" aria-hidden="true">
              <span className="skills-habit-divider-fill" />
            </div>

            <div className="skills-habit-top-row">
              <span className="skills-habit-num">{habit.num}</span>
              <span className="skills-habit-star" aria-hidden="true">
                <StarIcon size={11} />
              </span>
            </div>
            <h3 className="skills-habit-title">{habit.title}</h3>
            <p className="skills-habit-desc">{habit.description}</p>
          </motion.article>
        ))}
      </motion.div>

      {/* Subtle Closing CTA Row */}
      <motion.div
        className="skills-closing-cta-row"
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: 0.1, ease: EDITORIAL_EASE }}
      >
        <div className="skills-closing-note">
          <StarIcon size={12} color="#3B4A35" />
          <span>NEXT CHAPTER</span>
        </div>

        <div className="skills-closing-actions">
          <MagneticWrap>
            <a
              href="#projects"
              onClick={(e) => handleCtaNavigate(e, 'projects')}
              className="skills-cta-btn-primary"
              aria-label="Explore My Projects"
            >
              <span>Explore My Projects</span>
              <ArrowUpRight size={16} className="skills-cta-arrow" aria-hidden="true" />
            </a>
          </MagneticWrap>

          <MagneticWrap>
            <a
              href="#experience"
              onClick={(e) => handleCtaNavigate(e, 'experience')}
              className="skills-cta-btn-secondary"
              aria-label="View Experience"
            >
              <span>View Experience</span>
            </a>
          </MagneticWrap>
        </div>
      </motion.div>
    </section>
  );
}
