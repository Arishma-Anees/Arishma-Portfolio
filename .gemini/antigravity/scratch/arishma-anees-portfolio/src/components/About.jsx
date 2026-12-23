import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { User, GraduationCap, Award, Code, Compass, Download } from 'lucide-react';
import { ABOUT_DATA, SITE_CONFIG } from '../data/portfolioData';
import './About.css';

function AnimatedCounter({ target, suffix }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = null;
    if (reduced) {
      rafId = requestAnimationFrame(() => setCount(target));
      return () => cancelAnimationFrame(rafId);
    }

    const duration = 1100;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  return (
    <span ref={ref} className="stat-number gradient-text">
      {count}
      {suffix}
    </span>
  );
}

const DETAIL_ICONS = [User, GraduationCap, Award, Code, Code, Compass];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">01 // Introduction</span>
          <h2 className="section-title">{ABOUT_DATA.heading}</h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-story glass-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            <div className="about-monogram-header">
              <div className="about-avatar" aria-hidden="true">
                <span>{SITE_CONFIG.initials}</span>
              </div>
              <div>
                <h3 className="about-name">{SITE_CONFIG.name}</h3>
                <p className="about-role">Aspiring Full Stack Developer</p>
              </div>
            </div>

            <p className="about-intro-text">{ABOUT_DATA.introduction}</p>

            <div className="diploma-progress-box">
              <div className="diploma-progress-head">
                <span>Software Engineering Diploma Progress</span>
                <span className="font-mono diploma-progress-val">2 / 3 Years</span>
              </div>
              <div
                className="diploma-progress-track"
                role="progressbar"
                aria-valuenow={2}
                aria-valuemin={0}
                aria-valuemax={3}
                aria-label="Diploma Progress: 2 Years Completed out of 3 Years"
              >
                <motion.div
                  className="diploma-progress-fill"
                  initial={{ width: 0 }}
                  whileInView={{ width: '66.67%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                />
              </div>
            </div>

            <div className="about-actions">
              <a
                href={SITE_CONFIG.resumePath}
                download={SITE_CONFIG.resumeFilename}
                className="btn btn-primary"
              >
                <Download size={17} />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            className="about-details-card glass-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.16 }}
          >
            <h3 className="details-card-title">Profile Overview</h3>
            <dl className="profile-list">
              {ABOUT_DATA.profileDetails.map((item, idx) => {
                const Icon = DETAIL_ICONS[idx % DETAIL_ICONS.length];
                return (
                  <div key={item.label} className="profile-row">
                    <dt className="profile-label">
                      <Icon size={15} className="profile-icon" aria-hidden="true" />
                      <span>{item.label}</span>
                    </dt>
                    <dd className="profile-value">{item.value}</dd>
                  </div>
                );
              })}
            </dl>
          </motion.div>
        </div>

        {/* Animated Stats */}
        <div className="about-stats-grid">
          {ABOUT_DATA.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              className="stat-card glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              <p className="stat-label">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
