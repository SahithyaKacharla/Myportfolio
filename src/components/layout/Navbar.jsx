import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import MagneticWrap from '../common/MagneticWrap';
import './Navbar.css';

/**
 * Editorial Floating Stone Navbar
 * - Clean brand indicator: • SAHITHYA
 * - 6 horizontal nav links with consistent spacing (no badges)
 * - Solid #3E5636 "Let's Talk" CTA with #FFFFE3 text
 * - Dynamic scroll-linked active section indicator
 */
export default function Navbar({
  activeSection: controlledActiveSection,
  onNavigate,
  isTransitioning = false,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [localActiveSection, setLocalActiveSection] = useState('home');

  const activeSection = controlledActiveSection || localActiveSection;

  const navLinks = [
    { id: 'home', label: '01. Home', href: '#home' },
    { id: 'about', label: '02. About', href: '#about' },
    { id: 'skills', label: '03. Skills', href: '#skills' },
    { id: 'projects', label: '04. Projects', href: '#projects' },
    { id: 'experience', label: '05. Experience', href: '#experience' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (isTransitioning) return;
      const sectionIds = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
      const scrollPos = window.scrollY + 220;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setLocalActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isTransitioning]);

  // Handle nav link click with unified routing and organic transition origin detection
  const handleNavLinkClick = (e, item) => {
    e.preventDefault();
    if (isTransitioning) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const origin = {
      x: rect.left + rect.width / 2,
      y: rect.bottom,
    };
    setMobileMenuOpen(false);
    onNavigate?.(item.id, origin);
  };

  const handleBrandClick = (e) => {
    if (isTransitioning) {
      e.preventDefault();
      return;
    }
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    const origin = {
      x: rect.left + rect.width / 2,
      y: rect.bottom,
    };
    onNavigate?.('home', origin);
  };

  return (
    <header className="navbar-container">
      <nav className="navbar-pill" aria-label="Main Navigation">
        {/* Brand Logo */}
        <a
          href="#home"
          className="navbar-brand"
          onClick={handleBrandClick}
          aria-label="Sahithya Kacharla Home"
        >
          <span className="brand-dot" />
          <span className="brand-title">SAHITHYA</span>
        </a>

        {/* Desktop Nav Links (Clean horizontal line) */}
        <div className="navbar-links">
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleNavLinkClick(e, item)}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
            >
              <span>{item.label}</span>
            </a>
          ))}
        </div>

        {/* Right Action: Clean Let's Talk CTA */}
        <div className="navbar-actions">
          <MagneticWrap strength={0.28} maxOffset={7} className="magnetic-inline-wrap">
            <a
              href="#contact"
              onClick={(e) => handleNavLinkClick(e, { id: 'contact' })}
              className="navbar-cta-btn"
              aria-label="Let's Talk — Go to Contact page"
            >
              <span>Let's Talk</span>
            </a>
          </MagneticWrap>

          {/* Mobile hamburger toggle */}
          <button
            type="button"
            className="navbar-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="navbar-mobile-dropdown">
          {navLinks.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={(e) => handleNavLinkClick(e, item)}
            >
              <span>{item.label}</span>
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
