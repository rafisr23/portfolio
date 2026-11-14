import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from './ui';

const NUMBER = /\d[\d,]*(?:\.\d+)?/g;
const DURATION = 1400;

function format(match, progress) {
  const decimals = match.includes('.') ? match.split('.')[1].length : 0;
  const target = Number(match.replace(/,/g, ''));
  const current = target * progress;
  if (decimals) return current.toFixed(decimals);
  const rounded = Math.round(current);
  return match.includes(',') ? rounded.toLocaleString('en-US') : String(rounded);
}

// Shows a figure such as "800K+" or "150–250", counting its digits up the first time it scrolls into view.
export default function Figure({ value }) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(() => (prefersReducedMotion() ? 1 : 0));

  useEffect(() => {
    if (progress === 1 || !('IntersectionObserver' in window)) {
      setProgress(1);
      return undefined;
    }

    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / DURATION);
          setProgress(1 - Math.pow(1 - t, 3));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );

    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // Runs once; progress only matters for the reduced-motion shortcut above.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <span ref={ref} className="whitespace-nowrap">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{value.replace(NUMBER, (match) => format(match, progress))}</span>
    </span>
  );
}
