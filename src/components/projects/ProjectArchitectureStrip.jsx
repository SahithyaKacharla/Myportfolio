import React from 'react';

/**
 * Reusable Animated SVG Dashed-Line Node Strip (ProjectArchitectureStrip.jsx)
 * Sequentially illuminates connectors and nodes in sage green on card hover or drawer focus.
 */
export default function ProjectArchitectureStrip({ monogram, nodes = [], alwaysLit = false }) {
  return (
    <div
      className={`project-flow-strip ${alwaysLit ? 'is-always-lit' : ''}`}
      aria-hidden="true"
    >
      <div className="project-cover-monogram-tile">
        <span className="project-cover-monogram">{monogram}</span>
      </div>

      {nodes.map((node, index) => (
        <React.Fragment key={node}>
          <span
            className={`project-flow-connector step-${index + 1}`}
            aria-hidden="true"
          >
            <svg viewBox="0 0 26 12" fill="none" className="project-flow-svg">
              <line
                x1="1"
                y1="6"
                x2="21"
                y2="6"
                className="project-flow-dashed-line"
              />
              <path
                d="M19 3L23.5 6L19 9"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <div className={`project-cover-node-pill step-${index + 1}`}>
            <span className="project-cover-node-index">0{index + 1}</span>
            <span className="project-cover-node-label">{node}</span>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}
