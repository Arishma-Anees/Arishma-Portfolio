import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Server,
  Database,
  Terminal,
  ShoppingCart,
  Sparkles,
} from 'lucide-react';
import { SKILLS_DATA, SKILL_CATEGORIES } from '../data/portfolioData';
import './Skills.css';

const CATEGORY_ICONS = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  'Programming & Frameworks': Terminal,
  'CMS & E-Commerce': ShoppingCart,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredSkills =
    activeCategory === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">04 // Capabilities</span>
          <h2 className="section-title">My Tech Stack</h2>
          <p className="section-subtitle">
            Technologies, frameworks, and databases I work with to build full-stack applications.
          </p>
        </motion.div>

        {/* Category Filters */}
        <div className="skills-filter-bar" role="tablist" aria-label="Skill categories">
          {SKILL_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`skill-filter-btn ${isSelected ? 'is-active' : ''}`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div layout className="skills-grid">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const Icon = CATEGORY_ICONS[skill.category] || Sparkles;
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.25 }}
                  className="skill-card glass-card"
                >
                  <div className="skill-icon-wrap" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <div className="skill-info">
                    <h3 className="skill-name">{skill.name}</h3>
                    <span className="skill-tag font-mono">{skill.tag}</span>
                  </div>
                  <span className="skill-cat-badge">{skill.category}</span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
