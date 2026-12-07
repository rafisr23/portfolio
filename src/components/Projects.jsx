import { useState } from 'react';
import { ArrowUpRight, Images } from 'lucide-react';
import Section from './Section';
import ProjectModal, { getGallery } from './ProjectModal';
import ScreenshotFrame from './ScreenshotFrame';
import { Chip } from './ui';
import { curatedProjects } from '../data/portfolioData';

// One glass card per project. The first project is the wide featured card; the rest form a 2-column grid.
// The "View details" button is stretched over the whole card, so the card is one click target
// while keyboard users still land on a real button.
function ProjectCard({ project, featured, delay, onOpen }) {
  const screenCount = getGallery(project)?.screens.length ?? 0;

  return (
    <article
      className={`glass group relative flex flex-col rounded-[1.25rem] p-3 transition-colors duration-300 hover:border-accent sm:p-4 ${
        featured ? 'md:col-span-2 lg:grid lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-center lg:gap-6' : ''
      }`}
      data-reveal
      style={{ '--delay': `${delay}ms` }}
    >
      <div className="relative">
        <ScreenshotFrame src={project.image} alt="" inset="md" radius="rounded-xl" />
        {screenCount > 0 && (
          <span className="glass pointer-events-none absolute left-3 top-3 z-[1] inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium">
            <Images className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            {screenCount} screens
          </span>
        )}
      </div>

      <div className={`flex flex-1 flex-col px-2 pb-2 pt-6 sm:px-3 ${featured ? 'lg:py-4 lg:pr-6' : ''}`}>
        <p className="text-sm text-muted">
          {project.client}, {project.year}
        </p>
        <h3 className={`mt-2 font-semibold ${featured ? 'text-2xl sm:text-[2rem] sm:leading-tight' : 'text-xl'}`}>
          {project.title}
        </h3>
        <p className={`mt-3 text-muted ${featured ? '' : 'line-clamp-3'}`}>{project.overview}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <Chip key={tech}>{tech}</Chip>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-7">
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className="btn btn-primary after:absolute after:inset-0 after:rounded-[1.25rem] after:content-['']"
          >
            View details
          </button>
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-secondary relative z-10">
              Live site
              <ArrowUpRight className="nudge h-4 w-4" strokeWidth={1.75} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

const glows = (
  <>
    <span className="glow right-[-12%] top-[12%] h-[30rem] w-[30rem] bg-accent opacity-[0.18]" />
    <span className="glow bottom-[5%] left-[-10%] h-96 w-96 bg-accent opacity-[0.14]" style={{ animationDelay: '-12s' }} />
  </>
);

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <Section id="projects" title="Projects" intro="Selected systems I built or maintain at HIGO." tone="deep" decor={glows}>
      <div className="grid gap-5 md:grid-cols-2 md:gap-6">
        {curatedProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            featured={index === 0}
            delay={index === 0 ? 0 : ((index - 1) % 2) * 120}
            onOpen={() => setSelected(project)}
          />
        ))}
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </Section>
  );
}
