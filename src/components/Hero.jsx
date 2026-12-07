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
import Reveal from './Reveal';

export default function Hero({ onOpenCV }) {
  return (
    <section id="top" className="relative pt-36 pb-20 border-b border-[var(--border-subtle)] overflow-hidden">

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Bio & Intro */}
        <Reveal stagger className="max-w-4xl space-y-6">
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--card-bg)] backdrop-blur-md border border-[var(--border-subtle)] text-xs font-mono shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-sage opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-sage"></span>
            </span>
            <span className="font-medium text-[var(--text-app)]">{personalInfo.status}</span>
          </div>

          {/* Headline */}
          <div className="space-y-2.5">
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[var(--text-app)] leading-tight">
              {personalInfo.name}
            </h1>
            <p className="text-lg sm:text-2xl font-normal text-[var(--text-muted)]">
              <span className="bg-gradient-to-r from-brand-teal to-brand-navy dark:to-brand-sage bg-clip-text text-transparent font-semibold">Full Stack Developer</span> with 2+ years of experience building high-throughput systems and modern web apps.
            </p>
          </div>

          {/* Description */}
          <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-2xl">
            Specialized in crafting performant backend architectures and interactive web apps using <span className="text-[var(--text-app)] font-medium border-b-2 border-sky-400/60 pb-0.5">React</span>, <span className="text-[var(--text-app)] font-medium border-b-2 border-sky-400/60 pb-0.5">Next.js</span>, <span className="text-[var(--text-app)] font-medium border-b-2 border-brand-sage/70 pb-0.5">Express.js</span>, <span className="text-[var(--text-app)] font-medium border-b-2 border-brand-sage/70 pb-0.5">Laravel</span>, and <span className="text-[var(--text-app)] font-medium border-b-2 border-rose-400/60 pb-0.5">PostgreSQL</span>. Experienced in programmatic ad engines, enterprise hospital systems, and scalable APIs.
          </p>

          {/* Focus Pills with subtle color accents */}
          <div className="flex flex-wrap gap-2.5 pt-1 text-xs text-[var(--text-app)]">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent/10 border border-accent/25 backdrop-blur-md">
              <Briefcase className="w-3.5 h-3.5 text-accent" />
              <span>2+ Years Experience</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-teal/10 border border-brand-teal/30 backdrop-blur-md">
              <Code2 className="w-3.5 h-3.5 text-brand-teal" />
              <span>React, Next.js, Express.js & Laravel</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/25 backdrop-blur-md">
              <MapPin className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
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
              <Mail className="w-4 h-4 text-[var(--text-muted)] group-hover:text-accent transition-colors" />
              <span>Get in Touch</span>
            </a>

            {/* Direct Social Links */}
            <div className="flex items-center gap-2 pl-2 border-l border-[var(--border-subtle)] ml-1">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2 rounded-lg text-[var(--text-muted)] hover:text-accent hover:bg-[var(--card-bg)] transition-all"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="p-2 rounded-lg text-[var(--text-muted)] hover:text-accent hover:bg-[var(--card-bg)] transition-all"
                title="Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

        </Reveal>

      </div>
    </section>
  );
}
