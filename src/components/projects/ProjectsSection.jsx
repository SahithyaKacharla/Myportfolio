import React, { useState, useEffect, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import {
  projectCategoryTabs,
  featuredProjectsData,
  moreExperimentsData,
} from '../../data/projectsData';
import { StarIcon } from '../common/Icons';
import MagneticWrap from '../common/MagneticWrap';
import ProjectsHero from './ProjectsHero';
import FeaturedProjectsGrid from './FeaturedProjectsGrid';
import MoreExperiments from './MoreExperiments';
import CaseStudyDrawer from './CaseStudyDrawer';
import '../../styles/projects.css';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

function projectMatchesFilters(project, categoryTabId, activeSkill) {
  if (activeSkill) {
    const normalized = activeSkill.toLowerCase();
    const inTech = project.tech?.some((t) => t.toLowerCase() === normalized);
    const inSkills = project.matchSkills?.some((s) => s.toLowerCase() === normalized);
    return Boolean(inTech || inSkills);
  }

  if (!categoryTabId || categoryTabId === 'all') return true;
  const tab = projectCategoryTabs.find((t) => t.id === categoryTabId);
  if (!tab) return true;
  return project.categories?.includes(tab.label);
}

/**
 * ProjectsSection.jsx — 04. Projects
 * Orchestrates Split Hero + Architecture Spotlight (01), Featured Builds w/ interactive filter bar (02),
 * More Experiments 3-column grid (03), Case Study Slide-Over Drawer, and Keyboard Shortcuts (1–5, Esc).
 */
export default function ProjectsSection({
  revealKey = 0,
  activeCategoryFilter = 'all',
  activeSkillFilter = null,
  onSelectCategoryFilter,
  onSelectSkillFilter,
  onClearFilters,
  onNavigate,
  isTransitioning = false,
}) {
  const prefersReduced = useReducedMotion();
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const selectedProject =
    selectedProjectId
      ? featuredProjectsData.find((p) => p.id === selectedProjectId) || null
      : null;

  const filteredFeatured = featuredProjectsData.filter((project) =>
    projectMatchesFilters(project, activeCategoryFilter, activeSkillFilter)
  );

  const filteredExperiments = moreExperimentsData.filter((experiment) =>
    projectMatchesFilters(experiment, activeCategoryFilter, activeSkillFilter)
  );

  const handleCloseDrawer = useCallback(() => {
    setSelectedProjectId(null);
  }, []);

  const handleDrawerSelectSkill = useCallback(
    (skill) => {
      setSelectedProjectId(null);
      onSelectSkillFilter?.(skill);
    },
    [onSelectSkillFilter]
  );

  // Global Keyboard Shortcuts: 1–5 switches categories, Esc closes open drawer
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const target = e.target;
      const isEditable =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (e.key === 'Escape' && selectedProjectId) {
        e.preventDefault();
        setSelectedProjectId(null);
        return;
      }

      if (isEditable || selectedProjectId) return;

      const matchedTab = projectCategoryTabs.find((tab) => tab.shortcut === e.key);
      if (matchedTab) {
        e.preventDefault();
        onSelectCategoryFilter?.(matchedTab.id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProjectId, onSelectCategoryFilter]);

  const handleNav = (e, destination) => {
    e.preventDefault();
    if (isTransitioning || !onNavigate) return;
    const rect = e.currentTarget.getBoundingClientRect();
    onNavigate(destination, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <section id="projects" className="projects-section-root" aria-label="Projects Section">
      <div className="projects-container">
        {/* 01 / SELECTED WORKS */}
        <ProjectsHero revealKey={revealKey} />

        {/* 02 / FEATURED BUILDS */}
        <FeaturedProjectsGrid
          projects={filteredFeatured}
          activeCategory={activeCategoryFilter}
          activeSkill={activeSkillFilter}
          onSelectCategory={onSelectCategoryFilter}
          onSelectSkill={onSelectSkillFilter}
          onClearAllFilters={onClearFilters}
          onOpenCaseStudy={setSelectedProjectId}
        />

        {/* 03 / MORE EXPERIMENTS */}
        <MoreExperiments
          experiments={filteredExperiments}
          activeSkill={activeSkillFilter}
          onSelectSkill={onSelectSkillFilter}
          onClearAllFilters={onClearFilters}
        />

        {/* NEXT CHAPTER Footer Transition Row */}
        <motion.div
          className="projects-closing-cta-row"
          initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
        >
          <div className="projects-closing-note">
            <StarIcon size={12} color="#374431" />
            <span>NEXT CHAPTER</span>
          </div>

          <div className="projects-closing-actions">
            <MagneticWrap>
              <a
                href="#experience"
                onClick={(e) => handleNav(e, 'experience')}
                className="projects-cta-btn-primary"
                aria-label="Explore Experience"
              >
                <span>View Experience</span>
                <ArrowUpRight size={16} className="projects-cta-arrow" aria-hidden="true" />
              </a>
            </MagneticWrap>

            <MagneticWrap>
              <a
                href="#skills"
                onClick={(e) => handleNav(e, 'skills')}
                className="projects-cta-btn-secondary"
                aria-label="Back to Skills"
              >
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Back to Skills</span>
              </a>
            </MagneticWrap>
          </div>
        </motion.div>
      </div>

      {/* Interactive Case Study Slide-Over Drawer */}
      <CaseStudyDrawer
        project={selectedProject}
        allFeatured={featuredProjectsData}
        onClose={handleCloseDrawer}
        onSelectProject={setSelectedProjectId}
        onSelectSkill={handleDrawerSelectSkill}
      />
    </section>
  );
}
