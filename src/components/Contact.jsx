import React, { useState } from 'react';
import { Mail, ArrowUpRight, Copy, Check } from 'lucide-react';
import { Linkedin, Instagram } from './Icons';
import { personalInfo } from '../data/portfolioData';
import Reveal from './Reveal';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-20 border-b border-[var(--border-subtle)] relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        
        {/* Section Title */}
        <Reveal className="space-y-1 mb-10">
          <h2 className="text-xs font-mono uppercase tracking-widest text-accent font-semibold">
            Contact
          </h2>
          <p className="text-2xl sm:text-3xl font-bold text-[var(--text-app)] tracking-tight">
            Get in Touch
          </p>
          <p className="text-sm text-[var(--text-muted)] max-w-xl leading-relaxed">
            I am always open to discussing new opportunities, full-stack engineering roles, or technical collaborations. Feel free to reach out via Email or LinkedIn.
          </p>
        </Reveal>

        {/* Minimal Direct Channels (Email, LinkedIn, Instagram) */}
        <Reveal stagger className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          {/* Email Card */}
          <div className="minimal-card p-5 rounded-xl flex flex-col justify-between space-y-4 group">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[var(--text-app)]">
                <div className="w-7 h-7 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:scale-105 transition-transform">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider font-semibold">Email</span>
              </div>
              <p className="text-sm font-semibold text-[var(--text-app)] truncate">
                {personalInfo.email}
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <a
                href={`mailto:${personalInfo.email}`}
                className="btn-primary px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 cursor-pointer group/btn"
              >
                <span>Send</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </a>

              <button
                onClick={handleCopyEmail}
                className="btn-secondary px-3 py-1.5 rounded-lg text-xs flex items-center gap-1.5 cursor-pointer"
                title="Copy email to clipboard"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-accent" /> : <Copy className="w-3.5 h-3.5 text-[var(--text-muted)]" />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>

          {/* LinkedIn Card */}
          <div className="minimal-card p-5 rounded-xl flex flex-col justify-between space-y-4 group">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[var(--text-app)]">
                <div className="w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-500/25 flex items-center justify-center text-sky-600 dark:text-sky-400 group-hover:scale-105 transition-transform">
                  <Linkedin className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider font-semibold">LinkedIn</span>
              </div>
              <p className="text-sm font-semibold text-[var(--text-app)]">
                Abdur Rafi Syach Ridwan
              </p>
            </div>

            <div className="pt-2 border-t border-[var(--border-subtle)]">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary px-3.5 py-1.5 rounded-lg text-xs flex items-center gap-1.5 w-fit cursor-pointer group/btn"
              >
                <span>Connect</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Instagram Card */}
          <div className="minimal-card p-5 rounded-xl flex flex-col justify-between space-y-4 group">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[var(--text-app)]">
                <div className="w-7 h-7 rounded-lg bg-rose-500/10 border border-rose-500/25 flex items-center justify-center text-rose-600 dark:text-rose-400 group-hover:scale-105 transition-transform">
                  <Instagram className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs font-mono text-[var(--text-muted)] uppercase tracking-wider font-semibold">Instagram</span>
              </div>
              <p className="text-sm font-semibold text-[var(--text-app)]">
                @rafisr_
              </p>
            </div>

            <div className="pt-2 border-t border-[var(--border-subtle)]">
              <a
                href={personalInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary px-3.5 py-1.5 rounded-lg text-xs flex items-center gap-1.5 w-fit cursor-pointer group/btn"
              >
                <span>Follow</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

        </Reveal>

      </div>
    </section>
  );
}
