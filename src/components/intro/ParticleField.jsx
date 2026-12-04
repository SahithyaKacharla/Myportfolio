import React, { useEffect, useRef } from 'react';

/**
 * Organic Olive & Botanical Moss Ambient Particle System
 * - Vibrant Olive (#7A8C3B) primary particle flow
 * - Luminous Moss (#96AF6C) & Golden Olive (#5E6C1D) subtle accent particles
 * - Multi-layer depth with organic fluid convection drift against Warm Ivory (#F6F4EF)
 */
export default function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const startTime = Date.now();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Create layered particle pools
    const createLayer = (count, minRadius, maxRadius, minSpeed, maxSpeed, minAlpha, maxAlpha, colorType = 'sage') => {
      return Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: minRadius + Math.random() * (maxRadius - minRadius),
        speedY: minSpeed + Math.random() * (maxSpeed - minSpeed),
        driftFreq: 0.0008 + Math.random() * 0.0016,
        driftAmp: 0.5 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        baseAlpha: minAlpha + Math.random() * (maxAlpha - minAlpha),
        pulseSpeed: 0.008 + Math.random() * 0.016,
        pulseOffset: Math.random() * Math.PI * 2,
        colorType, // 'sage' | 'moss'
      }));
    };

    const isMobile = width < 768;
    // Layer 1: Background Sage Dust
    const bgDust = createLayer(isMobile ? 16 : 28, 0.9, 1.5, 0.1, 0.22, 0.14, 0.32, 'sage');
    // Layer 2: Midground Spores (mix of Muted Sage and Moss Green)
    const midSpores = createLayer(isMobile ? 10 : 20, 1.6, 2.6, 0.18, 0.38, 0.22, 0.48, 'sage');
    // Layer 3: Secondary Accent: Moss Green Particles (#768F68)
    const mossAccents = createLayer(isMobile ? 6 : 12, 1.8, 3.0, 0.22, 0.42, 0.28, 0.55, 'moss');
    // Layer 4: Foreground Sage Embers
    const fgEmbers = createLayer(isMobile ? 6 : 12, 2.8, 4.0, 0.28, 0.52, 0.32, 0.65, 'sage');

    const render = () => {
      const elapsed = (Date.now() - startTime) / 1000;
      const globalFade = Math.min(1, elapsed / 0.8);

      ctx.clearRect(0, 0, width, height);

      // Soft ambient dual-green center aura (Deep Forest Moss blended with Organic Moss)
      const centerX = width / 2;
      const centerY = height * 0.48;
      const glowRadius = Math.min(width, height) * 0.65;
      const glowGradient = ctx.createRadialGradient(
        centerX, centerY, 0,
        centerX, centerY, glowRadius
      );
      const breath = Math.sin(elapsed * 1.0) * 0.02 + 0.12;
      glowGradient.addColorStop(0, `rgba(62, 86, 54, ${breath * globalFade})`);
      glowGradient.addColorStop(0.4, `rgba(79, 109, 69, ${breath * 0.4 * globalFade})`);
      glowGradient.addColorStop(1, 'transparent');
      ctx.fillStyle = glowGradient;
      ctx.fillRect(0, 0, width, height);

      // Render each particle layer
      const drawLayer = (particles) => {
        particles.forEach((p) => {
          p.y -= p.speedY;
          p.x += Math.sin(elapsed * p.driftFreq * 1000 + p.phase) * p.driftAmp;

          // Wrap boundaries
          if (p.y < -15) {
            p.y = height + 15;
            p.x = Math.random() * width;
          }
          if (p.x < -15) p.x = width + 15;
          if (p.x > width + 15) p.x = -15;

          const alpha = p.baseAlpha * (0.8 + Math.sin(elapsed * p.pulseSpeed * 60 + p.pulseOffset) * 0.2) * globalFade;

          ctx.save();
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

          if (p.colorType === 'moss') {
            // Organic Moss (#4F6D45) secondary particle
            ctx.shadowColor = 'rgba(79, 109, 69, 0.45)';
            ctx.shadowBlur = p.radius * 3;
            ctx.fillStyle = `rgba(79, 109, 69, ${alpha})`;
          } else {
            // Deep Forest Moss (#3E5636) primary particle
            ctx.shadowColor = 'rgba(62, 86, 54, 0.35)';
            ctx.shadowBlur = p.radius * 2.5;
            ctx.fillStyle = `rgba(62, 86, 54, ${alpha})`;
          }

          ctx.fill();
          ctx.restore();
        });
      };

      drawLayer(bgDust);
      drawLayer(midSpores);
      drawLayer(mossAccents);
      drawLayer(fgEmbers);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
      aria-hidden="true"
    />
  );
}
