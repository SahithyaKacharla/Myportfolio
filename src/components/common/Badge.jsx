import React from 'react';
import './Badge.css';

/**
 * Reusable Badge Component
 * @param {'sage' | 'charcoal' | 'dark' | 'outline'} variant
 * @param {boolean} dot - whether to show a status dot
 * @param {boolean} ping - whether the dot pulses
 */
export default function Badge({
  children,
  variant = 'sage',
  dot = false,
  ping = false,
  className = '',
}) {
  return (
    <span className={`badge badge-${variant} ${className}`}>
      {dot && (
        <span className="badge-dot-wrapper">
          <span className="badge-dot" />
          {ping && <span className="badge-ping" />}
        </span>
      )}
      <span className="badge-content">{children}</span>
    </span>
  );
}
