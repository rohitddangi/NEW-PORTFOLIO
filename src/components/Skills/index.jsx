import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

const categories = ['All', 'Languages', 'Frontend', 'Tools'];

const skillsData = [
  {
    name: 'HTML5',
    category: 'Frontend',
    percentage: 95,
    level: 'Expert',
    icon: '🌐',
    color: '#e34f26',
  },
  {
    name: 'CSS3',
    category: 'Frontend',
    percentage: 92,
    level: 'Expert',
    icon: '🎨',
    color: '#1572b6',
  },
  {
    name: 'JavaScript',
    category: 'Frontend',
    percentage: 88,
    level: 'Advanced',
    icon: '⚡',
    color: '#f7df1e',
  },
  {
    name: 'React.js',
    category: 'Frontend',
    percentage: 85,
    level: 'Advanced',
    icon: '⚛️',
    color: '#61dafb',
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    percentage: 82,
    level: 'Advanced',
    icon: '💨',
    color: '#38bdf8',
  },
  {
    name: 'C Programming',
    category: 'Languages',
    percentage: 80,
    level: 'Advanced',
    icon: '🔧',
    color: '#dfba73',
  },
  {
    name: 'Java',
    category: 'Languages',
    percentage: 72,
    level: 'Intermediate',
    icon: '☕',
    color: '#f89820',
  },
  {
    name: 'Python',
    category: 'Languages',
    percentage: 68,
    level: 'Learning',
    icon: '🐍',
    color: '#3776ab',
  },
  {
    name: 'Git & GitHub',
    category: 'Tools',
    percentage: 88,
    level: 'Advanced',
    icon: '🔀',
    color: '#f05032',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

const RADIUS = 38;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredSkills =
    activeFilter === 'All'
      ? skillsData
      : skillsData.filter((s) => s.category === activeFilter);

  return (
    <section id="skills" className="reveal">
      <div className="container">
        <div className="section-glass-wrap">
          <div className="section-header">
            <span className="section-subtitle">02 . Skills & Stack</span>
            <h2 className="section-title">Technical Expertise</h2>
            <p className="section-description">
              Technologies I work with — from systems programming to modern web development and AI tools.
            </p>
          </div>

          {/* Category Filters */}
          <div className="skills-filter">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <motion.div
            className="skills-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            key={activeFilter}
          >
            {filteredSkills.map((skill) => {
              const dashoffset = CIRCUMFERENCE - (skill.percentage / 100) * CIRCUMFERENCE;
              return (
                <motion.div
                  key={skill.name}
                  className="skill-card glass-card"
                  variants={cardVariants}
                  whileHover={{ y: -5, transition: { duration: 0.25 } }}
                >
                  {/* SVG Gauge */}
                  <div className="skill-gauge">
                    <svg viewBox="0 0 90 90" className="skill-svg">
                      <circle
                        cx="45"
                        cy="45"
                        r={RADIUS}
                        className="gauge-bg"
                      />
                      <motion.circle
                        cx="45"
                        cy="45"
                        r={RADIUS}
                        className="gauge-fill"
                        style={{ stroke: 'url(#goldGrad)' }}
                        strokeDasharray={CIRCUMFERENCE}
                        initial={{ strokeDashoffset: CIRCUMFERENCE }}
                        whileInView={{ strokeDashoffset: dashoffset }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
                      />
                      <defs>
                        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#f0d59e" />
                          <stop offset="50%" stopColor="#c5a059" />
                          <stop offset="100%" stopColor="#9e7d3b" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="gauge-center">
                      <span className="gauge-icon">{skill.icon}</span>
                      <span className="gauge-percentage">{skill.percentage}%</span>
                    </div>
                  </div>

                  <h3 className="skill-name">{skill.name}</h3>

                  {/* Progress bar */}
                  <div className="skill-bar-track">
                    <motion.div
                      className="skill-bar-fill"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                    />
                  </div>

                  <span className={`skill-level level-${skill.level.toLowerCase()}`}>
                    {skill.level}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
