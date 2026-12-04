import React from 'react';
import { motion } from 'framer-motion';
import { journeyData } from '../../data/aboutData';
import JourneyTimeline from './JourneyTimeline';

/**
 * Block 2 — My Journey (MyJourney.jsx)
 * - Monospace Label: 02 / MY JOURNEY
 * - Section Heading: "From writing my first lines of code to building intelligent web systems."
 * - Vertical SVG path scroll-driven timeline with 2025 and 2026 milestones
 */
export default function MyJourney() {
  return (
    <section id="about-journey" className="my-journey-wrapper about-section-block" aria-label="My Journey">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="about-block-eyebrow">
          <span className="eyebrow-accent-line" aria-hidden="true" />
          <span>{journeyData.sectionLabel}</span>
        </div>
        <h3 className="about-block-heading">{journeyData.heading}</h3>
      </motion.div>

      {/* Interactive Timeline */}
      <JourneyTimeline />
    </section>
  );
}
