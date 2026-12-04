import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { aboutSignoffData } from '../../data/aboutData';
import MagneticWrap from '../common/MagneticWrap';

/**
 * Closing Editorial CTA Card (CurrentlyExploring.jsx)
 * Learning philosophy quote card with anchored magnetic CTA pills.
 */
export default function CurrentlyExploring({ onNavigate, isTransitioning = false }) {
  const handleCtaNavigate = (e, destination) => {
    e.preventDefault();
    if (isTransitioning) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const originPoint = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };

    if (onNavigate) {
      onNavigate(destination, originPoint);
    }
  };

  return (
    <section
      id="about-signoff"
      className="about-signoff-wrapper about-section-block"
      aria-label="Closing Invitation"
    >
      <motion.div
        className="personal-signoff-card"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="signoff-badge-row">
          <Sparkles size={18} color="var(--color-accent)" aria-hidden="true" />
          <span className="about-hero-pill signoff-pill-label">LEARNING PHILOSOPHY</span>
        </div>
        <p className="signoff-quote">&ldquo;{aboutSignoffData.quote}&rdquo;</p>
        <p className="signoff-note">{aboutSignoffData.note}</p>

        {/* Anchored Closing Call-to-Action Row with Magnetic Pull */}
        <div className="about-closing-cta">
          <MagneticWrap>
            <a
              href="#projects"
              onClick={(e) => handleCtaNavigate(e, 'projects')}
              className="about-cta-btn-primary"
              aria-label="Explore My Projects"
            >
              <span>Explore My Projects</span>
              <ArrowUpRight size={16} className="about-cta-arrow" aria-hidden="true" />
            </a>
          </MagneticWrap>

          <MagneticWrap>
            <a
              href="#contact"
              onClick={(e) => handleCtaNavigate(e, 'contact')}
              className="about-cta-btn-secondary"
              aria-label="Get in Touch"
            >
              <span>Get in Touch</span>
            </a>
          </MagneticWrap>

          <MagneticWrap>
            <a
              href="/Sahithya_Kacharla_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="about-cta-btn-secondary"
              aria-label="Open Resume PDF"
            >
              <span>Resume</span>
              <ArrowUpRight size={15} className="about-cta-arrow" aria-hidden="true" />
            </a>
          </MagneticWrap>
        </div>
      </motion.div>
    </section>
  );
}
