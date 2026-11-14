import { useEffect, useRef, useState } from 'react';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const NAV_LINKS = [
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Experience', id: 'experience' },
  { name: 'Projects', id: 'projects' },
  { name: 'Education', id: 'education' },
  { name: 'Contact', id: 'contact' },
];

// Tracks which section sits in the middle band of the viewport.
function useActiveSection() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function Navbar({ theme, onToggleTheme, onOpenCV }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const progressRef = useRef(null);
  const active = useActiveSection();

  useEffect(() => {
    let frame = null;
    const update = () => {
      frame = null;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
      setIsScrolled(window.scrollY > 8);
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
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const onKeyDown = (event) => event.key === 'Escape' && setIsMenuOpen(false);
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isMenuOpen]);

  const isDark = theme === 'dark';
  const ThemeIcon = isDark ? Sun : Moon;
  const themeLabel = isDark ? 'Switch to light theme' : 'Switch to dark theme';
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`nav-glass sticky top-0 z-40 border-b transition-colors duration-300 ${
        isScrolled || isMenuOpen ? 'border-rule' : 'border-transparent'
      }`}
    >
      <div className="page flex h-16 items-center justify-between gap-6">
        <a href="#top" className="text-lg font-semibold tracking-tight">
          {personalInfo.shortName}
        </a>

        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex items-center gap-1 text-sm">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative rounded-full px-3.5 py-2 transition-colors ${
                      isActive ? 'bg-accent-soft font-medium text-accent' : 'nav-link hover:text-ink'
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <button type="button" onClick={onToggleTheme} className="icon-btn" aria-label={themeLabel} title={themeLabel}>
            <ThemeIcon className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </button>
          <button type="button" onClick={onOpenCV} className="btn btn-primary ml-1 hidden py-2 sm:inline-flex">
            <FileText className="h-4 w-4" strokeWidth={1.75} />
            View CV
          </button>
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="icon-btn lg:hidden"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" strokeWidth={1.75} /> : <Menu className="h-5 w-5" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* Reading progress */}
      <div ref={progressRef} className="absolute inset-x-0 bottom-[-1px] h-0.5 origin-left scale-x-0 bg-accent" aria-hidden="true" />

      {isMenuOpen && (
        <nav id="mobile-menu" aria-label="Sections" className="border-t border-rule lg:hidden">
          <ul className="page grid grid-cols-2 gap-x-4 py-3">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={closeMenu}
                  className={`block py-2.5 ${active === link.id ? 'font-medium text-accent' : 'text-muted hover:text-ink'}`}
                >
                  {link.name}
                </a>
              </li>
            ))}
            <li className="col-span-2 pb-2 pt-3 sm:hidden">
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  onOpenCV();
                }}
                className="btn btn-primary w-full"
              >
                <FileText className="h-4 w-4" strokeWidth={1.75} />
                View CV
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
