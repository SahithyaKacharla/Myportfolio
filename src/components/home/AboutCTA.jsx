import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import MagneticWrap from '../common/MagneticWrap';
import './AboutCTA.css';

/**
 * AboutCTA.jsx — Homepage Closing Call-To-Action
 * Sits gracefully between Key Pillars and Footer on the homepage.
 * - Line-by-line masked heading reveal on scroll
 * - Muted description fading & moving upward
 * - Sage-green button (#899582) with moss-green (#768F68) hover detail
 * - Seamless integration with Organic Liquid Page Transition to About
 */
export default function AboutCTA({ onNavigate, isTransitioning = false }) {
  const headingLines = [
    'Curious about the',
    'person behind the code?',
  ];

  const handleCtaClick = (e) => {
    e.preventDefault();
    if (isTransitioning) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const originPoint = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };

    if (onNavigate) {
      onNavigate('about', originPoint);
    }
  };

  const lineVariants = {
    hidden: { y: '100%', opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.75,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className="about-cta-section" aria-label="About Invitation">
      <motion.div
        className="about-cta-inner"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        transition={{ staggerChildren: 0.12 }}
      >
        {/* Small Eyebrow Label */}
        <motion.div
          className="about-cta-label-wrap"
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
            },
          }}
        >
          <span className="about-cta-dash" aria-hidden="true" />
          <span className="about-cta-label">THERE'S MORE TO THE STORY</span>
        </motion.div>

        {/* Main Heading — Masked Line-by-Line Reveal */}
        <h2 className="about-cta-heading" aria-label="Curious about the person behind the code?">
          {headingLines.map((line, idx) => (
            <div key={idx} className="about-cta-line-mask">
              <motion.span variants={lineVariants} className="about-cta-line">
                {line}
              </motion.span>
            </div>
          ))}
        </h2>

        {/* Description */}
        <motion.p
          className="about-cta-description"
          variants={{
            hidden: { opacity: 0, y: 18 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.7,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              },
            },
          }}
        >
          A little about my journey, the things that inspire me, and what I'm currently exploring.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          className="about-cta-button-wrap"
          variants={{
            hidden: { opacity: 0, scale: 0.94, y: 14 },
            visible: {
              opacity: 1,
              scale: 1,
              y: 0,
              transition: {
                duration: 0.65,
                delay: 0.35,
                ease: [0.22, 1, 0.36, 1],
              },
            },
          }}
        >
          <MagneticWrap strength={0.24} maxOffset={6} className="magnetic-inline-wrap">
            <a
              href="#about"
              onClick={handleCtaClick}
              className="about-cta-btn"
              aria-label="Navigate to About section: Get to know me"
              data-magnetic
            >
              <span className="about-cta-btn-text">GET TO KNOW ME</span>
              <span className="about-cta-arrow-box" aria-hidden="true">
                <ArrowUpRight size={17} className="about-cta-arrow-icon" />
              </span>
            </a>
          </MagneticWrap>
        </motion.div>
      </motion.div>
    </section>
  );
}
