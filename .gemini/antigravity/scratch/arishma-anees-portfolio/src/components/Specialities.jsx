import { motion } from 'framer-motion';
import {
  Smartphone,
  Layout,
  Server,
  Database,
  ShoppingBag,
  Sparkles,
  Layers,
  Cpu,
} from 'lucide-react';
import { SPECIALITIES_DATA } from '../data/portfolioData';
import './Specialities.css';

const ICON_MAP = {
  Smartphone,
  Layout,
  Server,
  Database,
  ShoppingBag,
  Sparkles,
  Layers,
  Cpu,
};

export default function Specialities() {
  return (
    <section id="specialities" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">05 // Core Strengths</span>
          <h2 className="section-title">What I Bring to the Table</h2>
          <p className="section-subtitle">
            End-to-end web development capabilities spanning responsive UI implementation, backend logic, and database architecture.
          </p>
        </motion.div>

        <div className="specialities-grid">
          {SPECIALITIES_DATA.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Sparkles;
            return (
              <motion.div
                key={item.id}
                className="speciality-card glass-card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: (idx % 4) * 0.08 }}
              >
                <div className="speciality-icon" aria-hidden="true">
                  <Icon size={22} />
                </div>
                <h3 className="speciality-title">{item.title}</h3>
                <p className="speciality-desc">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
