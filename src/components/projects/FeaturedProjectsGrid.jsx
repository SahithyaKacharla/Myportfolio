import React from 'react';
import { motion, AnimatePresence, LayoutGroup, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import TiltSpotlightCard from '../common/TiltSpotlightCard';
import {
  projectCategoryTabs,
  getCategoryProjectCount,
} from '../../data/projectsData';
import { StarIcon, GithubIcon } from '../common/Icons';
import ProjectVisualPreview from './ProjectVisualPreview';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/**
 * Section 02 — Featured Builds (FeaturedProjectsGrid.jsx)
 * Interactive category filter bar with dynamic counts, Framer Motion
 * layout reordering, clickable Case Study cards, and upgraded visual covers.
 */
export default function FeaturedProjectsGrid({
  projects,
  activeCategory,
  activeSkill,
  onSelectCategory,
  onSelectSkill,
  onClearAllFilters,
  onOpenCaseStudy,
}) {
  const prefersReduced = useReducedMotion();

  const handleCardKeyDown = (e, projectId) => {
    if (e.key === 'Enter' || e.key === ' ') {
      // Ignore keyboard activation bubbling from inner buttons/links
      if (e.target !== e.currentTarget) return;
      e.preventDefault();
      onOpenCaseStudy?.(projectId);
    }
  };

  return (
    <section
      id="projects-featured"
      className="projects-section-block"
      aria-label="Featured Builds"
    >
      {/* Section Header */}
      <motion.div
        className="projects-featured-header"
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
      >
        <div>
          <div className="projects-eyebrow">
            <span className="projects-eyebrow-line" aria-hidden="true" />
            <span>02 / FEATURED BUILDS</span>
          </div>
          <h2 className="projects-section-heading">
            Selected builds across AI, full-stack web &amp; Python.
          </h2>
        </div>
      </motion.div>

      {/* Interactive Category & Active Skill Filter Bar */}
      <div className="projects-filter-bar">
        <LayoutGroup id="projects-category-group">
          <div
            className="projects-filter-pills"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {projectCategoryTabs.map((tab) => {
              const isActive = !activeSkill && activeCategory === tab.id;
              const count = getCategoryProjectCount(tab.id);

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-keyshortcuts={tab.shortcut}
                  className={`projects-filter-btn ${isActive ? 'active' : ''}`}
                  onClick={() => onSelectCategory(tab.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectCategoryTab"
                      className="projects-filter-active-bg"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="projects-filter-label">
                    {tab.label}{' '}
                    <span className="projects-filter-count">({count})</span>
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>

        {activeSkill && (
          <div className="projects-skill-filter-status">
            <span className="projects-active-skill-pill">
              <StarIcon size={10} color="#374431" />
              <span>Skill: {activeSkill}</span>
              <button
                type="button"
                className="projects-skill-clear-btn"
                onClick={onClearAllFilters}
                aria-label={`Clear ${activeSkill} skill filter`}
              >
                Clear ×
              </button>
            </span>
          </div>
        )}
      </div>

      {/* Featured 2-Column Editorial Grid with Animated Layout Reordering */}
      {projects.length > 0 ? (
        <motion.div layout className="projects-featured-grid">
          <AnimatePresence mode="popLayout">
            {projects.map((project, index) => (
              <TiltSpotlightCard
                key={project.id}
                as="article"
                layout="position"
                tabIndex={0}
                className="project-featured-card"
                maxTilt={3.5}
                spotlightRadius={440}
                hoverY={-4}
                aria-label={`${project.title} — click to open case study`}
                onClick={() => onOpenCaseStudy?.(project.id)}
                onKeyDown={(e) => handleCardKeyDown(e, project.id)}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
                transition={{
                  layout: { duration: 0.34, ease: EDITORIAL_EASE },
                  duration: 0.36,
                  delay: prefersReduced ? 0 : Math.min(index * 0.04, 0.2),
                  ease: EDITORIAL_EASE,
                }}
              >
                {/* 1. TAILORED 16:10 VISUAL UI MOCKUP / SCREENSHOT */}
                <ProjectVisualPreview
                  project={project}
                  variant="featured"
                  interactiveCursor={true}
                />

                {/* 2. PROJECT CONTENT BODY BELOW */}
                <div className="project-card-body">
                  <div>
                    <div className="project-card-header">
                      <div className="project-header-badges">
                        <span className="project-kicker-pill">{project.kicker}</span>
                        {project.contextBadge && (
                          <span className="project-proof-badge">{project.contextBadge}</span>
                        )}
                      </div>
                      <span className="project-sparkle-icon" aria-hidden="true">
                        <StarIcon size={14} />
                      </span>
                    </div>

                    <h3 className="project-card-title">{project.title}</h3>
                    <p className="project-card-desc">{project.description}</p>
                  </div>

                  <div className="project-card-footer">
                    <div
                      className="project-tech-pills"
                      aria-label={`${project.title} technologies`}
                    >
                      {project.tech.map((tech) => {
                        const isMatched =
                          activeSkill && activeSkill.toLowerCase() === tech.toLowerCase();
                        return (
                          <button
                            key={tech}
                            type="button"
                            className={`project-tech-pill ${isMatched ? 'is-matched' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectSkill(isMatched ? null : tech);
                            }}
                          >
                            {tech}
                          </button>
                        );
                      })}
                    </div>

                    <div className="project-links-row">
                      <div className="project-links-external">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link-btn"
                          aria-label={`${project.title} GitHub repository`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <GithubIcon size={14} />
                          <span>GitHub</span>
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link-btn is-primary"
                            aria-label={`${project.title} Live Demo`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        className="project-case-study-btn"
                        aria-label={`View Case Study for ${project.title}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenCaseStudy?.(project.id);
                        }}
                      >
                        <span>View Case Study</span>
                        <ArrowRight size={13} className="project-case-study-arrow" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </TiltSpotlightCard>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div
          key="empty-featured"
          className="projects-empty-state"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
        >
          <span className="projects-empty-kicker">FILTER MATCH SUMMARY</span>
          <h3 className="projects-empty-title">
            No featured build uses &ldquo;{activeSkill}&rdquo; yet — check More Experiments below or reset the filter.
          </h3>
          <button
            type="button"
            className="skills-cta-btn-primary"
            onClick={onClearAllFilters}
          >
            <span>Show All Featured Builds</span>
          </button>
        </motion.div>
      )}
    </section>
  );
}
