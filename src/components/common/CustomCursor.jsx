import React, { useEffect, useRef, useCallback } from 'react';
import './CustomCursor.css';

/**
 * CustomCursor — Editorial 4-Point Star Cursor
 *
 * Design:
 *   • Core Layer (0.42 ease): Editorial 4-point star in muted olive / sage (#3E5636 / #899582).
 *   • Project Cards: Morphs smoothly into the compact "VIEW PROJECT" pill label.
 *   • Text Links: Enlarges star cleanly with a horizontal extension rule.
 *   • Click: Delicate expanding 4-point star ripple.
 */

const CORE_LERP = 0.42;

const INTERACTIVE_BUTTON_OR_PILL_SELECTOR = [
  'button',
  '[role="button"]',
  '.btn-initiate-conversation',
  '.btn-replay-outline',
  '.about-cta-btn',
  '.about-cta-btn-primary',
  '.about-cta-btn-secondary',
  '.skills-cta-btn-primary',
  '.skills-cta-btn-secondary',
  '.skills-item-pill',
  '.skills-topic-btn',
  '.topic-tag-btn',
  '.about-hero-pill',
  '.beyond-pill',
  '.stack-layer-row',
  '.skills-autocycle-btn',
  '.projects-filter-btn',
  '.projects-skill-clear-btn',
  '.project-tech-pill',
  '.project-link-btn',
  '.project-case-study-btn',
  '.case-study-close-btn',
  '.case-study-nav-btn',
  '.case-study-link-btn',
  '.experiment-github-link',
  '.projects-cta-btn-primary',
  '.projects-cta-btn-secondary',
  '.exp-hero-btn-primary',
  '.exp-hero-btn-secondary',
  '.exp-responsibilities-toggle',
  '.exp-skill-pill.is-linkable',
  '.exp-card-link-btn',
  '.exp-cert-link',
  '.exp-growth-card',
  '.exp-closing-cta-btn',
  '.exp-closing-secondary-btn',
  '.navbar-cta-btn',
  '.contact-hero-btn-primary',
  '.contact-hero-btn-secondary',
  '.contact-copy-btn',
  '.contact-send-btn',
  '.contact-prepared-btn',
  '.contact-opportunity-card',
  '.contact-closing-cta-btn',
  '.contact-closing-copy-btn',
  '.social-circle-btn',
  '.footer-back-to-top',
  '.skip-intro-btn',
  '.sage-enter-btn',
].join(', ');

const INTERACTIVE_CARD_SELECTOR = [
  '.skills-bento-card',
  '.bento-card',
  '.skills-habit-card',
  '.project-featured-card',
  '.experiment-compact-card',
  '.exp-timeline-card',
  '.exp-leadership-card',
  '.contact-detail-card',
  '.milestone-card',
  '.edu-exp-column',
  '.beyond-visual-frame',
].join(', ');

function isFinePointer() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
  );
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export default function CustomCursor() {
  if (!isFinePointer() || prefersReducedMotion()) return null;
  return <CursorInner />;
}

