import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react';
import { StarIcon, GithubIcon } from '../common/Icons';
import ProjectVisualPreview from './ProjectVisualPreview';
import ProjectArchitectureStrip from './ProjectArchitectureStrip';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/**
 * Keyed showcase block so switching between Case Studies cleanly defaults to
 * the project screenshot / UI preview while offering access to the editorial visual.
 */
function CaseStudyVisualSection({ project }) {
  const [previewMode, setPreviewMode] = useState('interface');
  const interfaceLabel = project.screenshotUrl ? 'App Screenshot' : 'Interface Preview';

  return (
    <section className="case-study-section" aria-label="Visual Preview">
      <div className="case-study-section-header">
        <div className="case-study-section-label">
          <span className="projects-eyebrow-line" aria-hidden="true" />
          <span>01 / VISUAL PREVIEW</span>
        </div>

        <div
          className="case-study-preview-tabs"
          role="tablist"
          aria-label="Visual preview mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={previewMode === 'interface'}
            className={`case-study-preview-tab ${previewMode === 'interface' ? 'is-active' : ''}`}
            onClick={() => setPreviewMode('interface')}
          >
            {interfaceLabel}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={previewMode === 'thumbnail'}
            className={`case-study-preview-tab ${previewMode === 'thumbnail' ? 'is-active' : ''}`}
            onClick={() => setPreviewMode('thumbnail')}
          >
            Editorial Visual
          </button>
        </div>
      </div>

      <ProjectVisualPreview
        project={project}
        variant="expanded"
        mode={previewMode}
      />
    </section>
  );
}

/**
 * Interactive Slide-Over Case Study Drawer (CaseStudyDrawer.jsx)
 * Presents visual preview, system architecture flow, engineering challenges solved,
 * verified external links, smooth backdrop blur, body scroll lock, and custom cursor compatibility.
 */
