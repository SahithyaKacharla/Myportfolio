import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { experienceClosingData } from '../../data/experienceData';
import { StarIcon } from '../common/Icons';
import MagneticWrap from '../common/MagneticWrap';
import ExperienceHero from './ExperienceHero';
import ExperienceTimeline from './ExperienceTimeline';
import LeadershipInvolvement from './LeadershipInvolvement';
import GrowingThroughExperience from './GrowingThroughExperience';
import '../../styles/experience.css';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/**
 * ExperienceSection.jsx — 05. Experience
 * Orchestrates Hero (01), Scroll-Driven Timeline (02), Leadership & Involvement (03),
 * Growing Through Experience (04), and Closing Contact CTA (05).
 */
export default function ExperienceSection({
  revealKey = 0,
  onNavigate,
  isTransitioning = false,
}) {
  const prefersReduced = useReducedMotion();

  const handleNav = (e, destination) => {
    e.preventDefault();
    if (isTransitioning || !onNavigate) return;
    const rect = e.currentTarget.getBoundingClientRect();
    onNavigate(destination, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <section
      id="experience"
      className="experience-section-root"
      aria-label="Experience Section"
    >
      <div className="experience-container">
        {/* 01 / WHAT I'VE DONE */}
        <ExperienceHero revealKey={revealKey} />

        {/* 02 / PROFESSIONAL & TECHNICAL EXPERIENCE TIMELINE */}
        <ExperienceTimeline onNavigate={onNavigate} isTransitioning={isTransitioning} />

        {/* 03 / LEADERSHIP & INVOLVEMENT */}
        <LeadershipInvolvement />

        {/* 04 / GROWING THROUGH EXPERIENCE */}
        <GrowingThroughExperience />

        {/* 05 / CLOSING SECTION ("Still Learning. Always Building.") */}
        <motion.section
          className="exp-closing-banner"
          aria-label="Closing Reflection"
          initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        >
          <div className="exp-closing-dots" aria-hidden="true" />

          <div className="exp-closing-content">
            <div className="exp-eyebrow">
              <span className="exp-eyebrow-line" aria-hidden="true" />
              <span>{experienceClosingData.sectionLabel}</span>
            </div>

            <h2 className="exp-closing-heading">{experienceClosingData.heading}</h2>
            <p className="exp-closing-subtitle">{experienceClosingData.subtitle}</p>
          </div>

          <div className="exp-closing-actions">
            <MagneticWrap>
              <a
                href="#contact"
                onClick={(e) => handleNav(e, 'contact')}
                className="exp-closing-cta-btn"
                aria-label="Let's Connect — Go to Contact Section"
              >
                <StarIcon size={12} color="#F6F4EF" />
                <span>{experienceClosingData.ctaLabel}</span>
                <ArrowRight size={16} className="exp-closing-arrow" aria-hidden="true" />
              </a>
            </MagneticWrap>

            <MagneticWrap>
              <a
                href="#projects"
                onClick={(e) => handleNav(e, 'projects')}
                className="exp-closing-secondary-btn"
                aria-label="Back to Projects"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>View Projects</span>
              </a>
            </MagneticWrap>
          </div>
        </motion.section>
      </div>
    </section>
  );
}
