import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CVModal from './components/CVModal';
import { prefersReducedMotion } from './components/ui';

const THEME_COLORS = { light: '#F4F6F5', dark: '#0E1517' };

// Reveals every [data-reveal] element the first time it scrolls into view.
function useScrollReveal() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const items = document.querySelectorAll('[data-reveal]');

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }

    root.classList.add('motion-ready');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    items.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.classList.remove('motion-ready');
    };
  }, []);
}

export default function App() {
  const [isCVOpen, setIsCVOpen] = useState(false);
  // index.html applies a saved theme before paint; read it back from there. Light is the default.
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  );

  useScrollReveal();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage can be blocked; the toggle still works for this visit.
    }
  };

  const openCV = useCallback(() => setIsCVOpen(true), []);
  const closeCV = useCallback(() => setIsCVOpen(false), []);

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-paper focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} onOpenCV={openCV} />

      <main>
        <Hero onOpenCV={openCV} />
        <About />
        <Skills />
        <Experience onOpenCV={openCV} />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />

      {isCVOpen && <CVModal onClose={closeCV} />}
    </>
  );
}
