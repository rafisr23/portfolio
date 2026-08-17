import React from 'react';
import { GraduationCap, Award, Users, BookOpen, ArrowUpRight } from 'lucide-react';
import { personalInfo, educationAndLeadership } from '../data/portfolioData';

export default function About({ onOpenCV }) {
  return (
    <section id="about" className="py-20 border-b border-[var(--border-subtle)] relative">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="space-y-1">
          <h2 className="text-xs font-mono uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-semibold">
            Background
          </h2>
          <p className="text-xl sm:text-2xl font-bold text-[var(--text-app)] tracking-tight">
            About Me & Academic Honors
          </p>
        </div>

        {/* Narrative & Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          <div className="md:col-span-7 space-y-4 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
            <p>
              I have over 2 years of professional software engineering experience, building robust backend architectures, programmatic ad platforms, and clean, responsive web applications.
            </p>
            <p>
              Graduating in 2024 with <strong className="text-[var(--text-app)] font-semibold">Cum Laude honors (GPA 3.86/4.00)</strong> in Informatics from Institut Teknologi Nasional (Itenas) Bandung, I was also selected as a <strong className="text-[var(--text-app)] font-semibold">Djarum Beasiswa Plus Awardee</strong> for academic and leadership merit.
            </p>
            <p>
              My undergraduate thesis research applying hybrid Machine Learning clustering (Self-Organizing Map & K-Means) for campus bandwidth optimization was peer-reviewed and published in an accredited SINTA 1 national journal.
            </p>
          </div>

          {/* Highlights List */}
          <div className="md:col-span-5 space-y-3">
            <div className="minimal-card p-5 rounded-xl space-y-3">
              <h3 className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider font-semibold">
                Key Distinctions
              </h3>
              <ul className="space-y-2.5">
                {personalInfo.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-[var(--text-muted)] leading-normal group">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 mt-1.5 shrink-0 group-hover:scale-125 transition-transform"></span>
                    <span className="text-[var(--text-app)]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Published Research Section with Glassmorphism & Subtle Accent */}
        {educationAndLeadership.research && (
          <div className="minimal-card p-6 rounded-xl space-y-3 border-emerald-500/20 hover:border-emerald-500/40 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all pointer-events-none" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 dark:text-emerald-400 group-hover:scale-105 transition-transform">
                  <BookOpen className="w-4 h-4" />
                </div>
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] font-medium">Undergraduate Thesis / Published Research</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold">
                  {educationAndLeadership.research.accreditation}
                </span>
                <span className="text-xs text-[var(--text-muted)] font-mono">
                  {educationAndLeadership.research.journal}
                </span>
              </div>
            </div>

            <div className="space-y-1.5 pt-1">
              <h4 className="text-sm sm:text-base font-semibold text-[var(--text-app)] leading-snug transition-colors">
                {educationAndLeadership.research.title}
              </h4>
              <p className="text-xs text-[var(--text-muted)] leading-relaxed max-w-4xl">
                {educationAndLeadership.research.description}
              </p>
            </div>

            <div className="pt-2">
              <a
                href={educationAndLeadership.research.url}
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

        {/* Compact Education, Scholarship & Leadership Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          
          {/* Education */}
          <div className="minimal-card p-5 rounded-xl space-y-2.5 group">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-500 dark:text-sky-400 group-hover:scale-105 transition-transform">
                <GraduationCap className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] font-medium">Education</span>
            </div>
            <h4 className="text-sm font-semibold text-[var(--text-app)]">
              {educationAndLeadership.education.institution}
            </h4>
            <p className="text-xs text-[var(--text-muted)]">
              {educationAndLeadership.education.degree} • Class of 2024
            </p>
            <span className="inline-block text-[11px] font-medium font-semibold">
              {educationAndLeadership.education.honor}
            </span>
          </div>

          {/* Scholarship */}
          <div className="minimal-card p-5 rounded-xl space-y-2.5 group">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 dark:text-amber-400 group-hover:scale-105 transition-transform">
                <Award className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] font-medium">Scholarship</span>
            </div>
            <h4 className="text-sm font-semibold text-[var(--text-app)]">
              {educationAndLeadership.scholarship.title}
            </h4>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              {educationAndLeadership.scholarship.note}
            </p>
          </div>

          {/* Leadership */}
          <div className="minimal-card p-5 rounded-xl space-y-2.5 group">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-500 dark:text-indigo-400 group-hover:scale-105 transition-transform">
                <Users className="w-3.5 h-3.5" />
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--text-muted)] font-medium">Leadership</span>
            </div>
            <h4 className="text-sm font-semibold text-[var(--text-app)]">
              {educationAndLeadership.leadership.role}
            </h4>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              {educationAndLeadership.leadership.org} ({educationAndLeadership.leadership.period})
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
