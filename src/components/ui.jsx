export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Matches figures such as 800K–1M+, 4,000–6,000, 100%, 2–3 or 3.86.
const FIGURE = /(\d[\d,]*(?:\.\d+)?[KM]?(?:[–-]\d[\d,]*(?:\.\d+)?[KM]?)?\+?%?)/g;

const YEAR = /^(19|20)\d{2}$/;

// Colours the numbers in a CV bullet so the results can be skimmed. Plain years are left alone.
export function emphasizeNumbers(text) {
  return text.split(FIGURE).map((part, index) =>
    index % 2 === 1 && !YEAR.test(part) ? (
      <strong key={index} className="font-semibold text-accent">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

export function Bullets({ items, className = '' }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-[0.68em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
          <span>{emphasizeNumbers(item)}</span>
        </li>
      ))}
    </ul>
  );
}

export function Chip({ children, strong = false, reveal = false, delay = 0 }) {
  return (
    <span
      className={`chip ${strong ? 'chip-strong' : ''}`}
      {...(reveal ? { 'data-reveal': 'chip', style: { '--delay': `${delay}ms` } } : {})}
    >
      {children}
    </span>
  );
}
