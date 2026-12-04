import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, ArrowUpRight, Copy, Check } from 'lucide-react';
import { contactClosingData } from '../../data/contactData';
import { StarIcon } from '../common/Icons';
import MagneticWrap from '../common/MagneticWrap';
import ContactHero from './ContactHero';
import ContactDetailsGrid from './ContactDetailsGrid';
import ContactForm from './ContactForm';
import OpportunitiesSection from './OpportunitiesSection';
import '../../styles/contact.css';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

/**
 * ContactSection.jsx — 06. Contact
 * Orchestrates Hero (01), Direct Details (02), Validated Contact Form (03),
 * Interactive Open To Opportunities (04), and Closing Email Banner (05).
 */
export default function ContactSection({ revealKey = 0 }) {
  const prefersReduced = useReducedMotion();
  const [selectedOppId, setSelectedOppId] = useState(null);
  const [copiedClosing, setCopiedClosing] = useState(false);

  const [formValues, setFormValues] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleFieldChange = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (field === 'subject' && selectedOppId) {
      setSelectedOppId(null);
    }
  };

  const handleResetForm = () => {
    setFormValues({
      fullName: '',
      email: '',
      subject: '',
      message: '',
    });
    setSelectedOppId(null);
  };

  const handleScrollToForm = () => {
    const el = document.getElementById('contact-form-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectOpportunity = (item) => {
    setSelectedOppId(item.id);
    setFormValues((prev) => ({
      ...prev,
      subject: item.suggestedSubject,
    }));
    handleScrollToForm();
  };

  const handleCopyClosingEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactClosingData.email);
      setCopiedClosing(true);
      setTimeout(() => setCopiedClosing(false), 2200);
    } catch {
      // clipboard unsupported
    }
  };

  return (
    <section
      id="contact-page"
      className="contact-section-root"
      aria-label="Contact Page"
    >
      <div className="contact-container">
        {/* 01 / GET IN TOUCH */}
        <ContactHero revealKey={revealKey} onScrollToForm={handleScrollToForm} />

        {/* 02 / CONTACT DETAILS */}
        <ContactDetailsGrid />

        {/* 03 / CONTACT FORM */}
        <ContactForm
          formValues={formValues}
          onChangeField={handleFieldChange}
          onResetForm={handleResetForm}
        />

        {/* 04 / OPEN TO OPPORTUNITIES */}
        <OpportunitiesSection
          selectedOppId={selectedOppId}
          onSelectOpportunity={handleSelectOpportunity}
        />

        {/* 05 / CLOSING */}
        <motion.section
          className="contact-closing-banner"
          aria-label="Closing Invitation"
          initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
        >
          <div className="contact-dot-pattern" aria-hidden="true" />

          <div className="contact-closing-content">
            <div className="contact-eyebrow">
              <span className="contact-eyebrow-line" aria-hidden="true" />
              <span>{contactClosingData.sectionLabel}</span>
            </div>
            <h2 className="contact-closing-heading">{contactClosingData.heading}</h2>
          </div>

          <div className="contact-closing-actions">
            <MagneticWrap>
              <a
                href={`mailto:${contactClosingData.email}`}
                className="contact-closing-cta-btn"
                aria-label={`Email ${contactClosingData.email}`}
              >
                <Mail size={15} aria-hidden="true" />
                <span>{contactClosingData.email}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </MagneticWrap>

            <MagneticWrap>
              <button
                type="button"
                className="contact-closing-copy-btn"
                onClick={handleCopyClosingEmail}
                aria-label="Copy email address"
              >
                {copiedClosing ? (
                  <Check size={14} aria-hidden="true" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
                <span>{copiedClosing ? 'Copied' : 'Copy Email'}</span>
                <StarIcon size={10} color="#3B4A35" />
              </button>
            </MagneticWrap>
          </div>
        </motion.section>
      </div>
    </section>
  );
}
