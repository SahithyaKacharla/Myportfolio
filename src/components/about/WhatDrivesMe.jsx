import React from 'react';
import { motion } from 'framer-motion';
import { drivesMeData } from '../../data/aboutData';

/**
 * Block 3 — What Drives Me (WhatDrivesMe.jsx)
 * Asymmetric 4-card Bento Grid (7-col / 5-col top, 5-col / 7-col bottom on desktop)
 * - Informational cards (engineering principles, no misleading clickable link arrows)
 * - On hover: subtle lift (-4px), sage border highlight (#899581), and 45deg rotation on ✦ star icon
 */
export default function WhatDrivesMe() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <section id="about-mindsets" className="what-drives-me-wrapper about-section-block" aria-label="What Drives Me">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="about-block-eyebrow">
          <span className="eyebrow-accent-line" aria-hidden="true" />
          <span>{drivesMeData.sectionLabel}</span>
        </div>
        <h3 className="about-block-heading">{drivesMeData.heading}</h3>
      </motion.div>

      {/* Asymmetric Bento Grid */}
      <motion.div
        className="bento-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {drivesMeData.cards.map((card) => (
          <motion.article
            key={card.id}
            className={`bento-card ${card.gridSpan}`}
            variants={cardVariants}
          >
            <div>
              <div className="bento-card-header">
                <span className="bento-kicker">{card.kicker}</span>
                <span className="bento-sparkle-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                    <path d="M12 2C12 7.52285 16.4772 12 22 12C16.4772 12 12 16.4772 12 22C12 16.4772 7.52285 12 2 12C7.52285 12 12 7.52285 12 2Z" />
                  </svg>
                </span>
              </div>
              <h4 className="bento-card-title">{card.title}</h4>
              <p className="bento-card-desc">{card.description}</p>
            </div>

            <div className="bento-card-footer">
              <span className="bento-tag">{card.tag}</span>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
