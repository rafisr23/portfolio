import React from 'react';
import { X, ArrowUpRight } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl bg-[var(--modal-bg)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden shadow-2xl my-8 max-h-[90vh] flex flex-col text-[var(--text-app)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Project Image Header Preview */}
        {project.image && (
          <div className="relative w-full h-48 sm:h-60 bg-zinc-900 overflow-hidden shrink-0 border-b border-[var(--border-subtle)]">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
            
            {/* Close Button on top of image */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 p-2 rounded-full bg-black/60 backdrop-blur-md text-white hover:bg-black/80 transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Category badge overlay on image */}
            <div className="absolute bottom-3 left-6 flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-black/70 backdrop-blur-md border border-white/20 text-white font-medium">
                {project.category}
              </span>
              <span className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-black/70 backdrop-blur-md border border-white/20 text-white/90">
                {project.client}
              </span>
            </div>
          </div>
        )}

        {/* Modal Scrollable Body */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
          {/* Header info (if no image, close button is here) */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)] mb-1">
                <span>{project.client}</span>
                <span>•</span>
                <span>{project.year}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-app)]">
                {project.title}
              </h3>
            </div>
            {!project.image && (
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-app)] hover:bg-[var(--tag-bg)] transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Details */}
          <div className="space-y-4">
            {/* Overview */}
            {project.overview && (
              <div>
                <h4 className="text-xs font-mono text-indigo-500 dark:text-indigo-400 uppercase tracking-wider mb-1.5 font-semibold">
                  Overview
                </h4>
                <p className="text-sm font-medium text-[var(--text-app)] leading-relaxed">
                  {project.overview}
                </p>
              </div>
            )}

            {/* Description */}
            <div>
              <h4 className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider mb-1.5 font-semibold">
                Description & Impact
              </h4>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Tech Stack */}
            <div>
              <h4 className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider mb-2 font-semibold">
                Technologies & Tools
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="tag-badge text-xs font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between">
            <span className="text-xs font-mono text-[var(--text-muted)]">{project.category}</span>
            
            <div className="flex items-center gap-2">
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary px-4 py-2 rounded-lg text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Visit Live</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="text-xs font-mono text-[var(--text-muted)]">Internal Enterprise System</span>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
