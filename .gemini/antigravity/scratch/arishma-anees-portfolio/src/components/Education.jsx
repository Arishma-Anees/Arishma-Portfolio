import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Award } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';
import './Education.css';

const EDU_ICONS = [BookOpen, GraduationCap, Award];

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">02 // Academic Path</span>
          <h2 className="section-title">Education &amp; Training</h2>
          <p className="section-subtitle">
            Combining formal academic foundations with hands-on software engineering training.
          </p>
        </motion.div>

        <div className="timeline-wrapper">
          <div className="timeline-line" aria-hidden="true" />

          {EDUCATION_DATA.map((item, idx) => {
            const Icon = EDU_ICONS[idx % EDU_ICONS.length];
            return (
              <motion.article
                key={item.id}
                className="timeline-item"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.12 }}
              >
                <div className="timeline-marker" aria-hidden="true">
                  <span className="timeline-marker-ring" />
                  <Icon size={17} className="timeline-marker-icon" />
                </div>

                <div className="timeline-card glass-card">
                  <div className="timeline-card-top">
                    <div>
                      <span className="timeline-institution">{item.institution}</span>
                      <h3 className="timeline-program">{item.program}</h3>
                    </div>
                    <span className="timeline-badge">{item.badge}</span>
                  </div>

                  <p className="timeline-status font-mono">{item.status}</p>
                  <p className="timeline-desc">{item.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
