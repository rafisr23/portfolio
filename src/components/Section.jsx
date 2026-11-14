const TONES = { paper: '', tint: 'tone-tint', deep: 'tone-deep' };

// A page section with a large heading. `tone` switches the band colour (paper, tint or deep petrol);
// `decor` renders behind the content (e.g. glow fields for glass elements to blur).
export default function Section({ id, title, intro, tone = 'paper', aside, decor, children }) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={`relative isolate scroll-mt-16 overflow-hidden py-20 md:py-28 ${TONES[tone]}`}
    >
      {decor && (
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          {decor}
        </div>
      )}
      <div className="page">
        <header className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16" data-reveal>
          <div className="max-w-3xl">
            <h2 id={titleId} className="text-h2 font-semibold">
              {title}
            </h2>
            {intro && <p className="mt-4 max-w-[56ch] text-lg text-muted">{intro}</p>}
          </div>
          {aside}
        </header>
        {children}
      </div>
    </section>
  );
}
