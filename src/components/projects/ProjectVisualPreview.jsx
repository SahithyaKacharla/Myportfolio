import React from 'react';
import ProjectMockupScenes from './ProjectMockupScenes';

/**
 * Unified 16:9 Rounded Visual Preview Container (ProjectVisualPreview.jsx)
 * Card views (`featured` / `compact`) display curated high-resolution editorial photography
 * stored locally in `public/images/projects/` without distracting overlays.
 * Expanded drawer mode (`variant="expanded"`) also exposes actual screenshots / UI previews.
 */
export default function ProjectVisualPreview({
  project,
  variant = 'featured', // 'featured' | 'compact' | 'expanded'
  mode = 'thumbnail', // 'thumbnail' | 'interface'
  interactiveCursor = false,
}) {
  const { id, title, thumbnailUrl, screenshotUrl } = project;

  const resolvedPhoto =
    mode === 'interface' ? screenshotUrl || null : thumbnailUrl || screenshotUrl || null;
  const shouldRenderInterface =
    variant === 'expanded' ? mode === 'interface' && !screenshotUrl : !resolvedPhoto;

  return (
    <div className={`project-visual-outer is-${variant}`}>
      <div
        className="project-visual-frame"
        data-cursor={interactiveCursor ? 'project' : undefined}
        role={shouldRenderInterface ? 'img' : undefined}
        aria-label={shouldRenderInterface ? `${title} interface preview` : undefined}
      >
        <div className="project-visual-zoom">
          {shouldRenderInterface ? (
            <div className="project-visual-canvas" aria-hidden="true">
              <ProjectMockupScenes projectId={id} />
            </div>
          ) : (
            <img
              src={resolvedPhoto}
              alt={`${title} visual preview`}
              className="project-visual-img"
              loading={variant === 'expanded' ? 'eager' : 'lazy'}
              decoding="async"
            />
          )}
        </div>
      </div>
    </div>
  );
}