export default function CaseStudyDrawer({
  project = null,
  allFeatured = [],
  onClose,
  onSelectProject,
  onSelectSkill,
}) {
  const prefersReduced = useReducedMotion();
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);
  const bodyScrollRef = useRef(null);

  // Body scroll lock & accessible focus restoration while drawer is open
  useEffect(() => {
    if (!project) return undefined;

    previousFocusRef.current = document.activeElement;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 60);

    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [project]);

  // Reset scroll to top when switching between featured projects inside the drawer
  useEffect(() => {
    if (project && bodyScrollRef.current) {
      bodyScrollRef.current.scrollTop = 0;
    }
  }, [project]);

  if (typeof document === 'undefined') return null;

  const currentIdx = project ? allFeatured.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0 && allFeatured.length > 1
      ? allFeatured[(currentIdx - 1 + allFeatured.length) % allFeatured.length]
      : null;
  const nextProject =
    currentIdx >= 0 && allFeatured.length > 1
      ? allFeatured[(currentIdx + 1) % allFeatured.length]
      : null;

  const caseStudy = project?.caseStudy;

  const drawerNode = (
    <AnimatePresence>
      {project && (
        <div
          className="case-study-portal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-drawer-title"
        >
          {/* Blurred Editorial Backdrop */}
          <motion.div
            key="case-study-backdrop"
            className="case-study-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.12 : 0.28, ease: EDITORIAL_EASE }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Slide-Over Sheet */}
          <motion.aside
            key="case-study-panel"
            className="case-study-drawer"
            initial={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            animate={prefersReduced ? { opacity: 1 } : { x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: prefersReduced ? 0.15 : 0.38, ease: EDITORIAL_EASE }}
          >
            {/* Sticky Drawer Chrome */}
            <div className="case-study-topbar">
              <div className="case-study-topbar-badges">
                <span className="project-kicker-pill">{project.kicker}</span>
                {project.contextBadge && (
                  <span className="project-proof-badge">{project.contextBadge}</span>
                )}
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                className="case-study-close-btn"
                onClick={onClose}
                aria-label="Close case study drawer"
              >
                <span className="case-study-close-key">ESC</span>
                <X size={15} aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div ref={bodyScrollRef} className="case-study-scroll-body">
              {/* Header Overview */}
              <header className="case-study-header">
                <h2 id="case-study-drawer-title" className="case-study-title">
                  {project.title}
                </h2>

                {caseStudy && (
                  <div className="case-study-meta-strip">
                    <span className="case-study-meta-item">
                      <StarIcon size={10} color="#374431" />
                      <strong>Role:</strong> {caseStudy.role}
                    </span>
                    <span className="case-study-meta-sep" aria-hidden="true">·</span>
                    <span className="case-study-meta-item">{caseStudy.scope}</span>
                  </div>
                )}

                <p className="case-study-summary">{project.description}</p>

                <div className="case-study-links-row">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="case-study-link-btn"
                    aria-label={`${project.title} GitHub repository`}
                  >
                    <GithubIcon size={15} />
                    <span>GitHub Repository</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="case-study-link-btn is-primary"
                      aria-label={`${project.title} Live Demo`}
                    >
                      <span>Open Live Demo</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </header>

              {/* 01. Visual Preview Showcase (Screenshot / Interface & Editorial Cover) */}
              <CaseStudyVisualSection key={project.id} project={project} />

              {/* 02. System Architecture Flow */}
              {caseStudy && (
                <section className="case-study-section" aria-label="System Architecture">
                  <div className="case-study-section-label">
                    <span className="projects-eyebrow-line" aria-hidden="true" />
                    <span>02 / SYSTEM ARCHITECTURE FLOW</span>
                  </div>

                  <p className="case-study-arch-summary">{caseStudy.architectureSummary}</p>

                  <div className="case-study-arch-flow-wrap">
                    <ProjectArchitectureStrip
                      monogram={project.previewConfig.monogram}
                      nodes={project.previewConfig.nodes}
                      alwaysLit={true}
                    />
                  </div>

                  <div className="case-study-layers-list">
                    {caseStudy.architectureLayers.map((item, idx) => (
                      <div key={item.layer} className="case-study-layer-row">
                        <div className="case-study-layer-header">
                          <span className="case-study-layer-num">0{idx + 1}</span>
                          <span className="case-study-layer-name">{item.layer}</span>
                          <span className="case-study-layer-stack">{item.stack}</span>
                        </div>
                        <p className="case-study-layer-detail">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* 03. Engineering Highlights & Challenges */}
              {caseStudy?.highlights && (
                <section
                  className="case-study-section"
                  aria-label="Engineering Highlights and Challenges"
                >
                  <div className="case-study-section-label">
                    <span className="projects-eyebrow-line" aria-hidden="true" />
                    <span>03 / ENGINEERING HIGHLIGHTS &amp; CHALLENGES</span>
                  </div>

                  <ul className="case-study-highlights-list">
                    {caseStudy.highlights.map((bullet) => (
                      <li key={bullet.title} className="case-study-highlight-item">
                        <span className="case-study-highlight-star" aria-hidden="true">
                          <StarIcon size={12} color="#374431" />
                        </span>
                        <div>
                          <h3 className="case-study-highlight-title">{bullet.title}</h3>
                          <p className="case-study-highlight-desc">{bullet.detail}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Tech Stack Filter Pills */}
              <section className="case-study-section" aria-label="Technologies Used">
                <div className="case-study-section-label">
                  <span className="projects-eyebrow-line" aria-hidden="true" />
                  <span>04 / STACK &amp; TAGS (CLICK TO FILTER)</span>
                </div>
                <div className="project-tech-pills">
                  {project.tech.map((tech) => (
                    <button
                      key={tech}
                      type="button"
                      className="project-tech-pill case-study-tech-pill"
                      onClick={() => onSelectSkill?.(tech)}
                    >
                      {tech}
                    </button>
                  ))}
                </div>
              </section>
            </div>

            {/* Footer Prev/Next Switcher */}
            {(prevProject || nextProject) && (
              <div className="case-study-footer-nav">
                {prevProject && (
                  <button
                    type="button"
                    className="case-study-nav-btn"
                    onClick={() => onSelectProject?.(prevProject.id)}
                  >
                    <ArrowLeft size={14} aria-hidden="true" />
                    <span>
                      <small>Previous</small>
                      <strong>{prevProject.title}</strong>
                    </span>
                  </button>
                )}

                {nextProject && (
                  <button
                    type="button"
                    className="case-study-nav-btn is-next"
                    onClick={() => onSelectProject?.(nextProject.id)}
                  >
                    <span>
                      <small>Next Case Study</small>
                      <strong>{nextProject.title}</strong>
                    </span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );

  return createPortal(drawerNode, document.body);
}
