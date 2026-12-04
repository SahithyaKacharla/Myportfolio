import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, Briefcase, Terminal, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/Icons';
import MagneticWrap from '../common/MagneticWrap';
import { personalInfo } from '../../data/resumeData';
import AboutCTA from './AboutCTA';
import './HomePlaceholder.css';

const HERO_HEADLINE_LINES = [
  'Architecting',
  'Intelligent Systems',
  '& Modern Web',
  'Products.',
];

const HERO_MASKED_LINES = (() => {
  let charCursor = 0;
  return HERO_HEADLINE_LINES.map((line) =>
    line.split(' ').map((word) =>
      Array.from(word).map((ch) => ({
        char: ch,
        index: charCursor++,
      }))
    )
  );
})();

/**
 * Editorial Asymmetric Two-Column Hero / Home Section (55% Left / 45% Right)
 * Footer is now rendered at the App layout level (App.jsx) — not here.
 */
export default function HomePlaceholder({
  onReplayIntro,
  revealKey = 0,
  onNavigate,
  isTransitioning = false,
}) {
  const prefersReduced = useReducedMotion();

  const handleInitiateConversation = (e) => {
    e.preventDefault();
    if (isTransitioning) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const originPoint = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };

    onNavigate?.('contact', originPoint);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.11,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.main
      key={revealKey}
      id="home"
      className="sage-home-root"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      aria-label="Portfolio Home"
    >
      <div className="sage-home-container">
        {/* Asymmetric Two-Column Hero Section */}
        <section className="editorial-hero-grid" aria-label="Hero Introduction">
          {/* Left Column (55%): Minimal Intro Copy */}
          <div className="hero-left-column">
            {/* 1. Eyebrow */}
            <motion.div variants={itemVariants} className="hero-eyebrow-wrap">
              <span className="hero-eyebrow-dash">—</span>
              <span className="hero-eyebrow-text">
                SAHITHYA KACHARLA • COMPUTER SCIENCE ENGINEERING STUDENT (AI &amp; ML)
              </span>
            </motion.div>

            {/* 2. Main Headline — Masked Word/Character Spring Wave */}
            <motion.h1
              variants={{ hidden: { opacity: 1 }, visible: { opacity: 1 } }}
              className="hero-headline"
              aria-label="Architecting Intelligent Systems & Modern Web Products."
            >
              {HERO_MASKED_LINES.map((words, lineIdx) => (
                <span key={lineIdx} className="hero-line-mask" aria-hidden="true">
                  {words.map((chars, wordIdx) => (
                    <React.Fragment key={wordIdx}>
                      <span className="hero-word-chunk">
                        {chars.map(({ char, index }) => (
                          <motion.span
                            key={index}
                            className="hero-char-wave"
                            initial={
                              prefersReduced
                                ? { opacity: 1, y: 0, rotate: 0 }
                                : { opacity: 0, y: '112%', rotate: 2.5 }
                            }
                            animate={{ opacity: 1, y: '0%', rotate: 0 }}
                            transition={
                              prefersReduced
                                ? { duration: 0 }
                                : {
                                    type: 'spring',
                                    stiffness: 280,
                                    damping: 22,
                                    mass: 0.7,
                                    delay: 0.04 + index * 0.015,
                                  }
                            }
                          >
                            {char}
                          </motion.span>
                        ))}
                      </span>
                      {wordIdx < words.length - 1 ? ' ' : null}
                    </React.Fragment>
                  ))}
                </span>
              ))}
            </motion.h1>

            {/* 3. Short Bio */}
            <motion.p variants={itemVariants} className="hero-bio-text">
              Second-year Computer Science (AI &amp; ML) undergraduate building scalable web architectures
              and intelligent software systems. Former Full Stack AI Native Intern at Fusion Services,
              currently preparing for the Linux Foundation LFX Mentorship.
            </motion.p>

            {/* 4. Action Row (16px gap, 44px uniform height along baseline) */}
            <motion.div variants={itemVariants} className="hero-action-row">
              <MagneticWrap strength={0.26} maxOffset={7} className="magnetic-inline-wrap">
                <a
                  href="#contact"
                  onClick={handleInitiateConversation}
                  className="btn-initiate-conversation"
                  aria-label="Initiate Conversation — Go to Contact page"
                  data-magnetic
                >
                  <span>Initiate Conversation</span>
                  <ArrowUpRight size={17} className="btn-arrow-icon" />
                </a>
              </MagneticWrap>

              <MagneticWrap strength={0.2} maxOffset={5} className="magnetic-inline-wrap">
                <button
                  type="button"
                  className="btn-replay-outline"
                  onClick={onReplayIntro}
                  aria-label="Replay Intro"
                  data-magnetic
                >
                  Replay Intro
                </button>
              </MagneticWrap>

              <div className="hero-social-icons">
                <MagneticWrap strength={0.34} maxOffset={6} className="magnetic-inline-wrap">
                  <a
                    href={personalInfo.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-circle-btn"
                    aria-label="Sahithya's GitHub Profile"
                    title="GitHub"
                  >
                    <GithubIcon size={18} />
                  </a>
                </MagneticWrap>
                <MagneticWrap strength={0.34} maxOffset={6} className="magnetic-inline-wrap">
                  <a
                    href={personalInfo.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-circle-btn"
                    aria-label="Sahithya's LinkedIn Profile"
                    title="LinkedIn"
                  >
                    <LinkedinIcon size={18} />
                  </a>
                </MagneticWrap>
              </div>
            </motion.div>
          </div>

          {/* Right Column (45%): Illustrated Avatar in Rounded Arch */}
          <motion.div variants={itemVariants} className="hero-right-column">
            <div className="hero-portrait-frame">
              {/* Soft Muted Sage (#9AA590) Organic Oval in background */}
              <div className="hero-sage-oval" aria-hidden="true" />

              {/* Deep Forest Moss (#3E5636) Rounded Arch — bg matches avatar's solid green */}
              <div className="hero-arch-container">
                {/* Avatar fills the arch with cover; green bg blends seamlessly */}
                <img
                  src="/sahithya-avatar.jpg"
                  alt="Sahithya Kacharla illustrated avatar"
                  className="hero-portrait-image"
                  loading="eager"
                />
              </div>
            </div>
          </motion.div>
        </section>

        {/* Feature Cards Grid (Key Pillars) below the fold */}
        <section className="editorial-cards-grid" aria-label="Key Pillars">
          <article className="pillar-card" data-cursor="project">
            <div className="pillar-icon-box">
              <GraduationCap size={22} />
            </div>
            <div className="pillar-body">
              <span className="pillar-kicker">ACADEMIC FOUNDATION</span>
              <h3 className="pillar-title">Dual Degree Program</h3>
              <p className="pillar-text">
                B.Tech in CSE (AI &amp; ML) at Aurora × NIAT and BS in Data Science &amp; Applications at IIT Madras.
              </p>
            </div>
          </article>

          <article className="pillar-card" data-cursor="project">
            <div className="pillar-icon-box">
              <Briefcase size={22} />
            </div>
            <div className="pillar-body">
              <span className="pillar-kicker">PRODUCTION WORK</span>
              <h3 className="pillar-title">Fusion Services Internship</h3>
              <p className="pillar-text">
                Full Stack AI Native Intern developing production-grade B2B web applications with modern layouts and animations.
              </p>
            </div>
          </article>

          <article className="pillar-card" data-cursor="project">
            <div className="pillar-icon-box">
              <Terminal size={22} />
            </div>
            <div className="pillar-body">
              <span className="pillar-kicker">OPEN SOURCE READINESS</span>
              <h3 className="pillar-title">Linux &amp; Collaborative Dev</h3>
              <p className="pillar-text">
                Preparing for Linux Foundation LFX Mentorship with active open source contributions and Git workflows.
              </p>
            </div>
          </article>
        </section>

        {/* Homepage Ending: About Call-To-Action */}
        <AboutCTA onNavigate={onNavigate} isTransitioning={isTransitioning} />
      </div>
    </motion.main>
  );
}
