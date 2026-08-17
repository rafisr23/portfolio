import React from 'react';
import { personalInfo } from '../data/portfolioData';

export default function Footer({ onOpenCV }) {
  return (
    <footer className="py-12 bg-[var(--footer-bg)] border-t border-[var(--border-subtle)] transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)] font-mono">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          <span className="text-[var(--text-app)] font-medium">{personalInfo.name}</span>
          <span>•</span>
          <span>Full Stack Developer</span>
        </div>

        <div className="flex items-center gap-5">
          <button
            onClick={onOpenCV}
            className="hover:text-[var(--text-app)] transition-colors cursor-pointer"
          >
            Curriculum Vitae
          </button>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-app)] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={personalInfo.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-app)] transition-colors"
          >
            Instagram
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="hover:text-[var(--text-app)] transition-colors"
          >
            Email
          </a>
          <a
            href="#top"
            className="hover:text-[var(--text-app)] transition-colors"
          >
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
