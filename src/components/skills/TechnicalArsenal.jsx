import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { technicalArsenalData, getSkillUsageTooltip } from '../../data/skillsData';
import { SkillPillIcon, CategoryHeaderIcon } from './skillIcons';
import MagneticWrap from '../common/MagneticWrap';
import TiltSpotlightCard from '../common/TiltSpotlightCard';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];
const PILL_TILT_ANGLES = [-3, 2.4, -1.9, 2.8, -2.5, 2.1, -2.2, 3, -1.6, 1.8];

function getPillTiltAngle(label) {
  let hash = 0;
  for (let i = 0; i < label.length; i += 1) {
    hash = (hash * 31 + label.charCodeAt(i)) | 0;
  }
  return PILL_TILT_ANGLES[Math.abs(hash) % PILL_TILT_ANGLES.length];
}

/**
 * Interactive magnetic skill pill with sleek proof-of-work hover tooltip
 * that navigates directly to 04. Projects filtered by the selected skill.
 */
function InteractiveSkillPill({ skill, onSelectSkill, prefersReduced }) {
  const [isHovered, setIsHovered] = useState(false);
  const usageLabel = getSkillUsageTooltip(skill);

  return (
    <div
      className="skills-pill-tooltip-anchor"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <AnimatePresence>
        {isHovered && (
          <motion.span
            role="tooltip"
            className="skills-pill-usage-tooltip"
            initial={
              prefersReduced
                ? { opacity: 1, x: '-50%', y: 0 }
                : { opacity: 0, x: '-50%', y: 5, scale: 0.96 }
            }
            animate={{ opacity: 1, x: '-50%', y: 0, scale: 1 }}
            exit={
              prefersReduced
                ? { opacity: 0, x: '-50%' }
                : { opacity: 0, x: '-50%', y: 4, scale: 0.96 }
            }
            transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
          >
            {usageLabel}
          </motion.span>
        )}
      </AnimatePresence>

      <MagneticWrap
        strength={0.22}
        maxOffset={3}
        className="skills-pill-magnetic-wrap"
      >
        <motion.button
          type="button"
          className="skills-item-pill"
          onClick={(e) => onSelectSkill?.(skill, e)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          whileHover={
            prefersReduced
              ? undefined
              : {
                  scale: 1.09,
                  y: -3,
                  rotate: getPillTiltAngle(skill),
                }
          }
          whileTap={prefersReduced ? undefined : { scale: 0.95, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 12 }}
          aria-label={`${skill} — ${usageLabel}`}
        >
          <SkillPillIcon name={skill} />
          <span>{skill}</span>
        </motion.button>
      </MagneticWrap>
    </div>
  );
}

/**
 * Tactile Bento category card with 3D perspective tilt, cursor-tracking
 * #899582/15 sage spotlight, and interactive spring-pop magnetic skill pills.
 */
function BentoSkillCard({ category, onSelectSkill, variants, prefersReduced }) {
  return (
    <TiltSpotlightCard
      as="article"
      id={category.id}
      className={`skills-bento-card ${category.gridSpan}`}
      variants={variants}
      maxTilt={4.5}
      spotlightRadius={420}
      hoverY={-4}
    >
      <div className="skills-bento-top">
        <div className="skills-bento-card-header">
          <span className="skills-bento-kicker-pill">{category.kicker}</span>
          <span className="skills-category-badge" aria-hidden="true">
            <CategoryHeaderIcon iconKey={category.iconKey} size={20} />
          </span>
        </div>
        <h3 className="skills-bento-title">{category.title}</h3>
        <p className="skills-bento-desc">{category.description}</p>
      </div>

      <div className="skills-pill-list" aria-label={`${category.title} skills`}>
        {category.skills.map((skill) => (
          <InteractiveSkillPill
            key={skill}
            skill={skill}
            onSelectSkill={onSelectSkill}
            prefersReduced={prefersReduced}
          />
        ))}
      </div>
    </TiltSpotlightCard>
  );
}

/**
 * Section 02 — Technical Arsenal (TechnicalArsenal.jsx)
 * Balanced 3x2 Editorial Bento Grid (6 equal-width categories).
 */
export default function TechnicalArsenal({ onSelectSkill }) {
  const prefersReduced = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.07,
        delayChildren: 0.04,
      },
    },
  };

  const cardVariants = {
    hidden: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.52,
        ease: EDITORIAL_EASE,
      },
    },
  };

  return (
    <section
      id="skills-arsenal"
      className="skills-arsenal-wrapper skills-section-block"
      aria-label="Technical Arsenal"
    >
      {/* Header */}
      <motion.div
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
      >
        <div className="skills-block-eyebrow">
          <span className="skills-eyebrow-line" aria-hidden="true" />
          <span>{technicalArsenalData.sectionLabel}</span>
        </div>
        <h2 className="skills-block-heading">{technicalArsenalData.heading}</h2>
      </motion.div>

      {/* Balanced 3x2 Editorial Bento Grid */}
      <motion.div
        className="skills-bento-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.06 }}
      >
        {technicalArsenalData.categories.map((category) => (
          <BentoSkillCard
            key={category.id}
            category={category}
            onSelectSkill={onSelectSkill}
            variants={cardVariants}
            prefersReduced={prefersReduced}
          />
        ))}
      </motion.div>
    </section>
  );
}
