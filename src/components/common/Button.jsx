import React from 'react';
import './Button.css';

/**
 * Reusable Button Component
 * @param {'primary' | 'secondary' | 'ghost' | 'outline' | 'dark'} variant
 * @param {'sm' | 'md' | 'lg' | 'xl'} size
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} btn-${size} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className="btn-icon btn-icon-left" size={size === 'lg' ? 20 : 16} />}
      <span className="btn-text">{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="btn-icon btn-icon-right" size={size === 'lg' ? 20 : 16} />}
    </button>
  );
}
