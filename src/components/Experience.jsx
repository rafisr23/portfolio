import React from 'react';
import { FileText } from 'lucide-react';
import { curatedExperience } from '../data/portfolioData';

export default function Experience({ onOpenCV }) {
  return (
    <section id="experience" className="py-20 border-b border-[var(--border-subtle)] relative">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-3">
          <div className="space-y-1">
            <h2 className="text-xs font-mono uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-semibold">
              Work History
            </h2>
            <p className="text-xl sm:text-2xl font-bold text-[var(--text-app)] tracking-tight">
              Selected Experience
            </p>
          </div>
        </div>

        {/* Experience List */}
        <div className="space-y-4">
          {curatedExperience.map((exp, idx) => (
            <div
              key={idx}
              className="minimal-card p-6 rounded-xl space-y-3 group relative overflow-hidden"
            >
              {/* Row Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div>
                  <h3 className="text-base font-semibold text-[var(--text-app)] transition-colors">
                    {exp.role} <span className="text-[var(--text-muted)] font-normal">at</span> <span className="text-indigo-600 dark:text-indigo-300 font-semibold">{exp.company}</span>
                  </h3>
                  <span className="text-xs text-[var(--text-muted)] font-mono">
                    {exp.location}
                  </span>
                </div>
                <div className="text-xs font-mono text-[var(--text-app)] bg-[var(--tag-bg)] px-2.5 py-1 rounded-md border border-[var(--border-subtle)] self-start sm:self-auto">
                  {exp.period}
                </div>
              </div>

              {/* Summary */}
              <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed max-w-3xl">
                {exp.summary}
              </p>

              {/* Skills used */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {exp.skills.map((s, sIdx) => (
                  <span
                    key={sIdx}
                    className="tag-badge text-[11px] font-mono"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Minimal CTA Callout */}
        <div className="mt-6 p-4 rounded-xl minimal-card flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-app)]">
          <span className="text-[var(--text-muted)]">Looking for detailed achievements, metrics, or previous freelance engagements?</span>
          <button
            onClick={onOpenCV}
            className="btn-secondary px-3.5 py-1.5 rounded-lg text-xs flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
            <span>Open PDF Resume</span>
          </button>
        </div>

      </div>
    </section>
  );
}
