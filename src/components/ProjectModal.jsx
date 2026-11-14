import { ArrowUpRight, X } from 'lucide-react';
import Modal from './Modal';
import ScreenshotFrame from './ScreenshotFrame';
import { Chip } from './ui';

export default function ProjectModal({ project, onClose }) {
  const titleId = `project-${project.id}-title`;

  return (
    <Modal onClose={onClose} labelledBy={titleId} className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden">
      <div className="flex items-start justify-between gap-4 border-b border-rule px-5 py-4 sm:px-7">
        <div>
          <p className="text-sm text-muted">
            {project.client}, {project.year}
          </p>
          <h2 id={titleId} className="text-xl font-semibold">
            {project.title}
          </h2>
        </div>
        <button type="button" onClick={onClose} className="icon-btn -mr-2 shrink-0" aria-label="Close project details" data-autofocus>
          <X className="h-5 w-5" strokeWidth={1.75} />
        </button>
      </div>

      <div className="overflow-y-auto px-5 pb-8 pt-5 sm:px-7">
        {project.image && (
          <ScreenshotFrame
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            ratio={project.wide ? 'aspect-[2/1]' : 'aspect-[16/10]'}
          />
        )}

        <p className="mt-7 text-lg font-medium">{project.overview}</p>
        <p className="mt-4 text-muted">{project.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <Chip key={tech}>{tech}</Chip>
          ))}
        </div>

        <div className="mt-7 border-t border-rule pt-6">
          {project.link ? (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Visit live site
              <ArrowUpRight className="nudge h-4 w-4" strokeWidth={1.75} />
            </a>
          ) : (
            <p className="text-sm text-muted">Internal system, no public link.</p>
          )}
        </div>
      </div>
    </Modal>
  );
}
