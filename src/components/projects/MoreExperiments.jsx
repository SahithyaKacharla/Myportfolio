import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { StarIcon, GithubIcon } from '../common/Icons';
import TiltSpotlightCard from '../common/TiltSpotlightCard';
import ProjectVisualPreview from './ProjectVisualPreview';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/**
 * Section 03 — More Experiments (MoreExperiments.jsx)
 * 3-column grid for backend labs, CLI tools, and focused utilities,
 * each topped with a tailored 16:10 light-mode visual UI preview.
 */
export default function MoreExperiments({
  experiments,
  activeSkill,
  onSelectSkill,
  onClearAllFilters,
}) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="projects-experiments"
      className="projects-section-block"
      aria-label="More Experiments"
    >
      <motion.div
        className="projects-experiments-header"
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
      >
        <div>
          <div className="projects-eyebrow">
            <span className="projects-eyebrow-line" aria-hidden="true" />
            <span>03 / MORE EXPERIMENTS</span>
          </div>
          <h2 className="projects-section-heading">
            Focused utilities, backend labs &amp; early coursework.
          </h2>
        </div>

        {activeSkill && experiments.length > 0 && (
          <button
            type="button"
            className="projects-experiments-reset"
            onClick={onClearAllFilters}
          >
            View all experiments
          </button>
        )}
      </motion.div>

      {experiments.length > 0 ? (
        <motion.div layout className="projects-experiments-grid">
          <AnimatePresence mode="popLayout">
            {experiments.map((item, idx) => (
              <TiltSpotlightCard
                key={item.id}
                as="article"
                layout="position"
                className="experiment-compact-card"
                maxTilt={4.5}
                spotlightRadius={360}
                hoverY={-3}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
                transition={{
                  layout: { duration: 0.32, ease: EDITORIAL_EASE },
                  duration: 0.32,
                  delay: prefersReduced ? 0 : Math.min(idx * 0.04, 0.18),
                  ease: EDITORIAL_EASE,
                }}
              >
                {/* 16:10 Tailored Visual Preview */}
                <ProjectVisualPreview project={item} variant="compact" />

                {/* Card Copy & Links Body */}
                <div className="experiment-card-body">
                  <div>
                    <div className="experiment-top-row">
                      <span className="experiment-num-type">
                        {item.index} // {item.type}
                      </span>
                      <span className="experiment-star" aria-hidden="true">
                        <StarIcon size={12} />
                      </span>
                    </div>
                    <h3 className="experiment-title">{item.title}</h3>
                    <p className="experiment-desc">{item.description}</p>
                  </div>

                  <div className="experiment-footer">
                    <div className="project-tech-pills">
                      {item.tech.map((tech) => {
                        const isMatched =
                          activeSkill && activeSkill.toLowerCase() === tech.toLowerCase();
                        return (
                          <button
                            key={tech}
                            type="button"
                            className={`project-tech-pill is-compact ${isMatched ? 'is-matched' : ''}`}
                            onClick={() => onSelectSkill(isMatched ? null : tech)}
                          >
                            {tech}
                          </button>
                        );
                      })}
                    </div>

                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="experiment-github-link"
                      aria-label={`${item.title} on GitHub`}
                    >
                      <GithubIcon size={14} />
                      <span>GitHub</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </TiltSpotlightCard>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="projects-experiments-empty">
          <p>
            No separate experiment repository matches the current filter —{' '}
            <button type="button" className="projects-inline-reset" onClick={onClearAllFilters}>
              reset filter to view all 6 experiments
            </button>
            .
          </p>
        </div>
      )}
    </section>
  );
}
