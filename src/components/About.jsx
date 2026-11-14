import { Award, Briefcase, GraduationCap, Trophy, Users } from 'lucide-react';
import Section from './Section';
import { Chip } from './ui';
import { personalInfo } from '../data/portfolioData';

const HIGHLIGHT_ICONS = {
  work: Briefcase,
  degree: GraduationCap,
  scholarship: Award,
  award: Trophy,
  leadership: Users,
};

export default function About() {
  return (
    <Section id="about" title="About me" tone="tint">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
        <div data-reveal>
          {personalInfo.about.map((paragraph) => (
            <p key={paragraph} className="text-xl leading-normal sm:text-2xl sm:leading-snug">
              {paragraph}
            </p>
          ))}
          <p className="mt-10 text-sm font-medium text-muted">Core stack</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {personalInfo.coreStack.map((tech, index) => (
              <Chip key={tech} strong reveal delay={200 + index * 40}>
                {tech}
              </Chip>
            ))}
          </div>
        </div>

        <ul className="card divide-y divide-rule px-6 py-2" data-reveal style={{ '--delay': '150ms' }}>
          {personalInfo.highlights.map((item) => {
            const Icon = HIGHLIGHT_ICONS[item.kind] ?? Briefcase;
            return (
              <li key={item.text} className="flex gap-4 py-4">
                <Icon className="mt-1 h-5 w-5 shrink-0 text-accent" strokeWidth={1.75} aria-hidden="true" />
                <span>{item.text}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
