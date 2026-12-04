import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { growingThroughExperienceData } from '../../data/experienceData';
import { StarIcon } from '../common/Icons';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/**
 * Section 04 — Growing Through Experience (GrowingThroughExperience.jsx)
 * Interactive 8-card typographic grid displaying human & problem-solving capabilities
 * with zero ordinary progress bars. Clicking or focusing a card inspects its grounded reflection.
 */
export default function GrowingThroughExperience() {
  const prefersReduced = useReducedMotion();
  const [activeSkillNum, setActiveSkillNum] = useState(
    growingThroughExperienceData.skills[0].num
  );

  const selectedSkill =
    growingThroughExperienceData.skills.find((s) => s.num === activeSkillNum) ||
    growingThroughExperienceData.skills[0];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.06,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.48, ease: EDITORIAL_EASE },
    },
  };

  return (
    <section
      id="experience-growth"
      className="exp-section-block"
      aria-label="Growing Through Experience"
    >
      {/* Header */}
      <motion.div
        className="exp-section-header"
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.58, ease: EDITORIAL_EASE }}
      >
        <div className="exp-eyebrow">
          <span className="exp-eyebrow-line" aria-hidden="true" />
          <span>{growingThroughExperienceData.sectionLabel}</span>
          <span className="exp-eyebrow-line" aria-hidden="true" />
        </div>
        <h2 className="exp-section-heading">{growingThroughExperienceData.heading}</h2>
        <p className="exp-section-subtext">{growingThroughExperienceData.subtitle}</p>
      </motion.div>

      {/* 8 Minimal Interactive Capability Cards (4x2 Desktop) */}
      <motion.div
        className="exp-growth-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
      >
        {growingThroughExperienceData.skills.map((skill) => {
          const isSelected = skill.num === activeSkillNum;
          return (
            <motion.button
              key={skill.num}
              type="button"
              variants={itemVariants}
              className={`exp-growth-card ${isSelected ? 'is-selected' : ''}`}
              aria-pressed={isSelected}
              onClick={() => setActiveSkillNum(skill.num)}
              onMouseEnter={() => setActiveSkillNum(skill.num)}
            >
              {/* Animated Top Hairline Rule */}
              <div className="exp-growth-divider-track" aria-hidden="true">
                <span className="exp-growth-divider-fill" />
              </div>

              <div className="exp-growth-top-row">
                <span className="exp-growth-num">{skill.num}</span>
                <span className="exp-growth-star" aria-hidden="true">
                  <StarIcon size={11} />
                </span>
              </div>

              <h3 className="exp-growth-title">{skill.title}</h3>
              <p className="exp-growth-context">{skill.context}</p>
            </motion.button>
          );
        })}
      </motion.div>

      {/* Interactive Grounded Reflection Strip */}
      <div className="exp-growth-reflection-bar" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedSkill.num}
            className="exp-growth-reflection-inner"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
          >
            <div className="exp-growth-ref-badge">
              <StarIcon size={11} color="#3B4A35" />
              <span>
                {selectedSkill.num} // {selectedSkill.title.toUpperCase()}
              </span>
            </div>
            <p className="exp-growth-ref-text">{selectedSkill.reflection}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
