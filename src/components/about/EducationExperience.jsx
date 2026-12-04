import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { educationExperienceData } from '../../data/aboutData';

/**
 * Block 4 — Education (EducationExperience.jsx)
 * Side-by-side two-column academic foundation cards (Aurora x NIAT & IIT Madras).
 */
export default function EducationExperience() {
  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <section id="about-education" className="edu-exp-wrapper about-section-block" aria-label="Education">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="about-block-eyebrow">
          <span className="eyebrow-accent-line" aria-hidden="true" />
          <span>{educationExperienceData.sectionLabel}</span>
        </div>
        <h3 className="about-block-heading">{educationExperienceData.heading}</h3>
      </motion.div>

      {/* Two-Column Side-by-Side Degree Cards */}
      <div className="edu-exp-grid">
        {educationExperienceData.education.map((item, idx) => (
          <motion.article
            key={item.id}
            className="edu-exp-column"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: idx * 0.1 }}
          >
            <div className="edu-exp-header">
              <div className="edu-exp-icon-box" aria-hidden="true">
                <GraduationCap size={22} />
              </div>
              <div className="edu-header-meta">
                <span className="edu-date-badge">{item.period}</span>
                <span className="edu-tag-pill">{item.badge}</span>
              </div>
              <span className="bento-sparkle-icon edu-exp-sparkle" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                  <path d="M12 2C12 7.52285 16.4772 12 22 12C16.4772 12 12 16.4772 12 22C12 16.4772 7.52285 12 2 12C7.52285 12 12 7.52285 12 2Z" />
                </svg>
              </span>
            </div>

            <div className="edu-item">
              <h4 className="edu-degree">{item.degree}</h4>
              <p className="edu-institution">{item.institution}</p>
              <p className="edu-details">{item.details}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
