import { useState } from 'react';
import {
  Code2,
  Globe,
  Palette,
  MessageSquare,
  Coffee,
  GitBranch,
  Layers,
  Database,
  Server,
  Terminal,
  Sparkles,
  Users,
  Presentation,
  BookOpen,
  Layout,
  Smartphone,
} from 'lucide-react';
import { motion } from 'framer-motion';
import './Skills.css';

const filterOptions = [
  { id: 'all', label: 'All Skills' },
  { id: 'programming', label: 'Programming & DSA' },
  { id: 'web', label: 'Web Development' },
  { id: 'uiux', label: 'UI/UX Design' },
  { id: 'professional', label: 'Professional Skills' },
];

const skillGroups = [
  {
    id: 'programming',
    title: 'Programming & Problem Solving',
    subtitle: 'Core focus for software engineering & placement preparation',
    priority: true,
    icon: Code2,
    items: [
      {
        name: 'Java',
        icon: Coffee,
        highlight: 'Core Focus',
        detail: 'Object-oriented design, collections, and problem solving',
      },
      {
        name: 'Data Structures & Algorithms (DSA)',
        icon: GitBranch,
        highlight: 'Core Focus',
        detail: 'Arrays, strings, recursion, searching, sorting & algorithmic logic',
      },
      {
        name: 'Object-Oriented Programming (OOP)',
        icon: Layers,
        detail: 'Abstraction, encapsulation, inheritance & polymorphism',
      },
      {
        name: 'Problem Solving',
        icon: Terminal,
        detail: 'CodeChef Bronze Badge (50+ problems) & timed coding sprints',
      },
      {
        name: 'C',
        icon: Code2,
        detail: 'Pointers, memory concepts, control flow & foundational logic',
      },
      {
        name: 'Python',
        icon: Sparkles,
        detail: 'Scripting, coursework, and AI/ML exploration',
      },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    subtitle: 'Frontend interfaces, backend APIs, and database fundamentals',
    priority: false,
    icon: Globe,
    items: [
      {
        name: 'HTML',
        icon: Code2,
        detail: 'Semantic markup and accessible document structure',
      },
      {
        name: 'CSS',
        icon: Layout,
        detail: 'Modern Flexbox, Grid, responsive layouts & Tailwind CSS',
      },
      {
        name: 'JavaScript',
        icon: Terminal,
        detail: 'ES6+, DOM manipulation, async workflows & API integration',
      },
      {
        name: 'React',
        icon: Layers,
        detail: 'Component architecture, hooks, state management & SPAs',
      },
      {
        name: 'Backend Development',
        icon: Server,
        detail: 'Node.js, Express.js, REST APIs, routing & JWT auth basics',
      },
      {
        name: 'Database Fundamentals',
        icon: Database,
        detail: 'MongoDB, relational concepts & structured schema design',
      },
    ],
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    subtitle: 'Designing clean, accessible, user-centered interfaces',
    priority: false,
    icon: Palette,
    items: [
      {
        name: 'UI/UX Design Fundamentals',
        icon: Palette,
        detail: 'Visual hierarchy, spacing systems & typography clarity',
      },
      {
        name: 'User-Centered Design',
        icon: Users,
        detail: 'Focusing on clarity, usability, and real user workflows',
      },
      {
        name: 'Responsive Web Design',
        icon: Smartphone,
        detail: 'Adaptive layouts across desktop, tablet & mobile viewports',
      },
      {
        name: 'Modern Interface Design',
        icon: Layout,
        detail: 'Clean component systems with consistent interactive states',
      },
      {
        name: 'Clean & Intuitive User Experiences',
        icon: Sparkles,
        detail: 'Minimizing friction with clear navigation and feedback',
      },
      {
        name: 'Basic Design Principles',
        icon: Layers,
        detail: 'Contrast, alignment, balance, and readable color palettes',
      },
    ],
  },
  {
    id: 'professional',
    title: 'Professional Skills',
    subtitle: 'Communication, teamwork, and continuous improvement',
    priority: false,
    icon: MessageSquare,
    items: [
      {
        name: 'English Communication',
        icon: MessageSquare,
        detail: 'Actively improving spoken & written clarity for professional conversations and technical discussions',
      },
      {
        name: 'Verbal Communication',
        icon: MessageSquare,
        detail: 'Explaining technical concepts and project decisions clearly',
      },
      {
        name: 'Team Collaboration',
        icon: Users,
        detail: 'Working effectively with peers via Git/GitHub and campus initiatives',
      },
      {
        name: 'Presentation Skills',
        icon: Presentation,
        detail: 'Structuring and presenting technical demos and student programs',
      },
      {
        name: 'Continuous Learning',
        icon: BookOpen,
        detail: 'Consistently adopting new engineering practices and feedback',
      },
    ],
  },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleGroups =
    activeCategory === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === activeCategory);

  return (
    <section id="skills" className="portfolio-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">02 / Technical &amp; Professional Skills</span>
          <h2 className="section-title">Structured around core engineering fundamentals.</h2>
          <p className="section-description">
            An honest overview of my technical stack and professional competencies—with primary
            emphasis on Java, Data Structures &amp; Algorithms, and modern Web Development.
          </p>
        </motion.div>

        {/* Category Filter Bar */}
        <div className="filter-bar" role="tablist" aria-label="Skill categories">
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === opt.id}
              className={`filter-pill ${activeCategory === opt.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Categorized Skill Panels */}
        <div className="skills-groups-stack">
          {visibleGroups.map((group) => {
            const GroupIcon = group.icon;
            return (
              <motion.div
                key={group.id}
                className={`skill-group-panel surface-card ${group.priority ? 'skill-group-priority' : ''}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4 }}
              >
                <div className="skill-group-header">
                  <div className="skill-group-title-row">
                    <div className={`skill-group-icon ${group.priority ? 'priority' : ''}`}>
                      <GroupIcon size={20} />
                    </div>
                    <div>
                      <div className="skill-group-heading-wrap">
                        <h3 className="skill-group-title">{group.title}</h3>
                        {group.priority && (
                          <span className="tag-pill tag-pill-priority">Primary Career Focus</span>
                        )}
                      </div>
                      <p className="skill-group-subtitle">{group.subtitle}</p>
                    </div>
                  </div>
                </div>

                <div className="skill-items-grid">
                  {group.items.map((skill, idx) => {
                    const ItemIcon = skill.icon;
                    return (
                      <motion.div
                        key={skill.name}
                        className={`skill-item-card ${skill.highlight ? 'is-core-focus' : ''}`}
                        initial={{ rotateY: 90, opacity: 0 }}
                        whileInView={{ rotateY: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: idx * 0.1 }}
                        style={{ transformOrigin: 'left center' }}
                      >
                        <div className="skill-item-top">
                          <span className="skill-item-icon">
                            <ItemIcon size={16} />
                          </span>
                          <span className="skill-item-name">{skill.name}</span>
                          {skill.highlight && (
                            <span className="skill-focus-badge">{skill.highlight}</span>
                          )}
                        </div>
                        <p className="skill-item-detail">{skill.detail}</p>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
