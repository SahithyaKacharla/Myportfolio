import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Copy, Check } from 'lucide-react';
import { contactHeroData, contactConfig } from '../../data/contactData';
import MagneticWrap from '../common/MagneticWrap';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/**
 * Section 01 — Editorial Centered Hero (ContactHero.jsx)
 * Focused typographic centerpiece ("GET IN TOUCH" / "Have something in mind? Let's make it happen.")
 * with quick scroll and direct copy-email actions.
 */
export default function ContactHero({ revealKey = 0, onScrollToForm }) {
  const prefersReduced = useReducedMotion();
  const [copiedHeroEmail, setCopiedHeroEmail] = React.useState(false);

  const fadeUpItem = (delay = 0) => ({
    hidden: prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.62,
        delay,
        ease: EDITORIAL_EASE,
      },
    },
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactConfig.recipientEmail);
      setCopiedHeroEmail(true);
      setTimeout(() => setCopiedHeroEmail(false), 2200);
    } catch {
      // clipboard unsupported
    }
  };

  return (
    <header className="contact-hero-centered" aria-label="Contact Hero">
      <motion.div
        key={revealKey}
        className="contact-hero-content"
        initial="hidden"
        animate="visible"
      >
        <motion.div className="contact-eyebrow" variants={fadeUpItem(0)}>
          <span className="contact-eyebrow-line" aria-hidden="true" />
          <span>{contactHeroData.sectionLabel}</span>
          <span className="contact-eyebrow-line" aria-hidden="true" />
        </motion.div>

        <motion.h1 className="contact-hero-heading" variants={fadeUpItem(0.08)}>
          {contactHeroData.headingLines.map((line, index) => (
            <span key={index} className="contact-hero-heading-line">
              {line}
            </span>
          ))}
        </motion.h1>

        <motion.p className="contact-hero-subtitle" variants={fadeUpItem(0.16)}>
          {contactHeroData.description}
        </motion.p>

        <motion.div className="contact-hero-actions" variants={fadeUpItem(0.24)}>
          <MagneticWrap>
            <button
              type="button"
              className="contact-hero-btn-primary"
              onClick={onScrollToForm}
            >
              <span>Drop me a message</span>
              <ArrowDown size={15} aria-hidden="true" />
            </button>
          </MagneticWrap>

          <MagneticWrap>
            <button
              type="button"
              className="contact-hero-btn-secondary"
              onClick={handleCopyEmail}
              aria-label={`Copy ${contactConfig.recipientEmail}`}
            >
              {copiedHeroEmail ? (
                <Check size={14} aria-hidden="true" />
              ) : (
                <Copy size={14} aria-hidden="true" />
              )}
              <span>{copiedHeroEmail ? 'Email Copied' : contactConfig.recipientEmail}</span>
            </button>
          </MagneticWrap>
        </motion.div>
      </motion.div>
    </header>
  );
}
