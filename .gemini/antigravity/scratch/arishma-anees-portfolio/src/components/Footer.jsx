import { ArrowUp, Mail, Download } from 'lucide-react';
import { GitHubIcon } from './Icons';
import { SITE_CONFIG } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="site-footer">
      <div className="footer-gradient-line" aria-hidden="true" />

      <div className="container footer-grid">
        {/* Column 1 */}
        <div className="footer-brand-col">
          <div className="footer-brand-head">
            <span className="brand-monogram" aria-hidden="true">
              {SITE_CONFIG.initials}
            </span>
            <span className="footer-brand-title">ARISHMA ANEES</span>
          </div>
          <p className="footer-tagline">
            Building digital experiences with creativity and code.
          </p>
        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <h3 className="footer-col-title">QUICK LINKS</h3>
          <ul className="footer-links">
            <li><a href="#home" onClick={(e) => scrollToSection(e, 'home')}>Home</a></li>
            <li><a href="#about" onClick={(e) => scrollToSection(e, 'about')}>About</a></li>
            <li><a href="#education" onClick={(e) => scrollToSection(e, 'education')}>Education</a></li>
            <li><a href="#skills" onClick={(e) => scrollToSection(e, 'skills')}>Skills</a></li>
            <li><a href="#projects" onClick={(e) => scrollToSection(e, 'projects')}>Projects</a></li>
            <li><a href="#contact" onClick={(e) => scrollToSection(e, 'contact')}>Contact</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <h3 className="footer-col-title">EXPLORE</h3>
          <ul className="footer-links">
            <li><a href="#projects" onClick={(e) => scrollToSection(e, 'projects')}>My Projects</a></li>
            <li><a href="#skills" onClick={(e) => scrollToSection(e, 'skills')}>My Tech Stack</a></li>
            <li>
              <a
                href={SITE_CONFIG.resumePath}
                download={SITE_CONFIG.resumeFilename}
                className="footer-resume-link"
              >
                <Download size={14} />
                <span>My Resume</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4 */}
        <div className="footer-col">
          <h3 className="footer-col-title">CONNECT</h3>
          <ul className="footer-links">
            <li>
              <a href={`mailto:${SITE_CONFIG.email}`}>
                <Mail size={14} />
                <span>Email</span>
              </a>
            </li>
            <li>
              <a href={SITE_CONFIG.githubUrl} target="_blank" rel="noopener noreferrer">
                <GitHubIcon size={14} />
                <span>GitHub</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p className="footer-copy">© 2026 Arishma Anees. All Rights Reserved.</p>

        <div className="footer-bottom-actions">
          <div className="footer-socials">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              aria-label="Email Arishma Anees"
              className="social-icon-btn"
            >
              <Mail size={16} />
            </a>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Arishma Anees on GitHub"
              className="social-icon-btn"
            >
              <GitHubIcon size={16} />
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="back-to-top-btn"
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
