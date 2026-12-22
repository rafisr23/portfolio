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
            I like finding the extra steps people go through every day and building software that makes those steps unnecessary. At <strong className="text-[var(--text-app)] font-semibold">HIGO</strong> in Jakarta, I help maintain a Wi-Fi portal that handles 800K+ sessions a month. After buying a voucher, customers used to disconnect, reconnect, and enter a code. I built a shortcut that lets them get online with one click from the confirmation page or email.
          </p>
          <p>
            At <strong className="text-[var(--text-app)] font-semibold">Paramarta Cardiovascular Hospital</strong>, I worked with staff to simplify how they prepared 150–250 BPJS claims each day. I built a tool that combined medical records and prescriptions into one PDF per claim, cutting turnaround from 2–3 days to the same day or the next. Staff feedback also led me to build a repeat-prescription feature that let returning patients skip registration and cut the time from arrival to medication pickup by 60%.
          </p>
        </Reveal>

      </div>
    </section>
  );
}
