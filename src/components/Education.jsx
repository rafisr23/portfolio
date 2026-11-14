import { ArrowUpRight, BookOpen, GraduationCap, Trophy, Users } from 'lucide-react';
import Section from './Section';
import Figure from './Figure';
import { Bullets, Chip } from './ui';
import { educationAndLeadership } from '../data/portfolioData';

export default function Education() {
  const { education, leadership, research } = educationAndLeadership;

  return (
    <Section id="education" title="Education">
      <div className="grid gap-5 lg:grid-cols-2">
        <article className="card flex flex-col p-7 md:p-9" data-reveal>
          <div className="flex items-start justify-between gap-6">
            <div>
              <GraduationCap className="h-6 w-6 text-accent" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="mt-5 text-xl font-semibold">{education.institution}</h3>
              <p className="mt-1">{education.degree}</p>
              <p className="mt-1 text-sm text-muted">{education.period}</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-figure font-semibold text-accent">
                <Figure value={education.gpa} />
              </p>
              <p className="mt-2 text-sm text-muted">
                GPA out of {education.gpaScale}
                <br />
                {education.honor}
              </p>
            </div>
          </div>
          <Bullets items={education.highlights} className="mt-7 border-t border-rule pt-6" />
        </article>

        <article className="card flex flex-col p-7 md:p-9" data-reveal style={{ '--delay': '120ms' }}>
          <Users className="h-6 w-6 text-accent" strokeWidth={1.75} aria-hidden="true" />
          <h3 className="mt-5 text-xl font-semibold">{leadership.org}</h3>
          <p className="mt-1">{leadership.role}</p>
          <p className="mt-1 text-sm text-muted">{leadership.period}</p>
          <p className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-spark-soft px-3.5 py-1.5 text-sm font-medium">
            <Trophy className="h-4 w-4 text-ink" strokeWidth={1.75} aria-hidden="true" />
            {leadership.award}
          </p>
          <Bullets items={leadership.highlights} className="mt-7 border-t border-rule pt-6" />
        </article>

        <article className="tone-deep grid gap-8 rounded-[1.25rem] p-7 md:p-10 lg:col-span-2 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end" data-reveal>
          <div>
            <div className="flex items-center gap-3 text-sm text-muted">
              <BookOpen className="h-5 w-5 text-spark" strokeWidth={1.75} aria-hidden="true" />
              Published thesis research, {research.year}
            </div>
            <h3 className="mt-5 max-w-[40ch] text-xl font-semibold sm:text-2xl">{research.title}</h3>
            <p className="mt-4 max-w-[68ch] text-muted">{research.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Chip strong>{research.accreditation} accredited</Chip>
              <Chip>{research.journal}</Chip>
              <Chip>{research.volume}</Chip>
            </div>
          </div>
          <a href={research.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-fit">
            Read the article
            <ArrowUpRight className="nudge h-4 w-4" strokeWidth={1.75} />
          </a>
        </article>
      </div>
    </Section>
  );
}
