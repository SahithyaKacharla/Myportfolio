import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, Calendar, ArrowUpRight, ChevronDown } from 'lucide-react';
import { experienceTimelineData } from '../../data/experienceData';
import { featuredProjectsData, moreExperimentsData } from '../../data/projectsData';
import ScrollTimelineRail from '../common/ScrollTimelineRail';
import { StarIcon } from '../common/Icons';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

function hasMatchingProject(skillName) {
  const normalized = skillName.toLowerCase();
  return [...featuredProjectsData, ...moreExperimentsData].some(
    (item) =>
      item.tech?.some((t) => t.toLowerCase() === normalized) ||
      item.matchSkills?.some((s) => s.toLowerCase() === normalized)
  );
}

/**
 * Section 02 — Experience Timeline (ExperienceTimeline.jsx)
 * Scroll-linked vertical sage-green timeline with animated node indicators,
 * org logo/monogram slot, responsibilities, skills gained, and clean terminal cap.
 */
export default function ExperienceTimeline({ onNavigate, isTransitioning = false }) {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [collapsedMap, setCollapsedMap] = useState({});

  const toggleResponsibilities = (entryId) => {
    setCollapsedMap((prev) => ({
      ...prev,
      [entryId]: !prev[entryId],
    }));
  };

  const handleSkillClick = (e, skillName) => {
    e.preventDefault();
    if (isTransitioning || !onNavigate) return;
    const rect = e.currentTarget.getBoundingClientRect();
    onNavigate(
      'projects',
      {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      },
      { skill: skillName }
    );
  };

  return (
    <section
      id="experience-timeline"
      className="exp-section-block"
      aria-label="Experience Timeline"
    >
      {/* Section Header */}
      <motion.div
        className="exp-section-header"
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.58, ease: EDITORIAL_EASE }}
      >
        <div className="exp-eyebrow">
          <span className="exp-eyebrow-line" aria-hidden="true" />
          <span>{experienceTimelineData.sectionLabel}</span>
          <span className="exp-eyebrow-line" aria-hidden="true" />
        </div>
        <h2 className="exp-section-heading">{experienceTimelineData.heading}</h2>
      </motion.div>

      {/* Scroll-Driven Vertical Sage SVG Rail + Experience Cards */}
      <div ref={containerRef} className="exp-timeline-rail-wrap">
        <ScrollTimelineRail
          targetRef={containerRef}
          offset={['start 82%', 'end 82%']}
          className="exp-rail-svg"
        />

        <div className="exp-timeline-list">
          {experienceTimelineData.entries.map((entry, idx) => {
            const isExpanded = !collapsedMap[entry.id];

            return (
              <div key={entry.id} className="exp-timeline-row">
                {/* Animated Sage Timeline Node Indicator */}
                <div className="exp-rail-node-col" aria-hidden="true">
                  <motion.div
                    className="exp-rail-node"
                    initial={prefersReduced ? { scale: 1, opacity: 1 } : { scale: 0.75, opacity: 0 }}
                    whileInView={
                      prefersReduced
                        ? { scale: 1, opacity: 1 }
                        : { scale: [0.75, 1.15, 1], opacity: 1 }
                    }
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: 0.06, ease: EDITORIAL_EASE }}
                  >
                    <StarIcon size={10} color="#3B4A35" />
                  </motion.div>
                </div>

                {/* Experience Editorial Card */}
                <motion.article
                  className="exp-timeline-card"
                  initial={prefersReduced ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.58,
                    delay: idx * 0.06,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  {/* Card Header: Logo/Emblem + Org & Role + Meta Pills */}
                  <div className="exp-card-top">
                    <div className="exp-card-identity">
                      <div className="exp-org-logo-box" aria-hidden={!entry.logoUrl}>
                        {entry.logoUrl ? (
                          <img
                            src={entry.logoUrl}
                            alt={`${entry.organisation} logo`}
                            className="exp-org-logo-img"
                            loading="lazy"
                          />
                        ) : (
                          <span className="exp-org-monogram">{entry.monogram}</span>
                        )}
                      </div>

                      <div>
                        <div className="exp-card-kicker-row">
                          <span className="exp-card-index-pill">
                            {entry.index} // {entry.typeBadge}
                          </span>
                        </div>
                        <h3 className="exp-card-role">{entry.role}</h3>
                        <p className="exp-card-org">{entry.organisation}</p>
                      </div>
                    </div>

                    <div className="exp-card-meta-badges">
                      <span className="exp-meta-pill">
                        <Calendar size={12} aria-hidden="true" />
                        <span>{entry.duration}</span>
                      </span>
                      <span className="exp-meta-pill">
                        <MapPin size={12} aria-hidden="true" />
                        <span>{entry.locationOrMode}</span>
                      </span>
                    </div>
                  </div>

                  {/* Key Responsibilities */}
                  <div className="exp-responsibilities-block">
                    <button
                      type="button"
                      className="exp-responsibilities-toggle"
                      aria-expanded={isExpanded}
                      onClick={() => toggleResponsibilities(entry.id)}
                    >
                      <span className="exp-resp-title">Key Responsibilities</span>
                      <ChevronDown
                        size={14}
                        className={`exp-resp-chevron ${isExpanded ? 'is-open' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    {isExpanded && (
                      <ul className="exp-resp-list">
                        {entry.responsibilities.map((item, rIdx) => (
                          <li key={rIdx} className="exp-resp-item">
                            <span className="exp-resp-bullet" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Footer: Skills Gained + Verified Links */}
                  <div className="exp-card-footer">
                    <div
                      className="exp-skills-gained"
                      aria-label={`Skills gained at ${entry.organisation}`}
                    >
                      {entry.skills.map((skill) => {
                        const isLinkable = hasMatchingProject(skill);
                        return isLinkable ? (
                          <button
                            key={skill}
                            type="button"
                            className="exp-skill-pill is-linkable"
                            onClick={(e) => handleSkillClick(e, skill)}
                            title={`View ${skill} projects`}
                          >
                            {skill}
                          </button>
                        ) : (
                          <span key={skill} className="exp-skill-pill">
                            {skill}
                          </span>
                        );
                      })}
                    </div>

                    {entry.links && entry.links.length > 0 && (
                      <div className="exp-card-links">
                        {entry.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`exp-card-link-btn ${link.primary ? 'is-primary' : ''}`}
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
