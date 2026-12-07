import React, { useEffect, useRef, useState } from 'react';

// Fades its content up once it scrolls into view.
// With `stagger`, the element itself stays put and its direct children animate one after another.
export default function Reveal({ as: Tag = 'div', stagger = false, className = '', children }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const base = stagger ? 'reveal-stagger' : 'reveal';
  return (
    <Tag ref={ref} className={`${base} ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </Tag>
  );
}
