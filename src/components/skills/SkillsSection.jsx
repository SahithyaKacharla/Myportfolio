import React, { useCallback } from 'react';
import SkillsHero from './SkillsHero';
import TechnicalArsenal from './TechnicalArsenal';
import ActiveExploration from './ActiveExploration';
import BeyondCode from './BeyondCode';
import '../../styles/skills.css';

/**
 * SkillsSection.jsx
 * Main wrapper orchestrating all 4 sections of 03. Skills:
 * - Routes interactive skill pill clicks -> 04. Projects with active skill filter
 */
export default function SkillsSection({
  revealKey = 0,
  onNavigate,
  isTransitioning = false,
}) {
  const handleSelectSkillPill = useCallback(
    (skill, event) => {
      if (isTransitioning || !onNavigate) return;
      const rect = event?.currentTarget?.getBoundingClientRect();
      const originPoint = rect
        ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
        : undefined;

      onNavigate('projects', originPoint, { skill });
    },
    [isTransitioning, onNavigate]
  );

  return (
    <section id="skills" className="skills-section-root" aria-label="Skills Section">
      <div className="skills-container">
        <SkillsHero revealKey={revealKey} />
        <TechnicalArsenal onSelectSkill={handleSelectSkillPill} />
        <ActiveExploration />
        <BeyondCode onNavigate={onNavigate} isTransitioning={isTransitioning} />
      </div>
    </section>
  );
}
