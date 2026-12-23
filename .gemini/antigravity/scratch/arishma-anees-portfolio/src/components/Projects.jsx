import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Clock } from 'lucide-react';
import { GitHubIcon } from './Icons';
import { PROJECTS_DATA } from '../data/portfolioData';
import ProjectMockup from './ProjectMockup';
import './Projects.css';

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.transform = `perspective(1000px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = '';
    }
  };

  const isFeatured = project.layout === 'featured';
  const isWide = project.layout === 'wide';

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`project-card glass-card ${isFeatured ? 'project-featured' : ''} ${isWide ? 'project-wide' : ''}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
    >
      <div className="project-visual">
        <ProjectMockup type={project.mockupType} />
        <span className="project-number font-mono">PROJECT {project.number}</span>
      </div>

      <div className="project-body">
        <div className="project-meta-top">
          <span className="project-category">{project.category}</span>
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-desc">{project.description}</p>

        <div className="project-tech-list" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-pill">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-actions">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <span>View Project</span>
              <ExternalLink size={15} />
            </a>
          ) : (
            <span className="btn-coming-soon" title="Live preview link can be configured in portfolioData.js">
              <Clock size={14} />
              <span>Coming Soon</span>
            </span>
          )}

          {project.codeUrl ? (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <GitHubIcon size={15} />
              <span>View Code</span>
            </a>
          ) : (
            <button
              type="button"
              className="btn btn-ghost btn-sm btn-disabled-code"
              disabled
              title="Repository link not yet configured"
            >
              <GitHubIcon size={15} />
              <span>Code Private / Soon</span>
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">03 // Selected Work</span>
          <h2 className="section-title">Things I&apos;ve Built</h2>
          <p className="section-subtitle">
            A curated collection of full-stack web applications, e-commerce storefronts, and management systems.
          </p>
        </motion.div>

        <div className="projects-bento-grid">
          {PROJECTS_DATA.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
