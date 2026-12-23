import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import MouseGlow from './components/MouseGlow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Specialities from './components/Specialities';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('arishma-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage access issues
  }
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#F7F9FF' : '#0B1020');
    }
    try {
      localStorage.setItem('arishma-theme', theme);
    } catch {
      // ignore storage access issues
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <MouseGlow />
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero theme={theme} />
        <About />
        <Education />
        <Projects />
        <Skills />
        <Specialities />
        <Journey />
        <Contact />
      </main>

      <Footer />
    </MotionConfig>
  );
}
