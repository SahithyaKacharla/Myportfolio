import React, { useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import ScrollTimelineRail from '../common/ScrollTimelineRail';
import { journeyData } from '../../data/aboutData';

/**
 * JourneyTimeline.jsx
 * Sub-component for Block 2:
 * - Scroll-drawn #768F68 vertical SVG timeline drawing downward across 2025 & 2026
 * - Alternating left/right milestone cards sliding smoothly inward on viewport entry
 * - Milestone node dots pulse/scale in (0.8 -> 1)
 * - Concludes with an animated terminal dot & smooth linear-gradient fade-out
 */
export default function JourneyTimeline() {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const editorialEase = [0.22, 1, 0.36, 1];

  return (
    <div ref={containerRef} className="timeline-container">
      {/* Scroll-Drawn #768F68 SVG Timeline Rail */}
      <ScrollTimelineRail
        targetRef={containerRef}
        offset={['start 80%', 'end 80%']}
        className="timeline-svg-rail"
      />

      {/* Year Groups */}
      {journeyData.years.map((yearGroup, yearIdx) => (
        <div key={yearGroup.year} className="timeline-year-group">
          {/* Year Marker Pill */}
          <motion.div
            className="timeline-year-header"
            initial={prefersReduced ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: editorialEase }}
          >
            <span className="timeline-year-pill">{yearGroup.year}</span>
          </motion.div>

          {/* Milestones List */}
          <div className="timeline-milestones-list">
            {yearGroup.milestones.map((milestone, idx) => {
              const isEven = (yearIdx * 3 + idx) % 2 === 0;

              return (
                <div
                  key={milestone.id}
                  className={`timeline-milestone-row ${isEven ? 'is-even' : 'is-odd'}`}
                >
                  {/* Center Node Dot — subtle pulse scale 0.8 -> 1 */}
                  <div className="milestone-center-node">
                    <motion.div
                      className="milestone-dot"
                      initial={prefersReduced ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                      whileInView={
                        prefersReduced
                          ? { scale: 1, opacity: 1 }
                          : { scale: [0.8, 1.16, 1], opacity: 1 }
                      }
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.55, delay: 0.08, ease: editorialEase }}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Milestone Card — smoothly slides inward */}
                  <div className="milestone-card-wrap">
                    <motion.article
                      className="milestone-card"
                      initial={
                        prefersReduced
                          ? { opacity: 1, x: 0 }
                          : { opacity: 0, x: isEven ? -26 : 26 }
                      }
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.65, ease: editorialEase }}
                    >
                      <span className="milestone-tag">{milestone.tag}</span>
                      <h4 className="milestone-title">{milestone.title}</h4>
                      <p className="milestone-description">{milestone.description}</p>
                    </motion.article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Terminal End Cap */}
      <motion.div
        className="timeline-end-cap"
        initial={prefersReduced ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
        whileInView={
          prefersReduced
            ? { scale: 1, opacity: 1 }
            : { scale: [0.8, 1.15, 1], opacity: 1 }
        }
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: editorialEase }}
        aria-hidden="true"
      >
        <span className="timeline-end-dot" />
      </motion.div>
    </div>
  );
}
