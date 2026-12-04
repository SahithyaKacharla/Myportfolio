import React from 'react';
import './BackgroundDoodles.css';

/**
 * Site-wide seamless SVG wallpaper layer (BackgroundDoodles.jsx)
 * Renders an infinitely tiling 420px x 420px #899582 stroke-only line-art
 * wallpaper across the global #F6F4EF background on every route.
 */
export default function BackgroundDoodles() {
  return <div className="background-doodles-wallpaper" aria-hidden="true" />;
}
