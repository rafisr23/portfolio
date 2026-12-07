import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import Modal from './Modal';
import Lightbox from './Lightbox';
import ScreenshotFrame from './ScreenshotFrame';
import { Chip } from './ui';
import galleries from '../data/galleries.json';

// { layout: 'grid' | 'masonry', ratio, screens } from `npm run galleries`, or null.
export const getGallery = (project) => (project.gallery ? galleries[project.gallery] ?? null : null);

// Badge text: the screen's name for named screens (dashboard pages), else its step in the flow.
export const screenName = (screen) => screen.label ?? screen.step;

// The project's UI screens. Same-shape screens (a kiosk flow) sit in a uniform grid;
// mixed shapes (dashboard pages) use a masonry layout so nothing gets cropped.
function ScreenGallery({ title, gallery }) {
  const [active, setActive] = useState(null);
  const { layout, ratio, screens } = gallery;
  const isGrid = layout === 'grid';
  const gridCols = ratio < 1 ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section className="mt-10 border-t border-rule pt-8" aria-labelledby="screens-title">
      <div className="flex items-baseline justify-between gap-4">
        <h3 id="screens-title" className="text-lg font-semibold">
          Screens
        </h3>
        <p className="text-sm text-muted">{screens.length} screens</p>
      </div>

      <ul className={`mt-5 ${isGrid ? `grid gap-3 ${gridCols}` : 'gap-4 sm:columns-2'}`}>
        {screens.map((screen, index) => (
          <li key={screen.src} className={isGrid ? '' : 'mb-4 break-inside-avoid'}>
            <button
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Open ${screen.label ?? `step ${screen.step}`}`}
              className="group relative block w-full overflow-hidden rounded-xl border border-rule bg-surface transition-colors duration-300 hover:border-accent"
            >
              <img
                src={screen.thumb}
                alt=""
                loading="lazy"
                width={screen.width}
                height={screen.height}
                className={`shot-img block w-full ${isGrid ? 'object-cover' : 'h-auto object-top'}`}
                style={isGrid ? { aspectRatio: ratio } : undefined}
              />
              {isGrid ? (
                <span className="glass absolute left-2 top-2 rounded-full px-2.5 py-0.5 text-xs font-semibold tabular-nums">
                  {screenName(screen)}
                </span>
              ) : (
                // Dashboard pages are mostly white, so the name sits under the image instead of over it.
                <span className="relative block border-t border-rule bg-paper px-3.5 py-2.5 text-left text-sm font-medium">
                  {screenName(screen)}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>

      {active !== null && (
        <Lightbox
          title={title}
          screens={screens}
          fit={isGrid ? 'screen' : 'width'}
          index={active}
          onIndexChange={setActive}
          onClose={() => setActive(null)}
        />
      )}
    </section>
  );
}

export default function ProjectModal({ project, onClose }) {
  const titleId = `project-${project.id}-title`;
  const gallery = getGallery(project);
  const screens = gallery?.screens ?? [];

  return (
    <Modal
      onClose={onClose}
      labelledBy={titleId}
      className={`flex max-h-[90vh] w-full flex-col overflow-hidden ${screens.length ? 'max-w-5xl' : 'max-w-3xl'}`}
    >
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

        {screens.length > 0 && <ScreenGallery title={project.title} gallery={gallery} />}
      </div>
    </Modal>
  );
}
