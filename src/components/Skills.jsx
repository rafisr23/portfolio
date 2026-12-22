import { skills } from '../data/portfolioData';
import TechTag from './TechTag';
import Reveal from './Reveal';

const categoryDotColor = {
  'Programming Languages': 'bg-amber-500 dark:bg-amber-400',
  'Spoken Languages': 'bg-indigo-500',
  Backend: 'bg-brand-sage',
  Frontend: 'bg-sky-500 dark:bg-sky-400',
  'Databases & Caching': 'bg-rose-500 dark:bg-rose-400',
  'DevOps & Tools': 'bg-brand-teal',
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 border-b border-[var(--border-subtle)] relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">

        {/* Section Title */}
        <Reveal className="space-y-1 mb-10">
          <h2 className="text-xs font-mono uppercase tracking-widest text-accent font-semibold">
            Competencies
          </h2>
          <p className="text-2xl sm:text-3xl font-bold text-[var(--text-app)] tracking-tight">
            Skills & Technical Toolkit
          </p>
        </Reveal>

        {/* Grouped Skills */}
        <Reveal className="minimal-card p-6 rounded-xl">
          <div className="divide-y divide-[var(--border-subtle)]">
            {skills.hardSkills.map((group) => (
              <div
                key={group.category}
                className="grid grid-cols-1 sm:grid-cols-[12rem_1fr] gap-2 sm:gap-4 items-start py-3 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-2 sm:pt-1.5">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ring-1 ring-black/10 dark:ring-white/25 ${categoryDotColor[group.category] ?? 'bg-[var(--text-muted)]'}`}
                  ></span>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                    {group.category}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <TechTag key={item} name={item} className="font-medium" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>

      </div>
    </section>
  );
}
