import { motion } from 'framer-motion';
import { Compass, Hammer, Sparkles } from 'lucide-react';
import { JOURNEY_DATA } from '../data/portfolioData';
import './Journey.css';

const PILLAR_ICONS = [Compass, Hammer, Sparkles];

export default function Journey() {
  return (
    <section id="journey" className="section">
      <div className="container">
        <div className="journey-card glass-card">
          <div className="journey-content">
            <span className="section-eyebrow">06 // Mindset</span>
            <h2 className="section-title">{JOURNEY_DATA.heading}</h2>
            <p className="journey-desc">{JOURNEY_DATA.description}</p>

            <div className="journey-pillars">
              {JOURNEY_DATA.pillars.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <motion.div
                    key={pillar.label}
                    className="pillar-item"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.12, duration: 0.45 }}
                  >
                    <div className="pillar-icon" aria-hidden="true">
                      <Icon size={17} />
                    </div>
                    <div>
                      <h3 className="pillar-title">{pillar.label}</h3>
                      <p className="pillar-detail">{pillar.detail}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Animated Growth & Learning Orbital Visual */}
          <div className="journey-visual" aria-hidden="true">
            <div className="orbit-system">
              <div className="orbit-ring orbit-outer">
                <span className="orbit-node node-1">React</span>
                <span className="orbit-node node-2">Node</span>
              </div>
              <div className="orbit-ring orbit-mid">
                <span className="orbit-node node-3">PHP</span>
                <span className="orbit-node node-4">SQL</span>
              </div>
              <div className="orbit-core">
                <span className="orbit-core-label font-mono">GROWTH</span>
                <span className="orbit-core-sub">v∞</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
