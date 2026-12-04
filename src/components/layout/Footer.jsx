import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import MagneticWrap from '../common/MagneticWrap';
import { personalInfo } from '../../data/resumeData';
import './Footer.css';

/**
 * Footer.jsx — Clean Three-Column Responsive Footer
 * - Column 1: Identity & focus
 * - Column 2: Explore navigation with animated underline effects
 * - Column 3: Connect links with subtle hover movement
 * - Bottom Bar: Copyright, editorial motto & smooth Back to Top button
 */
export default function Footer({ onNavigate, isTransitioning = false }) {
  const exploreLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    if (isTransitioning) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const originPoint = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };

    if (onNavigate) {
      onNavigate(targetId, originPoint);
    } else if (targetId === 'contact') {
      window.location.href = `mailto:${personalInfo.contact.email}`;
    } else {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBackToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const columnVariants = {
    hidden: { opacity: 0, y: 22 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.65,
        delay: custom * 0.1,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <footer id="contact" className="sage-footer" role="contentinfo" aria-label="Site Footer">
      <div className="footer-container">
        {/* Three-Column Responsive Grid */}
        <div className="footer-columns-grid">
          {/* Column 1: Identity */}
          <motion.div
            className="footer-col footer-col-identity"
            custom={0}
            variants={columnVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h3 className="footer-brand-title">SAHITHYA KACHARLA</h3>
            <p className="footer-brand-role">AI &amp; ML Student · Developer</p>
            <p className="footer-brand-tagline">Building digital experiences.</p>
          </motion.div>

          {/* Column 2: Explore Navigation */}
          <motion.div
            className="footer-col footer-col-explore"
            custom={1}
            variants={columnVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h4 className="footer-col-heading">EXPLORE</h4>
            <nav aria-label="Footer Explore Navigation">
              <ul className="footer-nav-list">
                {exploreLinks.map((link) => (
                  <li key={link.id} className="footer-nav-item">
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleNavClick(e, link.id)}
                      className="footer-nav-link"
                      data-magnetic
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* Column 3: Let's Connect */}
          <motion.div
            className="footer-col footer-col-connect"
            custom={2}
            variants={columnVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h4 className="footer-col-heading">LET'S CONNECT</h4>
            <ul className="footer-social-list">
              <li>
                <MagneticWrap strength={0.22} maxOffset={5} className="magnetic-inline-wrap">
                  <a
                    href={`mailto:${personalInfo.contact.email}`}
                    className="footer-social-link"
                    aria-label="Send email to Sahithya"
                    data-magnetic
                  >
                    <span className="footer-social-text">Email</span>
                    <ArrowUpRight size={13} className="footer-social-arrow" aria-hidden="true" />
                  </a>
                </MagneticWrap>
              </li>
              <li>
                <MagneticWrap strength={0.22} maxOffset={5} className="magnetic-inline-wrap">
                  <a
                    href={personalInfo.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-link"
                    aria-label="Sahithya's GitHub Profile"
                    data-magnetic
                  >
                    <span className="footer-social-text">GitHub</span>
                    <ArrowUpRight size={13} className="footer-social-arrow" aria-hidden="true" />
                  </a>
                </MagneticWrap>
              </li>
              <li>
                <MagneticWrap strength={0.22} maxOffset={5} className="magnetic-inline-wrap">
                  <a
                    href={personalInfo.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-link"
                    aria-label="Sahithya's LinkedIn Profile"
                    data-magnetic
                  >
                    <span className="footer-social-text">LinkedIn</span>
                    <ArrowUpRight size={13} className="footer-social-arrow" aria-hidden="true" />
                  </a>
                </MagneticWrap>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <motion.div
          className="footer-bottom-bar"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="footer-copyright-group">
            <span className="footer-copyright-name">© 2026 SAHITHYA KACHARLA</span>
            <span className="footer-copyright-divider" aria-hidden="true">·</span>
            <span className="footer-copyright-motto">DESIGNED &amp; BUILT WITH CURIOSITY.</span>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="footer-back-to-top"
            aria-label="Scroll back to top of page"
            data-magnetic
          >
            <span className="back-to-top-text">Back to top</span>
            <span className="back-to-top-icon-box" aria-hidden="true">
              <ArrowUp size={14} className="back-to-top-arrow" />
            </span>
          </button>
        </motion.div>
      </div>
    </footer>
  );
}
