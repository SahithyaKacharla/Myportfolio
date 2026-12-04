import React from 'react';
import AboutHero from './AboutHero';
import MyJourney from './MyJourney';
import WhatDrivesMe from './WhatDrivesMe';
import EducationExperience from './EducationExperience';
import CurrentlyExploring from './CurrentlyExploring';
import '../../styles/about.css';

/**
 * AboutSection.jsx
 * Streamlined editorial flow for 02. About:
 * - 01 / GET TO KNOW ME: Editorial hero intro
 * - 02 / MY JOURNEY: Scroll-linked progression timeline
 * - 03 / WHAT DRIVES ME: 4-card mindset bento grid
 * - 04 / EDUCATION: Side-by-side dual-degree academic cards
 * - Closing CTA: "Learn by building, stay curious, and keep shipping."
 */
export default function AboutSection({
  revealKey = 0,
  onNavigate,
  isTransitioning = false,
}) {
  return (
    <section id="about" className="about-section-root" aria-label="About Section">
      <div className="about-container">
        {/* 01 / GET TO KNOW ME */}
        <AboutHero revealKey={revealKey} />

        {/* 02 / MY JOURNEY */}
        <MyJourney />

        {/* 03 / WHAT DRIVES ME */}
        <WhatDrivesMe />

        {/* 04 / EDUCATION */}
        <EducationExperience />

        {/* Closing Learning Philosophy CTA Card */}
        <CurrentlyExploring
          onNavigate={onNavigate}
          isTransitioning={isTransitioning}
        />
      </div>
    </section>
  );
}
