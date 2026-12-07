import React from 'react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="py-12 bg-[var(--footer-bg)] backdrop-blur-md border-t border-[var(--border-subtle)] transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)] font-mono">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-sage"></span>
          <span className="text-[var(--text-app)] font-medium">{personalInfo.name}</span>
          <span>•</span>
          <span>Full Stack Developer</span>
        </div>

        <div className="flex items-center gap-5">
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
