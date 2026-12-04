import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, LayoutGroup, useReducedMotion } from 'framer-motion';
import { activeExplorationData } from '../../data/skillsData';
import { StarIcon } from '../common/Icons';
import { SkillPillIcon } from './skillIcons';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];
const AUTO_CYCLE_MS = 3800;

/**
 * Progressive character reveal paired with subtle upward slide and blinking terminal cursor.
 */
function TypedDetailText({ text, prefersReduced }) {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;

    const total = text.length;
    const stepSize = Math.max(1, Math.ceil(total / 28));
    const timer = setInterval(() => {
      setVisibleCount((prev) => {
        const next = prev + stepSize;
        if (next >= total) {
          clearInterval(timer);
          return total;
        }
        return next;
      });
    }, 14);

    return () => clearInterval(timer);
  }, [text, prefersReduced]);

  const renderedText = prefersReduced ? text : text.slice(0, visibleCount);

  return (
    <p className="skills-inspector-detail">
      <span>{renderedText}</span>
      <span className="skills-terminal-cursor" aria-hidden="true">_</span>
    </p>
  );
}

/**
 * Section 03 — Active Exploration (ActiveExploration.jsx)
 * Sage-tinted inspector container (#ECEAE2):
 * - Shared-layout spring pill slider (`layoutId="activeExploreTab"`)
 * - Auto-Cycle pauses on container hover OR manual topic pill click, and resumes on mouse leave
 * - Pulsing status dot + animated linear progress bar inside AUTO-CYCLE badge
 */
export default function ActiveExploration() {
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState(activeExplorationData.topics[0].id);
  const [autoCycleEnabled, setAutoCycleEnabled] = useState(!prefersReduced);
  const [isHoveringBoard, setIsHoveringBoard] = useState(false);
  const [isManualClickPaused, setIsManualClickPaused] = useState(false);

  const topics = activeExplorationData.topics;
  const selectedTopic = topics.find((topic) => topic.id === selectedId) || topics[0];

  const isActivelyCycling =
    autoCycleEnabled && !isHoveringBoard && !isManualClickPaused && !prefersReduced;

  useEffect(() => {
    if (!isActivelyCycling) return;

    const timer = setInterval(() => {
      setSelectedId((prevId) => {
        const currentIndex = topics.findIndex((t) => t.id === prevId);
        const nextIndex = (currentIndex + 1) % topics.length;
        return topics[nextIndex].id;
      });
    }, AUTO_CYCLE_MS);

    return () => clearInterval(timer);
  }, [isActivelyCycling, topics, selectedId]);

  const handleSelectTopic = (id) => {
    setSelectedId(id);
    setIsManualClickPaused(true);
  };

  const handleBoardMouseLeave = () => {
    setIsHoveringBoard(false);
    setIsManualClickPaused(false);
  };

  const handleToggleAutoCycle = () => {
    setAutoCycleEnabled((prev) => !prev);
    setIsManualClickPaused(false);
  };

  const autoCycleText = !autoCycleEnabled
    ? 'AUTO-CYCLE · OFF'
    : isActivelyCycling
    ? 'AUTO-CYCLE'
    : 'AUTO-CYCLE · PAUSED';

  return (
    <section
      id="skills-exploring"
      className="skills-exploration-wrapper skills-section-block"
      aria-label="Currently Exploring"
    >
      {/* Header */}
      <motion.div
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
      >
        <div className="skills-block-eyebrow">
          <span className="skills-eyebrow-line" aria-hidden="true" />
          <span>{activeExplorationData.sectionLabel}</span>
        </div>
        <h2 className="skills-block-heading">{activeExplorationData.heading}</h2>
      </motion.div>

      {/* Sage-Tinted Topic Inspector Container */}
      <motion.div
        className="skills-exploration-board"
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
        onMouseEnter={() => setIsHoveringBoard(true)}
        onMouseLeave={handleBoardMouseLeave}
      >
        {/* Top Row: Live Practice Status + Blinking Cursor + Auto-Cycle Badge w/ Progress */}
        <div className="skills-exploration-header">
          <div className="skills-live-status-badge">
            <span className="skills-live-pulse-dot" aria-hidden="true" />
            <span>{activeExplorationData.statusLabel}</span>
            <span className="skills-terminal-cursor skills-status-cursor" aria-hidden="true">_</span>
          </div>

          <div className="skills-exploration-controls">
            <span className="skills-exploration-hint">Select a focus area to inspect</span>
            <button
              type="button"
              className={`skills-autocycle-btn ${autoCycleEnabled ? 'is-on' : ''} ${
                isActivelyCycling ? 'is-running' : ''
              }`}
              onClick={handleToggleAutoCycle}
              aria-pressed={autoCycleEnabled}
              title={
                autoCycleEnabled
                  ? 'Pause automatic topic cycling (auto-pauses on hover)'
                  : 'Enable automatic topic cycling'
              }
            >
              <span className="skills-autocycle-dot" aria-hidden="true" />
              <span className="skills-autocycle-text">{autoCycleText}</span>
              {isActivelyCycling && (
                <motion.span
                  key={`${selectedTopic.id}-${autoCycleEnabled}`}
                  className="skills-autocycle-progress"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: AUTO_CYCLE_MS / 1000, ease: 'linear' }}
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        </div>

        {/* Interactive Selectable Topic Pills with Shared Spring Glide */}
        <LayoutGroup id="skills-explore-group">
          <div className="skills-topics-row" role="tablist" aria-label="Active exploration topics">
            {topics.map((topic) => {
              const isActive = topic.id === selectedTopic.id;

              return (
                <motion.button
                  key={topic.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`skills-topic-btn ${isActive ? 'active' : ''}`}
                  onClick={() => handleSelectTopic(topic.id)}
                  whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeExploreTab"
                      className="skills-topic-active-bg"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <SkillPillIcon name={topic.name} className="skills-pill-icon skills-topic-pill-icon" />
                  <span className="skills-topic-btn-name">{topic.name}</span>
                </motion.button>
              );
            })}
          </div>
        </LayoutGroup>

        {/* Dynamic Detail Strip with Slide-In & Progressive Typing Reveal */}
        <div className="skills-topic-inspector-strip" role="tabpanel" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedTopic.id}
              className="skills-topic-inspector-inner"
              initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            >
              <div className="skills-inspector-meta">
                <span className="skills-inspector-star" aria-hidden="true">
                  <StarIcon size={12} color="#3B4A35" />
                </span>
                <span className="skills-inspector-kicker">{selectedTopic.domain}</span>
                <span className="skills-inspector-divider" aria-hidden="true">/</span>
                <span className="skills-inspector-title">{selectedTopic.name}</span>
              </div>
              <TypedDetailText
                key={selectedTopic.id}
                text={selectedTopic.detail}
                prefersReduced={prefersReduced}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
