import React from 'react';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="py-20 border-b border-[var(--border-subtle)] relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">

        {/* Section Header */}
        <Reveal className="space-y-1">
          <h2 className="text-xs font-mono uppercase tracking-widest text-accent font-semibold">
            Background
          </h2>
          <p className="text-2xl sm:text-3xl font-bold text-[var(--text-app)] tracking-tight">
            About Me
          </p>
        </Reveal>

        {/* Narrative */}
        <Reveal stagger className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-10 text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
          <p>
            I'm a full stack developer based in Jakarta, currently at <strong className="text-[var(--text-app)] font-semibold">HIGO</strong>. I like owning a feature end to end, from talking to the people who need it to keeping it running in production, and I'm comfortable being the only engineer on a project when that's what it takes.
          </p>
          <p>
            Over the past two years I've worked in <strong className="text-[var(--text-app)] font-semibold">ad-tech and healthcare</strong>. At HIGO I look after a Wi-Fi captive portal with up to a million monthly sessions, integrate payment gateways, and build offline-first apps for recycling machines. Before that, as the sole developer at a cardiac hospital, I worked closely with staff to turn their daily paperwork into tools, like cutting BPJS claim preparation from days to overnight.
          </p>
        </Reveal>

      </div>
    </section>
  );
}
