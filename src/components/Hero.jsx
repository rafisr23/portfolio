import React from 'react';
import { 
  FileText, 
  Mail, 
  MapPin, 
  Code2, 
  Briefcase 
} from 'lucide-react';
import { Linkedin, Instagram } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onOpenCV }) {
  return (
    <section id="top" className="relative pt-36 pb-20 border-b border-[var(--border-subtle)] overflow-hidden">
      
      {/* Subtle Ambient Light Cone */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[550px] h-[300px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        
        {/* Bio & Intro */}
        <div className="max-w-4xl space-y-6">
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--card-bg)] backdrop-blur-md border border-[var(--border-subtle)] text-xs font-mono shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-medium text-[var(--text-app)]">{personalInfo.status}</span>
          </div>

          {/* Headline */}
          <div className="space-y-2.5">
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[var(--text-app)] leading-tight">
              {personalInfo.name}
            </h1>
            <p className="text-lg sm:text-2xl font-normal text-[var(--text-muted)]">
              <span className="text-gradient-accent font-semibold">Full Stack Developer</span> with 2+ years of experience building high-throughput systems and modern web apps.
            </p>
          </div>

          {/* Description */}
          <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-2xl">
            Specialized in crafting performant backend architectures and interactive web apps using <span className="text-[var(--text-app)] font-medium border-b border-indigo-400/40 pb-0.5">React</span>, <span className="text-[var(--text-app)] font-medium border-b border-sky-400/40 pb-0.5">Next.js</span>, <span className="text-[var(--text-app)] font-medium border-b border-indigo-400/40 pb-0.5">Express.js</span>, <span className="text-[var(--text-app)] font-medium border-b border-rose-400/40 pb-0.5">Laravel</span>, and <span className="text-[var(--text-app)] font-medium border-b border-emerald-400/40 pb-0.5">PostgreSQL</span>. Experienced in programmatic ad engines, enterprise hospital systems, and scalable APIs.
          </p>

          {/* Focus Pills with subtle color accents */}
          <div className="flex flex-wrap gap-2.5 pt-1 text-xs text-[var(--text-app)]">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--card-bg)] backdrop-blur-md border border-[var(--border-subtle)] hover:border-indigo-500/40 transition-colors">
              <Briefcase className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
              <span>2+ Years Experience</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--card-bg)] backdrop-blur-md border border-[var(--border-subtle)] hover:border-sky-500/40 transition-colors">
              <Code2 className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400" />
              <span>React, Next.js, Express.js & Laravel</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--card-bg)] backdrop-blur-md border border-[var(--border-subtle)] hover:border-emerald-500/40 transition-colors">
              <MapPin className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
              <span>{personalInfo.location}</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-3 flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenCV}
              className="btn-primary px-4 py-2.5 rounded-lg text-xs flex items-center gap-2 cursor-pointer group"
            >
              <FileText className="w-4 h-4 group-hover:scale-105 transition-transform" />
              <span>View Full CV</span>
            </button>

            <a
              href="#contact"
              className="btn-secondary px-4 py-2.5 rounded-lg text-xs flex items-center gap-2 cursor-pointer group"
            >
              <Mail className="w-4 h-4 text-[var(--text-muted)] group-hover:text-indigo-400 transition-colors" />
              <span>Get in Touch</span>
            </a>

            {/* Direct Social Links */}
            <div className="flex items-center gap-2 pl-2 border-l border-[var(--border-subtle)] ml-1">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 rounded-lg text-[var(--text-muted)] hover:text-indigo-500 dark:hover:text-indigo-400 hover:bg-[var(--card-bg)] transition-all"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="p-2 rounded-lg text-[var(--text-muted)] hover:text-rose-500 dark:hover:text-rose-400 hover:bg-[var(--card-bg)] transition-all"
                title="Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
