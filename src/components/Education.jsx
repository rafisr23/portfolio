import React from 'react';
import { GraduationCap, Award, Users, BookOpen, Trophy, ArrowUpRight } from 'lucide-react';
import { educationAndLeadership } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Education() {
  const { research, education, scholarship, leadership, award } = educationAndLeadership;

  return (
    <section id="education" className="py-20 border-b border-[var(--border-subtle)] relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">

        {/* Section Header */}
        <Reveal className="space-y-1 mb-10">
          <h2 className="text-xs font-mono uppercase tracking-widest text-accent font-semibold">
            Academic Background
          </h2>
          <p className="text-2xl sm:text-3xl font-bold text-[var(--text-app)] tracking-tight">
            Education & Achievements
          </p>
        </Reveal>

        <Reveal stagger className="space-y-4">

          {/* Published Research */}
          {research && (
            <div className="minimal-card p-6 rounded-xl space-y-3 border-brand-teal/25 hover:border-brand-teal/50 relative overflow-hidden group">

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-brand-teal/10 border border-brand-teal/30 flex items-center justify-center text-brand-teal group-hover:scale-105 transition-transform">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] font-medium">Undergraduate Thesis / Published Research</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold">
                    {research.accreditation}
                  </span>
                  <span className="text-xs text-[var(--text-muted)] font-mono">
                    {research.journal}
                  </span>
                </div>
              </div>

              <h4 className="pt-1 text-base sm:text-lg font-semibold text-[var(--text-app)] leading-snug max-w-4xl">
                {research.title}
              </h4>

              <div className="pt-2">
                <a
                  href={research.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs hover:underline font-medium group/link transition-colors"
                >
                  <span>Read Published Journal Article</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          )}

          {/* Education, Scholarship, Leadership & Award Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

            {/* Education */}
            <div className="minimal-card p-5 rounded-xl space-y-2.5 group">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-500/25 flex items-center justify-center text-sky-600 dark:text-sky-400 group-hover:scale-105 transition-transform">
                  <GraduationCap className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] font-medium">Education</span>
              </div>
              <h4 className="text-base font-semibold text-[var(--text-app)]">
                {education.institution}
              </h4>
              <p className="text-xs text-[var(--text-muted)]">
                {education.degree} · {education.period}
              </p>
              <span className="inline-block text-[11px] font-medium font-semibold">
                {education.honor}
              </span>
            </div>

            {/* Scholarship */}
            <div className="minimal-card p-5 rounded-xl space-y-2.5 group">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-600 dark:text-amber-400 group-hover:scale-105 transition-transform">
                  <Award className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] font-medium">Scholarship</span>
              </div>
              <h4 className="text-base font-semibold text-[var(--text-app)]">
                {scholarship.title}
              </h4>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                {scholarship.note}
              </p>
            </div>

            {/* Leadership */}
            <div className="minimal-card p-5 rounded-xl space-y-2.5 group">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:scale-105 transition-transform">
                  <Users className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] font-medium">Leadership</span>
              </div>
              <h4 className="text-base font-semibold text-[var(--text-app)]">
                {leadership.role}
              </h4>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                {leadership.org} ({leadership.period})
              </p>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                {leadership.note}
              </p>
            </div>

            {/* Award */}
            <div className="minimal-card p-5 rounded-xl space-y-2.5 group">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-rose-500/10 border border-rose-500/25 flex items-center justify-center text-rose-600 dark:text-rose-400 group-hover:scale-105 transition-transform">
                  <Trophy className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] font-medium">Award</span>
              </div>
              <h4 className="text-base font-semibold text-[var(--text-app)]">
                {award.title}
              </h4>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                {award.issuer}
              </p>
            </div>

          </div>
        </Reveal>

      </div>
    </section>
  );
}
