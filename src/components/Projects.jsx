import React, { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { curatedProjects } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

const ITEMS_PER_PAGE = 4;

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(curatedProjects.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const displayedProjects = curatedProjects.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    // Smooth scroll to top of projects section if needed
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="projects" className="py-20 border-b border-[var(--border-subtle)] relative">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-3">
          <div className="space-y-1">
            <h2 className="text-xs font-mono uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-semibold">
              Selected Work
            </h2>
            <p className="text-xl sm:text-2xl font-bold text-[var(--text-app)] tracking-tight">
              Featured Projects & Systems
            </p>
          </div>
          <p className="text-xs text-[var(--text-muted)] font-mono">
            {curatedProjects.length} Curated Case Studies
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayedProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="minimal-card p-6 rounded-xl flex flex-col justify-between group cursor-pointer relative overflow-hidden"
            >
              {/* Subtle top glow on hover */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/0 to-transparent group-hover:via-indigo-500/50 transition-all duration-500"></div>

              <div className="space-y-3">
                
                {/* Meta Header */}
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)] font-mono">
                  <div className="flex items-center gap-2">
                    <span className="text-[var(--text-app)] font-medium">{project.client}</span>
                    <span>•</span>
                    <span className="text-indigo-600 dark:text-indigo-400">{project.category}</span>
                  </div>
                  <span>{project.year}</span>
                </div>

                {/* Title */}
                <h3 className="text-base font-semibold text-[var(--text-app)] flex items-center justify-between gap-2 transition-colors">
                  <span>{project.title}</span>
                  <div className="w-6 h-6 rounded-full bg-[var(--tag-bg)] border border-[var(--border-subtle)] group-hover:bg-indigo-500/20 group-hover:text-indigo-400 flex items-center justify-center transition-all shrink-0">
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </h3>

                {/* Overview */}
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  {project.overview || project.description}
                </p>
              </div>

              {/* Tech stack */}
              <div className="pt-4 mt-3 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5 items-center">
                {project.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="tag-badge text-[11px] font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Controls (Only displayed when totalPages > 1) */}
        {totalPages > 1 && (
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[var(--border-subtle)]">
            <span className="text-xs text-[var(--text-muted)] font-mono">
              Showing {startIndex + 1}–{Math.min(startIndex + ITEMS_PER_PAGE, curatedProjects.length)} of {curatedProjects.length} projects
            </span>

            <div className="flex items-center gap-1.5">
              {/* Prev Button */}
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-lg btn-secondary text-xs disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-all flex items-center justify-center"
                aria-label="Previous Page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Page Number Buttons */}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`w-8 h-8 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer flex items-center justify-center ${
                    currentPage === page
                      ? 'btn-primary shadow-sm scale-105'
                      : 'btn-secondary text-[var(--text-muted)] hover:text-[var(--text-app)]'
                  }`}
                >
                  {page}
                </button>
              ))}

              {/* Next Button */}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg btn-secondary text-xs disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-all flex items-center justify-center"
                aria-label="Next Page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </div>

      {/* Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
