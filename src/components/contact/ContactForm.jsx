import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Send, Check, Copy, AlertCircle, Info, ArrowUpRight, Loader2 } from 'lucide-react';
import MagneticWrap from '../common/MagneticWrap';
import { contactConfig, contactFormMeta } from '../../data/contactData';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateFields(values) {
  const errors = {};
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (e.g., name@domain.com).';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject (at least 3 characters).';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }
  return errors;
}

/**
 * Section 03 — Centered Contact Form (ContactForm.jsx)
 * Full client-side validation + honest submission workflow:
 * - Posts JSON directly if `VITE_CONTACT_FORM_ENDPOINT` is configured.
 * - Otherwise prepares a verified mailto / clipboard handoff and clearly explains integration steps.
 */
export default function ContactForm({ formValues, onChangeField, onResetForm }) {
  const prefersReduced = useReducedMotion();
  const [touched, setTouched] = useState({});
  const [honeypot, setHoneypot] = useState('');
  const [submitState, setSubmitState] = useState('idle'); // 'idle' | 'submitting' | 'sent' | 'prepared' | 'error'
  const [submitError, setSubmitError] = useState('');
  const [copiedPayload, setCopiedPayload] = useState(false);

  const errors = validateFields(formValues);
  const hasEndpoint = Boolean(contactConfig.formEndpoint);

  const handleBlur = (fieldName) => {
    setTouched((prev) => ({ ...prev, [fieldName]: true }));
  };

  const buildMailtoHref = () => {
    const bodyLines = [
      `Hi Sahithya,`,
      '',
      formValues.message.trim(),
      '',
      `—`,
      `From: ${formValues.fullName.trim()} (${formValues.email.trim()})`,
    ].join('\n');

    return `mailto:${contactConfig.recipientEmail}?subject=${encodeURIComponent(
      formValues.subject.trim()
    )}&body=${encodeURIComponent(bodyLines)}`;
  };

  const handleCopyPreparedMessage = async () => {
    const formatted = [
      `To: ${contactConfig.recipientEmail}`,
      `From: ${formValues.fullName.trim()} <${formValues.email.trim()}>`,
      `Subject: ${formValues.subject.trim()}`,
      '',
      formValues.message.trim(),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedPayload(true);
      setTimeout(() => setCopiedPayload(false), 2200);
    } catch {
      // clipboard unsupported
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setTouched({
      fullName: true,
      email: true,
      subject: true,
      message: true,
    });
    setSubmitError('');

    if (honeypot) return;
    if (Object.keys(errors).length > 0) return;

    if (!hasEndpoint) {
      setSubmitState('prepared');
      return;
    }

    setSubmitState('submitting');
    try {
      const response = await fetch(contactConfig.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formValues.fullName.trim(),
          email: formValues.email.trim(),
          subject: formValues.subject.trim(),
          message: formValues.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Form endpoint responded with status ${response.status}.`);
      }

      setSubmitState('sent');
      onResetForm?.();
      setTouched({});
    } catch (err) {
      setSubmitState('error');
      setSubmitError(
        err?.message ||
          'Could not reach the configured submission endpoint. You can still use the email button below.'
      );
    }
  };

  return (
    <section
      id="contact-form-section"
      className="contact-section-block"
      aria-label="Contact Form"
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
          <span>{contactFormMeta.sectionLabel}</span>
          <span className="contact-eyebrow-line" aria-hidden="true" />
        </div>
        <h2 className="contact-section-heading">{contactFormMeta.heading}</h2>
        <p className="contact-section-subtext">{contactFormMeta.subtitle}</p>
      </motion.div>

      <motion.div
        className="contact-form-card"
        initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.58, ease: EDITORIAL_EASE }}
      >
        <form onSubmit={handleSubmit} noValidate className="contact-form">
          {/* Anti-Spam Honeypot */}
          <div className="contact-honeypot" aria-hidden="true">
            <label htmlFor="contact-company-website">Leave empty</label>
            <input
              id="contact-company-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="contact-form-row-2col">
            {/* Full Name */}
            <div className="contact-field">
              <label htmlFor="contact-full-name" className="contact-label">
                Full Name <span className="contact-required">*</span>
              </label>
              <input
                id="contact-full-name"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="Your Name"
                value={formValues.fullName}
                onChange={(e) => {
                  if (submitState !== 'idle') setSubmitState('idle');
                  onChangeField('fullName', e.target.value);
                }}
                onBlur={() => handleBlur('fullName')}
                aria-invalid={Boolean(touched.fullName && errors.fullName)}
                aria-describedby={
                  touched.fullName && errors.fullName ? 'error-full-name' : undefined
                }
                className={`contact-input ${touched.fullName && errors.fullName ? 'has-error' : ''}`}
              />
              {touched.fullName && errors.fullName && (
                <p id="error-full-name" className="contact-field-error" role="alert">
                  {errors.fullName}
                </p>
              )}
            </div>

            {/* Email Address */}
            <div className="contact-field">
              <label htmlFor="contact-email-address" className="contact-label">
                Email Address <span className="contact-required">*</span>
              </label>
              <input
                id="contact-email-address"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={formValues.email}
                onChange={(e) => {
                  if (submitState !== 'idle') setSubmitState('idle');
                  onChangeField('email', e.target.value);
                }}
                onBlur={() => handleBlur('email')}
                aria-invalid={Boolean(touched.email && errors.email)}
                aria-describedby={touched.email && errors.email ? 'error-email' : undefined}
                className={`contact-input ${touched.email && errors.email ? 'has-error' : ''}`}
              />
              {touched.email && errors.email && (
                <p id="error-email" className="contact-field-error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          {/* Subject */}
          <div className="contact-field">
            <label htmlFor="contact-subject" className="contact-label">
              Subject <span className="contact-required">*</span>
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="Internship Opportunity / AI Collaboration / General Hello"
              value={formValues.subject}
              onChange={(e) => {
                if (submitState !== 'idle') setSubmitState('idle');
                onChangeField('subject', e.target.value);
              }}
              onBlur={() => handleBlur('subject')}
              aria-invalid={Boolean(touched.subject && errors.subject)}
              aria-describedby={touched.subject && errors.subject ? 'error-subject' : undefined}
              className={`contact-input ${touched.subject && errors.subject ? 'has-error' : ''}`}
            />
            {touched.subject && errors.subject && (
              <p id="error-subject" className="contact-field-error" role="alert">
                {errors.subject}
              </p>
            )}
          </div>

          {/* Message */}
          <div className="contact-field">
            <div className="contact-label-row">
              <label htmlFor="contact-message" className="contact-label">
                Message <span className="contact-required">*</span>
              </label>
              <span className="contact-char-count">
                {formValues.message.trim().length} chars (min 10)
              </span>
            </div>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder="Tell me a little about your project, team, or idea..."
              value={formValues.message}
              onChange={(e) => {
                if (submitState !== 'idle') setSubmitState('idle');
                onChangeField('message', e.target.value);
              }}
              onBlur={() => handleBlur('message')}
              aria-invalid={Boolean(touched.message && errors.message)}
              aria-describedby={touched.message && errors.message ? 'error-message' : undefined}
              className={`contact-textarea ${touched.message && errors.message ? 'has-error' : ''}`}
            />
            {touched.message && errors.message && (
              <p id="error-message" className="contact-field-error" role="alert">
                {errors.message}
              </p>
            )}
          </div>

          {/* Submission Action Row */}
          <div className="contact-submit-row">
            <MagneticWrap strength={0.26} maxOffset={7} className="magnetic-inline-wrap">
              <button
                type="submit"
                disabled={submitState === 'submitting'}
                className="contact-send-btn"
              >
                {submitState === 'submitting' ? (
                  <>
                    <Loader2 size={15} className="contact-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={15} aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </MagneticWrap>

            <span className="contact-submit-mode-hint">
              {hasEndpoint
                ? 'API endpoint connected'
                : 'Opens your default email client or copies your message to clipboard'}
            </span>
          </div>

          {/* Status Banners */}
          <AnimatePresence mode="wait">
            {submitState === 'sent' && (
              <motion.div
                key="state-sent"
                className="contact-status-banner is-success"
                role="status"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <Check size={16} aria-hidden="true" />
                <div>
                  <strong>Message sent successfully.</strong>
                  <p>Your inquiry was delivered via the configured contact endpoint.</p>
                </div>
              </motion.div>
            )}

            {submitState === 'prepared' && (
              <motion.div
                key="state-prepared"
                className="contact-status-banner is-prepared"
                role="status"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <Info size={16} aria-hidden="true" />
                <div className="contact-prepared-body">
                  <strong>Validated message ready — choose delivery method:</strong>
                  <p>
                    No backend form API is connected yet (set{' '}
                    <code>VITE_CONTACT_FORM_ENDPOINT</code> in <code>.env</code> for direct web
                    submission). Open your email app pre-filled or copy the formatted message below.
                  </p>
                  <div className="contact-prepared-actions">
                    <a href={buildMailtoHref()} className="contact-prepared-btn is-primary">
                      <span>Open in Email App</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPreparedMessage}
                      className="contact-prepared-btn"
                    >
                      {copiedPayload ? (
                        <Check size={13} aria-hidden="true" />
                      ) : (
                        <Copy size={13} aria-hidden="true" />
                      )}
                      <span>{copiedPayload ? 'Copied Message' : 'Copy Formatted Message'}</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {submitState === 'error' && (
              <motion.div
                key="state-error"
                className="contact-status-banner is-error"
                role="alert"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <AlertCircle size={16} aria-hidden="true" />
                <div className="contact-prepared-body">
                  <strong>Submission failed</strong>
                  <p>{submitError}</p>
                  <div className="contact-prepared-actions">
                    <a href={buildMailtoHref()} className="contact-prepared-btn is-primary">
                      <span>Fallback: Open Email App</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </motion.div>
    </section>
  );
}