function CursorInner() {
  const cursorRef = useRef(null);
  const rippleContainerRef = useRef(null);

  const mouse = useRef({ x: -200, y: -200 });
  const corePos = useRef({ x: -200, y: -200 });
  const rafId = useRef(null);
  const cursorState = useRef('default'); // 'default' | 'button' | 'link' | 'card' | 'project' | 'text'
  const hasMoved = useRef(false);

  const applyState = useCallback((state) => {
    if (cursorState.current === state) return;
    cursorState.current = state;
    const cursor = cursorRef.current;
    if (!cursor) return;
    const classes = ['is-button', 'is-link', 'is-card', 'is-project', 'is-text'];
    cursor.classList.remove(...classes);
    if (state !== 'default') {
      cursor.classList.add(`is-${state}`);
    }
  }, []);

  const onMouseMove = useCallback(
    (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;

      if (!hasMoved.current) {
        hasMoved.current = true;
        corePos.current = { x: e.clientX, y: e.clientY };
        cursorRef.current?.classList.add('is-visible');
      }

      const el = document.elementFromPoint(e.clientX, e.clientY);
      if (!el) return;

      if (el.closest('input, textarea, [contenteditable], select')) {
        applyState('text');
        return;
      }

      if (el.closest(INTERACTIVE_BUTTON_OR_PILL_SELECTOR)) {
        applyState('button');
        return;
      }

      if (el.closest('[data-cursor="project"], .pillar-card')) {
        applyState('project');
        return;
      }

      if (el.closest('a, .footer-nav-link, .nav-link, [data-cursor="link"]')) {
        applyState('link');
        return;
      }

      if (el.closest(INTERACTIVE_CARD_SELECTOR)) {
        applyState('card');
        return;
      }

      applyState('default');
    },
    [applyState]
  );

  const onMouseDown = useCallback((e) => {
    if (e.button !== 0) return;
    const container = rippleContainerRef.current;
    if (!container) return;

    const ripple = document.createElement('div');
    ripple.className = 'cursor-ripple';
    ripple.innerHTML = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C12 7.52285 16.4772 12 22 12C16.4772 12 12 16.4772 12 22C12 16.4772 7.52285 12 2 12C7.52285 12 12 7.52285 12 2Z" stroke="#899582" stroke-width="1.2" />
    </svg>`;

    const handleAnimEnd = () => {
      ripple.removeEventListener('animationend', handleAnimEnd);
      ripple.remove();
    };
    ripple.addEventListener('animationend', handleAnimEnd);
    container.appendChild(ripple);
  }, []);

  const trailLayerRef = useRef(null);
  const lastTrailRef = useRef({ x: -999, y: -999, time: 0 });

  const spawnTrailSparkle = useCallback((clientX, clientY) => {
    const layer = trailLayerRef.current;
    if (!layer) return;

    while (layer.childElementCount >= 16) {
      layer.firstElementChild?.remove();
    }

    const size = 9 + Math.round(Math.random() * 4);
    const jitterX = (Math.random() - 0.5) * 10;
    const jitterY = (Math.random() - 0.5) * 10;
    const rotStart = Math.round((Math.random() - 0.5) * 50);
    const driftY = Math.round(-6 - Math.random() * 8);
    const driftX = Math.round((Math.random() - 0.5) * 10);

    const sparkle = document.createElement('span');
    sparkle.className = 'cursor-trail-sparkle';
    sparkle.style.left = `${(clientX + jitterX).toFixed(1)}px`;
    sparkle.style.top = `${(clientY + jitterY).toFixed(1)}px`;
    sparkle.style.width = `${size}px`;
    sparkle.style.height = `${size}px`;
    sparkle.style.setProperty('--sparkle-rot', `${rotStart}deg`);
    sparkle.style.setProperty('--sparkle-dx', `${driftX}px`);
    sparkle.style.setProperty('--sparkle-dy', `${driftY}px`);
    sparkle.innerHTML = `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C12 7.52285 16.4772 12 22 12C16.4772 12 12 16.4772 12 22C12 16.4772 7.52285 12 2 12C7.52285 12 12 7.52285 12 2Z" fill="#768F68" />
    </svg>`;

    const removeSparkle = () => {
      sparkle.remove();
    };
    const fallbackTimer = window.setTimeout(removeSparkle, 760);
    sparkle.addEventListener(
      'animationend',
      () => {
        window.clearTimeout(fallbackTimer);
        removeSparkle();
      },
      { once: true }
    );

    layer.appendChild(sparkle);
  }, []);

  useEffect(() => {
    document.body.classList.add('has-custom-cursor');
    const trailLayerNode = trailLayerRef.current;

    const handleTrailMove = (e) => {
      const now = performance.now();
      const prev = lastTrailRef.current;
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;
      if (dx * dx + dy * dy < 520 || now - prev.time < 44) return;
      lastTrailRef.current = { x: e.clientX, y: e.clientY, time: now };
      spawnTrailSparkle(e.clientX, e.clientY);
    };

    function tick() {
      const m = mouse.current;
      const cp = corePos.current;

      cp.x += (m.x - cp.x) * CORE_LERP;
      cp.y += (m.y - cp.y) * CORE_LERP;

      if (hasMoved.current && cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cp.x.toFixed(2)}px, ${cp.y.toFixed(2)}px, 0) translate(-50%, -50%)`;
      }

      rafId.current = requestAnimationFrame(tick);
    }

    rafId.current = requestAnimationFrame(tick);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousemove', handleTrailMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });

    const onMouseLeave = () => {
      cursorRef.current?.classList.remove('is-visible');
    };
    const onMouseEnter = () => {
      if (hasMoved.current) {
        cursorRef.current?.classList.add('is-visible');
      }
    };

    document.documentElement.addEventListener('mouseleave', onMouseLeave);
    document.documentElement.addEventListener('mouseenter', onMouseEnter);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      if (rafId.current) cancelAnimationFrame(rafId.current);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousemove', handleTrailMove);
      window.removeEventListener('mousedown', onMouseDown);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
      document.documentElement.removeEventListener('mouseenter', onMouseEnter);
      if (trailLayerNode) {
        trailLayerNode.innerHTML = '';
      }
    };
  }, [onMouseMove, onMouseDown, spawnTrailSparkle]);

  return (
    <>
      <div ref={trailLayerRef} className="cursor-sparkle-trail-layer" aria-hidden="true" />
      <div ref={cursorRef} className="custom-star-cursor" aria-hidden="true">
        <div ref={rippleContainerRef} className="cursor-ripple-container" />

        <div className="cursor-star-wrap">
          <svg
            className="cursor-star-svg"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 2C12 7.52285 16.4772 12 22 12C16.4772 12 12 16.4772 12 22C12 16.4772 7.52285 12 2 12C7.52285 12 12 7.52285 12 2Z"
              fill="currentColor"
              stroke="#F6F4EF"
              strokeWidth="2.4"
              strokeLinejoin="round"
              paintOrder="stroke fill"
            />
          </svg>
          <div className="cursor-star-line" aria-hidden="true" />
        </div>

        <div className="cursor-pill-wrap">
          <span className="cursor-pill-text">VIEW PROJECT</span>
        </div>
      </div>
    </>
  );
}
