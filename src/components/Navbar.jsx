import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, Sun, Moon } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const brandPhrases = [
  personalInfo.name,
  personalInfo.title,
  'Software Engineer',
  'A Human Being',
];

function TypewriterBrand() {
  const [text, setText] = useState('');

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;

    function start() {
      clearTimeout(timer);
      if (motion.matches) {
        setText(personalInfo.name);
        return;
      }

      let index = 0;
      let length = 0;
      let deleting = false;

      function tick() {
        const phrase = brandPhrases[index];
        length += deleting ? -1 : 1;
        setText(phrase.slice(0, length));

        let delay = deleting ? 42 : 85;
        if (length === phrase.length) {
          deleting = true;
          delay = 2000;
        } else if (length === 0) {
          deleting = false;
          index = (index + 1) % brandPhrases.length;
          delay = 300;
        }
        timer = setTimeout(tick, delay);
      }

      tick();
    }

    start();
    motion.addEventListener('change', start);
    return () => {
      clearTimeout(timer);
      motion.removeEventListener('change', start);
    };
  }, []);

  return (
    <span aria-hidden="true" className="inline-grid whitespace-nowrap font-mono text-[clamp(11px,3.4vw,16px)] font-bold text-[var(--text-app)]">
      {/* Reserve the widest label so typing never shifts the menu. */}
      {brandPhrases.map((phrase) => (
        <span key={phrase} className="invisible col-start-1 row-start-1 pr-1">{phrase}</span>
      ))}
      <span className="col-start-1 row-start-1">
        {text}<span className="ml-0.5 inline-block h-[1em] w-0.5 translate-y-[0.15em] bg-accent animate-pulse motion-reduce:hidden" />
      </span>
    </span>
  );
}

export default function Navbar({ onOpenCV, theme, onToggleTheme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled || mobileMenuOpen
          ? 'nav-glass border-b border-[var(--nav-border)]'
          : 'bg-transparent'
      } ${isScrolled ? 'py-3.5' : 'py-5'}`}
    >
      <div className="max-w-6xl mx-auto px-3 min-[375px]:px-5 sm:px-8 flex items-center justify-between">
        
        {/* Brand */}
        <a href="#top" aria-label={personalInfo.name} className="flex items-center gap-1.5 sm:gap-2.5 font-semibold tracking-tight hover:opacity-80 transition-opacity">
          <span className="w-2 h-2 rounded-full bg-brand-sage inline-block"></span>
          <TypewriterBrand />
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-app)] transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:bg-accent after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 motion-reduce:after:transition-none"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA & Theme Switcher */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Theme Toggle Button */}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg btn-secondary text-xs flex items-center justify-center cursor-pointer transition-colors"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-brand-cream" />
            ) : (
              <Moon className="w-4 h-4 text-brand-navy" />
            )}
          </button>

          <button
            onClick={onOpenCV}
            className="btn-secondary px-3.5 py-1.5 rounded-lg text-xs flex items-center gap-1.5 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            <span>Curriculum Vitae</span>
          </button>
          
          <a
            href="#contact"
            className="btn-primary px-3.5 py-1.5 rounded-lg text-xs flex items-center gap-1 cursor-pointer"
          >
            <span>Get in Touch</span>
          </a>
        </div>

        {/* Mobile Menu & Theme Trigger */}
        <div className="flex lg:hidden items-center gap-1 min-[375px]:gap-2">
          <button
            onClick={onToggleTheme}
            className="p-1.5 rounded-lg btn-secondary text-xs flex items-center justify-center"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-brand-cream" />
            ) : (
              <Moon className="w-4 h-4 text-brand-navy" />
            )}
          </button>

          <button
            onClick={onOpenCV}
            className="px-2.5 py-1.5 rounded-lg btn-secondary text-xs flex items-center gap-1"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CV</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-app)] focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[var(--nav-bg)] border-t border-[var(--border-subtle)] mt-3 px-6 py-5 space-y-3">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-app)] py-1.5"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-[var(--border-subtle)] flex gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCV();
              }}
              className="flex-1 py-2 text-xs font-medium text-center rounded-lg btn-secondary"
            >
              View Full CV
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 py-2 text-xs font-semibold text-center rounded-lg btn-primary"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
