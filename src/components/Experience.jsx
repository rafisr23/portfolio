import { useEffect, useRef } from 'react';
import { FileText, MapPin } from 'lucide-react';
import Section from './Section';
import { Chip, emphasizeNumbers, prefersReducedMotion } from './ui';
import { curatedExperience } from '../data/portfolioData';

// Fills the timeline line as the reader scrolls past it (sets --progress from 0 to 1).
function useTimelineProgress(ref) {
  useEffect(() => {
    const el = ref.current;
    if (prefersReducedMotion()) {
      el.style.setProperty('--progress', 1);
      return undefined;
    }

    let frame = null;
    const update = () => {
      frame = null;
      const rect = el.getBoundingClientRect();
      const progress = (window.innerHeight * 0.6 - rect.top) / rect.height;
      el.style.setProperty('--progress', Math.min(1, Math.max(0, progress)));
    };
    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [ref]);
}

export default function Experience({ onOpenCV }) {
  const timelineRef = useRef(null);
  useTimelineProgress(timelineRef);

  return (
    <Section
      id="experience"
      title="Work experience"
      intro="2+ years across ad-tech, healthcare, and campus systems."
      aside={
        <button type="button" onClick={onOpenCV} className="btn btn-secondary">
          <FileText className="h-4 w-4" strokeWidth={1.75} />
          View CV
        </button>
      }
    >
      <div ref={timelineRef} className="relative">
        <div className="absolute bottom-6 left-[11px] top-6 w-0.5 rounded-full bg-rule" aria-hidden="true" />
        <div className="tl-fill absolute bottom-6 left-[11px] top-6 w-0.5 rounded-full bg-accent" aria-hidden="true" />

        <ol className="space-y-6 md:space-y-8">
          {curatedExperience.map((job) => {
            const isCurrent = job.period.includes('Present');
            return (
              <li key={`${job.company}-${job.period}`} className="relative pl-10 md:pl-14" data-reveal>
                <span className={`tl-node ${isCurrent ? 'tl-node-current' : ''}`} aria-hidden="true" />
                <article className="card grid gap-6 p-6 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-10 md:p-8">
                  <div>
                    <p
                      className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${
                        isCurrent ? 'bg-spark-soft text-ink' : 'bg-accent-soft text-accent'
                      }`}
                    >
                      {job.period}
                    </p>
                    <h3 className="mt-4 text-xl font-semibold">{job.company}</h3>
                    <p className="mt-1">{job.role}</p>
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
                      <MapPin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      {job.location}
                    </p>
                  </div>
                  <div>
                    <p className="max-w-[68ch] text-lg leading-relaxed">{emphasizeNumbers(job.summary)}</p>
                    <div className="mt-6 flex flex-wrap gap-2 border-t border-rule pt-5">
                      {job.skills.map((skill) => (
                        <Chip key={skill}>{skill}</Chip>
                      ))}
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
