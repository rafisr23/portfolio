import React, { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CVModal from './components/CVModal';
import BackgroundOrnaments from './components/BackgroundOrnaments';

export default function App() {
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved : 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const openCV = () => setIsCVModalOpen(true);
  const closeCV = () => setIsCVModalOpen(false);

  return (
    <div className="relative isolate min-h-screen bg-[var(--bg-app)] text-[var(--text-app)] transition-colors duration-300">
      <BackgroundOrnaments />
      <Navbar onOpenCV={openCV} theme={theme} onToggleTheme={toggleTheme} />
      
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

      <CVModal isOpen={isCVModalOpen} onClose={closeCV} />
      
      <Analytics />
    </div>
  );
}
