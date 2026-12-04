import React, { useState, useEffect, useCallback } from 'react';
import WelcomeExperience from './components/intro/WelcomeExperience';
import Navbar from './components/layout/Navbar';
import BackgroundDoodles from './components/layout/BackgroundDoodles';
import HomePlaceholder from './components/home/HomePlaceholder';
import AboutSection from './components/about/AboutSection';
import SkillsSection from './components/skills/SkillsSection';
import ProjectsSection from './components/projects/ProjectsSection';
import ExperienceSection from './components/experience/ExperienceSection';
import ContactSection from './components/contact/ContactSection';
import OrganicLiquidTransition from './components/transitions/OrganicLiquidTransition';
import CustomCursor from './components/common/CustomCursor';
import Footer from './components/layout/Footer';
import './App.css';

const PAGE_ROUTES = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];

function normalizeCategorySlug(rawCategory) {
  if (!rawCategory) return 'all';
  const normalized = rawCategory.trim().toLowerCase();
  if (normalized === 'ai' || normalized === 'ai-ml' || normalized === 'ai & ml') return 'ai';
  if (normalized === 'web' || normalized === 'web-development' || normalized === 'web development') {
    return 'web';
  }
  if (normalized === 'python') return 'python';
  if (normalized === 'fullstack' || normalized === 'full-stack' || normalized === 'full stack') {
    return 'fullstack';
  }
  return 'all';
}

