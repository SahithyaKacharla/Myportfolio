import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, ArrowUpRight, Copy, Check } from 'lucide-react';
import { contactDetailsData } from '../../data/contactData';
import MagneticWrap from '../common/MagneticWrap';
import { GithubIcon, LinkedinIcon, StarIcon } from '../common/Icons';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

const CARD_ICONS = {
  'contact-email': Mail,
  'contact-github': GithubIcon,
  'contact-linkedin': LinkedinIcon,
};

/**
 * Section 02 — Contact Details (ContactDetailsGrid.jsx)
 * Balanced 3-column interactive grid strictly sourced from verified profile details:
 * Email (with Copy helper), GitHub, and LinkedIn.
 */
export default function ContactDetailsGrid() {
  const prefersReduced = useReducedMotion();
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = async (e, id, text) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // clipboard unsupported
    }
  };

  return (
    <section
      id="contact-details"
      className="contact-section-block"
      aria-label="Contact Details"
    >
      <motion.div
        className="contact-section-header"
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
      >
        <div className="contact-eyebrow">
          <span className="contact-eyebrow-line" aria-hidden="true" />
          <span>{contactDetailsData.sectionLabel}</span>
          <span className="contact-eyebrow-line" aria-hidden="true" />
        </div>
        <h2 className="contact-section-heading">{contactDetailsData.heading}</h2>
      </motion.div>

      <div className="contact-details-grid">
        {contactDetailsData.cards.map((card, idx) => {
          const IconComponent = CARD_ICONS[card.id] || Mail;
          const isCopied = copiedId === card.id;

          return (
            <motion.article
              key={card.id}
              className="contact-detail-card"
              initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.52, delay: idx * 0.06, ease: EDITORIAL_EASE }}
            >
              <div>
                <div className="contact-card-top">
                  <span className="contact-card-icon-box" aria-hidden="true">
                    <IconComponent size={17} />
                  </span>
                  <span className="contact-card-kicker">{card.kicker}</span>
                  <span className="contact-card-star" aria-hidden="true">
                    <StarIcon size={12} />
                  </span>
                </div>

                <h3 className="contact-card-label">{card.label}</h3>
                <p className="contact-card-value">{card.value}</p>
              </div>

              <div className="contact-card-footer">
                <div className="contact-card-actions">
                  <MagneticWrap strength={0.22} maxOffset={4} className="magnetic-inline-wrap">
                    <a
                      href={card.href}
                      target={card.external ? '_blank' : undefined}
                      rel={card.external ? 'noopener noreferrer' : undefined}
                      className="contact-card-link"
                    >
                      <span>{card.actionText}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </MagneticWrap>

                  {card.copyable && (
                    <button
                      type="button"
                      className={`contact-copy-btn ${isCopied ? 'is-copied' : ''}`}
                      onClick={(e) => handleCopy(e, card.id, card.value)}
                      aria-label={`Copy ${card.label}`}
                    >
                      {isCopied ? (
                        <Check size={12} aria-hidden="true" />
                      ) : (
                        <Copy size={12} aria-hidden="true" />
                      )}
                      <span>{isCopied ? 'Copied' : 'Copy'}</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
