import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Users, Calendar, Award, ArrowUpRight } from 'lucide-react';
import { leadershipData } from '../../data/experienceData';
import { StarIcon } from '../common/Icons';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

const CARD_ICONS = {
  'lead-iitm-kaziranga': Users,
  'lead-university-events': Calendar,
  'lead-hack-hyderabad': Award,
};

/**
 * Section 03 — Leadership & Involvement (LeadershipInvolvement.jsx)
 * Balanced 3-column Bento showcase pairing Role & Organisation/Community
 * headers with structured Contribution vs. What I Learned insight blocks.
 */
export default function LeadershipInvolvement() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="experience-leadership"
      className="exp-section-block"
      aria-label="Leadership and Involvement"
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
          <span>{leadershipData.sectionLabel}</span>
          <span className="exp-eyebrow-line" aria-hidden="true" />
        </div>
        <h2 className="exp-section-heading">{leadershipData.heading}</h2>
        <p className="exp-section-subtext">{leadershipData.subtitle}</p>
      </motion.div>

      {/* Symmetrical 3-Column Bento Container */}
      <div className="exp-leadership-shell">
        <div className="exp-leadership-grid">
          {leadershipData.items.map((item, idx) => {
            const IconComponent = CARD_ICONS[item.id] || Users;

            return (
              <motion.article
                key={item.id}
                className="exp-leadership-card"
                initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.07,
                  ease: EDITORIAL_EASE,
                }}
              >
                <div>
                  {/* Top Header */}
                  <div className="exp-lead-card-top">
                    <div className="exp-lead-badge-group">
                      <span className="exp-lead-icon-box" aria-hidden="true">
                        <IconComponent size={16} />
                      </span>
                      <span className="exp-lead-tag">
                        {item.index} // {item.tag}
                      </span>
                    </div>

                    <span className="exp-lead-period">{item.period}</span>
                  </div>

                  {/* Role & Community */}
                  <div className="exp-lead-titles">
                    <h3 className="exp-lead-role">{item.role}</h3>
                    <p className="exp-lead-org">{item.organisation}</p>
                  </div>

                  {/* Contribution & What I Learned */}
                  <div className="exp-lead-details">
                    <div className="exp-lead-detail-block">
                      <span className="exp-lead-detail-label">Contribution</span>
                      <p className="exp-lead-detail-text">{item.contribution}</p>
                    </div>

                    <div className="exp-lead-learned-box">
                      <div className="exp-lead-learned-header">
                        <StarIcon size={10} color="#3B4A35" />
                        <span>What I Learned</span>
                      </div>
                      <p className="exp-lead-detail-text">{item.learned}</p>
                    </div>
                  </div>
                </div>

                {item.credentialUrl && (
                  <div className="exp-lead-footer">
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="exp-cert-link"
                    >
                      <span>Verified Credential</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
