import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { Instagram, Linkedin } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
    } catch {
      // Clipboard unavailable (e.g. insecure context); the mailto link still works.
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="tone-deep relative isolate scroll-mt-16 overflow-hidden">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <span className="glow right-[2%] top-[18%] h-80 w-80 bg-accent opacity-30" />
        <span className="glow right-[28%] top-[48%] h-64 w-64 bg-spark opacity-[0.16]" style={{ animationDelay: '-11s' }} />
      </div>
      <div className="page grid gap-12 py-24 md:py-32 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
        <div data-reveal>
          <span className="block h-1 w-10 rounded-full bg-spark" aria-hidden="true" />
          <h2 id="contact-title" className="mt-6 text-display font-semibold">
            Get in touch
          </h2>
          <p className="mt-6 max-w-[48ch] text-lg text-muted">{personalInfo.contactNote}</p>
        </div>

        <div data-reveal style={{ '--delay': '150ms' }}>
          <a
            href={`mailto:${personalInfo.email}`}
            className="glass group block rounded-[1.25rem] p-6 transition-colors duration-300 hover:border-accent md:p-7"
          >
            <span className="text-sm text-muted">Email</span>
            <span className="mt-2 flex items-center justify-between gap-4">
              <span className="break-all text-xl font-medium sm:text-2xl">{personalInfo.email}</span>
              <ArrowUpRight
                className="h-6 w-6 shrink-0 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </span>
          </a>

          <div className="mt-3 flex flex-wrap gap-3">
            <button type="button" onClick={copyEmail} className="btn btn-secondary">
              {copied ? <Check className="h-4 w-4 text-accent" strokeWidth={2} /> : <Copy className="h-4 w-4" strokeWidth={1.75} />}
              <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
            </button>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a href={personalInfo.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              <Instagram className="h-4 w-4" />
              Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
