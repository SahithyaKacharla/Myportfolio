import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { opportunitiesData } from '../../data/contactData';
import { StarIcon } from '../common/Icons';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/**
 * Section 04 — Open To Opportunities (OpportunitiesSection.jsx)
 * Interactive 4-card grid ("Currently open to...") that pre-fills the contact form Subject
 * when clicked so visitors can jump straight into a focused conversation.
 */
export default function OpportunitiesSection({ selectedOppId, onSelectOpportunity }) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="contact-opportunities"
      className="contact-section-block"
      aria-label="Open to Opportunities"
    >
      <motion.div
        className="contact-section-header"
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
      >
        <div className="contact-eyebrow">
          <span className="contact-eyebrow-line" aria-hidden="true" />
          <span>{opportunitiesData.sectionLabel}</span>
          <span className="contact-eyebrow-line" aria-hidden="true" />
        </div>
        <h2 className="contact-section-heading">{opportunitiesData.heading}</h2>
        <p className="contact-section-subtext">{opportunitiesData.subtitle}</p>
      </motion.div>

      <div className="contact-opportunities-grid">
        {opportunitiesData.items.map((item, idx) => {
          const isSelected = selectedOppId === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              className={`contact-opportunity-card ${isSelected ? 'is-selected' : ''}`}
              aria-pressed={isSelected}
              onClick={() => onSelectOpportunity?.(item)}
              initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: EDITORIAL_EASE }}
            >
              <div className="contact-opp-divider-track" aria-hidden="true">
                <span className="contact-opp-divider-fill" />
              </div>

              <div>
                <div className="contact-opp-top">
                  <span className="contact-opp-kicker">
                    {item.num} // {item.tag}
                  </span>
                  <span className="contact-opp-star" aria-hidden="true">
                    <StarIcon size={12} />
                  </span>
                </div>

                <h3 className="contact-opp-title">{item.title}</h3>
                <p className="contact-opp-desc">{item.description}</p>
              </div>

              <div className="contact-opp-footer">
                <span className="contact-opp-action">
                  <span>{isSelected ? 'Selected in form' : 'Use as subject'}</span>
                  <ArrowUp size={12} aria-hidden="true" />
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
