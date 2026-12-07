import React from 'react';
import { FileText } from 'lucide-react';
import { curatedExperience } from '../data/portfolioData';
import TechTag from './TechTag';
import Reveal from './Reveal';

export default function Experience({ onOpenCV }) {
  return (
    <section id="experience" className="py-20 border-b border-[var(--border-subtle)] relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Section Header */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-3">
          <div className="space-y-1">
            <h2 className="text-xs font-mono uppercase tracking-widest text-accent font-semibold">
              Work History
            </h2>
            <p className="text-2xl sm:text-3xl font-bold text-[var(--text-app)] tracking-tight">
              Selected Experience
            </p>
          </div>
        </Reveal>

        {/* Experience List */}
        <Reveal stagger className="space-y-4">
          {curatedExperience.map((exp, idx) => {
            const isCurrent = exp.period.includes('Present');
            return (
            <div
              key={idx}
              className="minimal-card p-6 rounded-xl space-y-3 group relative overflow-hidden"
            >
              {/* Current role marker */}
              {isCurrent && (
                <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-accent"></span>
              )}

              {/* Row Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <div>
                  <h3 className="text-lg font-semibold text-[var(--text-app)] transition-colors">
                    {exp.role} <span className="text-[var(--text-muted)] font-normal">at</span> <span className="text-accent font-semibold">{exp.company}</span>
                  </h3>
                  <span className="text-xs text-[var(--text-muted)] font-mono">
                    {exp.location}
                  </span>
                </div>
                <div
                  className={`text-xs font-mono px-2.5 py-1 rounded-md border self-start sm:self-auto ${
                    isCurrent
                      ? 'text-accent bg-accent/10 border-accent/25'
                      : 'text-[var(--text-app)] bg-[var(--tag-bg)] border-[var(--border-subtle)]'
                  }`}
                >
                  {exp.period}
                </div>
              </div>

              {/* Summary */}
              <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-3xl">
                {exp.summary}
              </p>

              {/* Skills used */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {exp.skills.map((s) => (
                  <TechTag key={s} name={s} className="text-[11px] font-mono" />
                ))}
              </div>
            </div>
            );
          })}
        </Reveal>

        {/* Minimal CTA Callout */}
        <Reveal className="mt-6 p-4 rounded-xl minimal-card flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-app)]">
          <span className="text-[var(--text-muted)]">Looking for detailed achievements, metrics, or previous freelance engagements?</span>
          <button
            onClick={onOpenCV}
            className="btn-secondary px-3.5 py-1.5 rounded-lg text-xs flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-accent" />
            <span>Open PDF Resume</span>
          </button>
        </Reveal>

      </div>
    </section>
  );
}
