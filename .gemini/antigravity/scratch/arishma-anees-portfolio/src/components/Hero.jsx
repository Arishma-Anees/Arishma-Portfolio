import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, ChevronDown, Code2, Sparkles } from 'lucide-react';
import HeroCanvas3D from './HeroCanvas3D';
import { HERO_DATA, SITE_CONFIG } from '../data/portfolioData';
import './Hero.css';

export default function Hero({ theme }) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_DATA.roles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="hero-section bg-grid-pattern">
      <div className="hero-bg-gradient" aria-hidden="true" />

      <div className="container hero-grid">
        {/* Left Content */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="status-pill"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.45 }}
          >
            <span className="status-dot" aria-hidden="true" />
            <span>{HERO_DATA.status}</span>
          </motion.div>

          <h1 className="hero-heading">
            Hi, I&apos;m <span className="gradient-text">Arishma Anees.</span>
          </h1>

          <div className="hero-subtitle-wrap" aria-label="Roles">
            <p className="hero-subtitle-static">
              {HERO_DATA.roles.map((role, idx) => (
                <span key={role} className="role-segment">
                  <span className={idx === roleIndex ? 'role-active' : 'role-muted'}>
                    {role}
                  </span>
                  {idx < HERO_DATA.roles.length - 1 && (
                    <span className="role-divider" aria-hidden="true">
                      |
                    </span>
                  )}
                </span>
              ))}
            </p>
          </div>

          <p className="hero-supporting">{HERO_DATA.supportingText}</p>

          <div className="hero-cta-group">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => scrollToSection('projects')}
            >
              <span>Explore My Work</span>
              <ArrowRight size={17} />
            </button>

            <a
              href={SITE_CONFIG.resumePath}
              download={SITE_CONFIG.resumeFilename}
              className="btn btn-secondary"
            >
              <Download size={17} />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => scrollToSection('contact')}
            >
              <Mail size={17} />
              <span>Contact Me</span>
            </button>
          </div>
        </motion.div>

        {/* Right 3D Visual */}
        <motion.div
          className="hero-visual-col"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-3d-frame">
            <div className="hero-3d-glow" aria-hidden="true" />
            <HeroCanvas3D theme={theme} />

            {/* Floating decorative glass badges */}
            <motion.div
              className="floating-badge badge-top"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Code2 size={16} className="badge-icon" />
              <div>
                <span className="badge-title">Full Stack</span>
                <span className="badge-sub">React • Node • PHP</span>
              </div>
            </motion.div>

            <motion.div
              className="floating-badge badge-bottom"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Sparkles size={16} className="badge-icon-lavender" />
              <div>
                <span className="badge-title">UI &amp; 3D Craft</span>
                <span className="badge-sub">Interactive Experiences</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll-down indicator */}
      <button
        type="button"
        className="scroll-indicator"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to About section"
      >
        <span className="scroll-mouse" aria-hidden="true">
          <span className="scroll-wheel" />
        </span>
        <span className="scroll-label">Scroll</span>
        <ChevronDown size={14} className="scroll-arrow" />
      </button>
    </section>
  );
}