function parseHashState() {
  if (typeof window === 'undefined' || !window.location.hash) {
    return { navId: 'home', page: 'home', category: 'all', skill: null };
  }
  const raw = window.location.hash.replace(/^#/, '');
  const [routePart, queryPart] = raw.split('?');
  const navId = routePart || 'home';
  const params = new URLSearchParams(queryPart || '');
  const skill = params.get('skill') || null;
  const category = normalizeCategorySlug(params.get('category'));

  if (PAGE_ROUTES.includes(navId)) {
    return {
      navId,
      page: navId,
      category: navId === 'projects' && !skill ? category : 'all',
      skill: navId === 'projects' ? skill : null,
    };
  }
  return { navId: 'home', page: 'home', category: 'all', skill: null };
}

function buildHashString(navId, options = {}) {
  const { skill = null, category = 'all' } = options;
  if (navId === 'projects') {
    if (skill) return `#projects?skill=${encodeURIComponent(skill)}`;
    if (category && category !== 'all') return `#projects?category=${encodeURIComponent(category)}`;
  }
  return `#${navId}`;
}

function syncBrowserHash(navId, options = {}, replace = false) {
  try {
    const nextHash = buildHashString(navId, options);
    if (window.location.hash === nextHash) return;
    if (replace) {
      window.history.replaceState({ section: navId, ...options }, '', nextHash);
    } else {
      window.history.pushState({ section: navId, ...options }, '', nextHash);
    }
  } catch {
    // history unsupported
  }
}

/**
 * Main Application Root
 * Orchestrates Animated Welcome Experience, Organic Liquid Page Transitions,
 * Multi-page Storytelling Sections, and Synced Hash Routing (#skills, #projects?skill=..., ?category=...).
 */
export default function App() {
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return sessionStorage.getItem('sahithya_portfolio_intro_seen') !== 'true';
    } catch {
      return true;
    }
  });

  const initialHash = parseHashState();
  const [activeSection, setActiveSection] = useState(initialHash.page);
  const [activeNav, setActiveNav] = useState(initialHash.navId);
  const [projectCategoryFilter, setProjectCategoryFilter] = useState(initialHash.category);
  const [projectSkillFilter, setProjectSkillFilter] = useState(initialHash.skill);

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [pendingNav, setPendingNav] = useState(null);

  const [transitionOrigin, setTransitionOrigin] = useState({
    x: typeof window !== 'undefined' ? window.innerWidth / 2 : 500,
    y: 40,
  });

  const [headingRevealKey, setHeadingRevealKey] = useState({
    home: 0,
    about: 0,
    skills: 0,
    projects: 0,
    experience: 0,
    contact: 0,
  });

  const handleIntroComplete = () => {
    setShowIntro(false);
  };

  const handleReplayIntro = () => {
    try {
      sessionStorage.removeItem('sahithya_portfolio_intro_seen');
    } catch {
      // storage unavailable
    }
    setShowIntro(true);
  };

  // Unified Navigation Handler for all 01..06 routes & Skills->Projects filter links
  const handleNavigate = useCallback(
    (destination, originPoint, options = {}) => {
      if (isTransitioning) return;

      const filterSkill = options.skill ?? null;
      const filterCategory = normalizeCategorySlug(options.category);

      if (PAGE_ROUTES.includes(destination)) {
        if (destination === activeSection) {
          if (destination === 'projects') {
            setProjectSkillFilter(filterSkill);
            setProjectCategoryFilter(filterSkill ? 'all' : filterCategory);
            syncBrowserHash('projects', { skill: filterSkill, category: filterCategory });
          } else {
            syncBrowserHash(destination);
          }
          setActiveNav(destination);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }

        if (originPoint) {
          setTransitionOrigin(originPoint);
        }
        setPendingNav({
          page: destination,
          navId: destination,
          scrollTargetId: null,
          category: destination === 'projects' && !filterSkill ? filterCategory : 'all',
          skill: destination === 'projects' ? filterSkill : null,
        });
        setIsTransitioning(true);
      }
    },
    [isTransitioning, activeSection]
  );

  // Midpoint Callback: screen is 100% covered by liquid
  const handleTransitionMidpoint = useCallback(() => {
    if (!pendingNav) return;

    const { page, navId, scrollTargetId, category, skill } = pendingNav;

    if (!scrollTargetId) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    setActiveSection(page);
    setActiveNav(navId);
    setProjectCategoryFilter(page === 'projects' ? category : 'all');
    setProjectSkillFilter(page === 'projects' ? skill : null);

    syncBrowserHash(navId, page === 'projects' ? { skill, category } : {});

    setHeadingRevealKey((prev) => ({
      ...prev,
      [page]: (prev[page] || 0) + 1,
    }));
  }, [pendingNav]);

  // Completion Callback: liquid has retracted organically
  const handleTransitionComplete = useCallback(() => {
    setIsTransitioning(false);
    setPendingNav(null);
  }, []);

  // Category & Skill Filter Handlers inside ProjectsSection
  const handleSelectProjectCategory = useCallback((categoryId) => {
    const normalized = normalizeCategorySlug(categoryId);
    setProjectCategoryFilter(normalized);
    setProjectSkillFilter(null);
    setActiveNav('projects');
    syncBrowserHash('projects', { category: normalized }, true);
  }, []);

  const handleSelectProjectSkill = useCallback((skill) => {
    setProjectSkillFilter(skill);
    setProjectCategoryFilter('all');
    setActiveNav('projects');
    syncBrowserHash('projects', { skill }, true);
  }, []);

  const handleClearProjectFilters = useCallback(() => {
    setProjectCategoryFilter('all');
    setProjectSkillFilter(null);
    setActiveNav('projects');
    syncBrowserHash('projects', {}, true);
  }, []);

  // Browser Back / Forward popstate & manual hashchange support
  useEffect(() => {
    const syncFromHash = () => {
      const parsed = parseHashState();
      setActiveNav(parsed.navId);
      setProjectCategoryFilter(parsed.category);
      setProjectSkillFilter(parsed.skill);
      if (PAGE_ROUTES.includes(parsed.page)) {
        setActiveSection(parsed.page);
      }
    };

    window.addEventListener('popstate', syncFromHash);
    window.addEventListener('hashchange', syncFromHash);
    return () => {
      window.removeEventListener('popstate', syncFromHash);
      window.removeEventListener('hashchange', syncFromHash);
    };
  }, []);

  const routeClass =
    activeSection === 'about'
      ? 'is-about-route'
      : activeSection === 'skills'
      ? 'is-skills-route'
      : activeSection === 'projects'
      ? 'is-projects-route'
      : activeSection === 'experience'
      ? 'is-experience-route'
      : activeSection === 'contact'
      ? 'is-contact-route'
      : '';

  return (
    <div className={`portfolio-app-root ${routeClass}`}>
      {/* Site-wide seamless 420x420 SVG wallpaper over #F6F4EF */}
      {!showIntro && <BackgroundDoodles />}

      {/* Two-layer editorial 4-point star + trailing sage ring cursor */}
      <CustomCursor />

      {/* Organic Liquid Reveal Transition Overlay */}
      <OrganicLiquidTransition
        isActive={isTransitioning}
        origin={transitionOrigin}
        onMidpoint={handleTransitionMidpoint}
        onComplete={handleTransitionComplete}
      />

      {/* Animated Welcome Experience Overlay */}
      {showIntro && <WelcomeExperience onComplete={handleIntroComplete} />}

      {/* Floating Navigation Bar with Liquid Navigation Hook */}
      <Navbar
        activeSection={activeNav}
        onNavigate={handleNavigate}
        isTransitioning={isTransitioning}
        onReplayIntro={handleReplayIntro}
      />

      {/* 01. Home / Hero Section */}
      {activeSection === 'home' && (
        <HomePlaceholder
          onReplayIntro={handleReplayIntro}
          revealKey={headingRevealKey.home}
          onNavigate={handleNavigate}
          isTransitioning={isTransitioning}
        />
      )}

      {/* 02. About Section */}
      {activeSection === 'about' && (
        <AboutSection
          revealKey={headingRevealKey.about}
          onNavigate={handleNavigate}
          isTransitioning={isTransitioning}
        />
      )}

      {/* 03. Skills Section */}
      {activeSection === 'skills' && (
        <SkillsSection
          revealKey={headingRevealKey.skills}
          onNavigate={handleNavigate}
          isTransitioning={isTransitioning}
        />
      )}

      {/* 04. Projects Section */}
      {activeSection === 'projects' && (
        <ProjectsSection
          revealKey={headingRevealKey.projects}
          activeCategoryFilter={projectCategoryFilter}
          activeSkillFilter={projectSkillFilter}
          onSelectCategoryFilter={handleSelectProjectCategory}
          onSelectSkillFilter={handleSelectProjectSkill}
          onClearFilters={handleClearProjectFilters}
          onNavigate={handleNavigate}
          isTransitioning={isTransitioning}
        />
      )}

      {/* 05. Experience Section */}
      {activeSection === 'experience' && (
        <ExperienceSection
          revealKey={headingRevealKey.experience}
          onNavigate={handleNavigate}
          isTransitioning={isTransitioning}
        />
      )}

      {/* 06. Contact Section */}
      {activeSection === 'contact' && (
        <ContactSection revealKey={headingRevealKey.contact} />
      )}

      {/* Global Footer / Contact Anchor */}
      {!showIntro && (
        <Footer onNavigate={handleNavigate} isTransitioning={isTransitioning} />
      )}
    </div>
  );
}
