import { Cpu, Layers } from 'lucide-react';
import { skills } from '../data/portfolioData';

export default function Skills() {
  const getCategoryColor = (category) => {
    switch (category) {
      case 'Frontend':
        return 'text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/20';
      case 'Backend':
        return 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/20';
      case 'Language':
        return 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'Database':
        return 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'DevOps':
      case 'Architecture':
        return 'text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/20';
      default:
        return 'text-[var(--text-muted)] bg-[var(--tag-bg)] border-[var(--border-subtle)]';
    }
  };

  return (
    <section id="skills" className="py-20 border-b border-[var(--border-subtle)] relative">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        
        {/* Section Title */}
        <div className="space-y-1 mb-10">
          <h2 className="text-xs font-mono uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-semibold">
            Competencies
          </h2>
          <p className="text-xl sm:text-2xl font-bold text-[var(--text-app)] tracking-tight">
            Skills & Technical Toolkit
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Hard Skills */}
          <div className="md:col-span-7 space-y-6">
            <div className="minimal-card p-6 rounded-xl space-y-5">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-500 dark:text-indigo-400">
                    <Cpu className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="text-sm font-semibold text-[var(--text-app)]">
                    Hard Skills & Frameworks
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">Production Ready</span>
              </div>

              {/* Tag Cloud */}
              <div className="flex flex-wrap gap-2">
                {skills.hardSkills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="tag-badge flex items-center gap-1.5 group cursor-default transition-all duration-200"
                  >
                    <span className="font-medium text-[var(--text-app)]">{skill.name}</span>
                    <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded border ${getCategoryColor(skill.category)}`}>
                      {skill.category}
                    </span>
                  </span>
                ))}
              </div>

              <div className="pt-2 text-xs text-[var(--text-muted)] leading-relaxed border-t border-[var(--border-subtle)]">
                Experienced in designing end-to-end full-stack architectures: creating interactive SPAs/SSRs with <strong className="text-[var(--text-app)] font-medium">React & Next.js</strong>, robust backends using <strong className="text-[var(--text-app)] font-medium">Express.js & Laravel</strong>, and normalized relational databases with <strong className="text-[var(--text-app)] font-medium">PostgreSQL & MySQL</strong>.
              </div>
            </div>
          </div>

          {/* Right Column: Soft Skills */}
          <div className="md:col-span-5 space-y-6">
            <div className="minimal-card p-6 rounded-xl space-y-5">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-500 dark:text-sky-400">
                    <Layers className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="text-sm font-semibold text-[var(--text-app)]">
                    Soft Skills & Leadership
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">Mindset</span>
              </div>

              <ul className="space-y-3">
                {skills.softSkills.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-[var(--text-muted)] group">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 mt-1.5 shrink-0"></span>
                    <span className="font-medium text-[var(--text-app)]">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-[var(--border-subtle)] text-[11px] text-[var(--text-muted)] leading-relaxed">
                Demonstrated leadership through orchestrating multi-division student organizations and cross-functional engineering teams.
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
