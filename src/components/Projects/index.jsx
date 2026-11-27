import React, { useState, useEffect } from 'react';
import { ExternalLink, ArrowRight, CheckCircle2, X, Layers } from 'lucide-react';
import { Github } from '../SocialIcons';
import { motion, AnimatePresence } from 'framer-motion';
import './Projects.css';

const filters = ['All', 'Featured', 'Real-World', 'Personal'];

const projectsData = [
  {
    id: 1,
    title: 'Nexus Calculator',
    category: 'Featured',
    type: 'Futuristic Computing Console',
    image: '/assets/project_nexus.png',
    description: 'An immersive, web-based computing console featuring a futuristic UI, dual layout modes, and audio feedback.',
    problem: 'Standard calculator applications often look plain and lack dynamic, engaging visual or haptic feedback for keystroke confirmation.',
    solution: 'Developed a high-fidelity web calculator application with interactive neon glowing animations, ambient orb backgrounds, and audio-synthesis response loops.',
    features: [
      'Dual layout configurations (Simple and Scientific computing modes)',
      'Synthesized audio feedback triggers for key presses and operation successes',
      'Calculation history sidebar with instant retrieval and clear actions',
      'Ambient floating background orbs and sleek toggleable dark/light themes',
    ],
    challenges: 'Managing double brackets, factorials, and complex float expressions dynamically in scientific mode without runtime syntax parser crashes.',
    howSolved: 'Constructed an expression sanitizer and evaluation pipeline using safe math parsing wrappers and regex token validation.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Web Audio API'],
    demoUrl: 'https://nexussci.netlify.app',
    githubUrl: 'https://github.com/rohitddangi/nexus-calculator',
  },
  {
    id: 2,
    title: 'Weather Hub',
    category: 'Real-World',
    type: 'Personalized Weather Dashboard',
    image: '/assets/project_weather.png',
    description: 'A comprehensive weather dashboard integrated with Leaflet maps, customized packing checklists, and a dynamic AI Weather Assistant chatbot.',
    problem: 'Most weather interfaces provide dry charts without giving users contextual recommendations based on the actual weather state.',
    solution: 'Built a responsive React weather dashboard that suggests outdoor activities and generates packing checklists dynamically based on UV, temperature, and Air Quality index ratings.',
    features: [
      'Personalized user welcome gateway with custom name prompts',
      'Real-time autocomplete search with favorite city quick-access cards',
      'Interactive Leaflet weather maps with active temperature overlay sheets',
      'AI Weather Assistant chat drawer pre-seeded with current-city contextual queries',
    ],
    challenges: 'Maintaining synchronized global state across the settings panel, dynamic packing checkboxes, and the chatbot inputs.',
    howSolved: 'Implemented a centralized state context in React to coordinate UI layers and lazy-load Leaflet map instances to prevent rendering bottlenecks.',
    tech: ['React.js', 'Tailwind CSS', 'Leaflet.js', 'Weather API'],
    demoUrl: 'https://weatherhbb.netlify.app/',
    githubUrl: 'https://github.com/rohitddangi/weather-hub',
  },
  {
    id: 3,
    title: 'AI Career Assistant',
    category: 'Featured',
    type: 'AI-Powered Career Platform',
    image: '/assets/project_ai_career.png',
    description: 'An intelligent career guidance platform that analyzes resumes, suggests job matches, generates cover letters, and provides personalized career roadmaps using AI.',
    problem: 'Job seekers lack personalized, AI-driven guidance for tailoring applications and navigating career transitions effectively.',
    solution: 'Built a full-stack AI career assistant integrating LLM APIs for resume analysis, skill gap detection, and personalized job recommendations with a real-time chat interface.',
    features: [
      'AI-powered resume analysis with instant feedback and scoring',
      'Personalized job matching based on skills and career goals',
      'Automated cover letter generation tailored to specific roles',
      'Career roadmap visualization with milestone tracking',
    ],
    challenges: 'Maintaining context across multi-turn AI conversations while keeping response latency under 2 seconds for smooth UX.',
    howSolved: 'Implemented conversation context windowing with LangChain-style prompt chaining and streaming API responses for perceived instant feedback.',
    tech: ['React.js', 'Python', 'LLM APIs', 'Node.js', 'Tailwind CSS'],
    demoUrl: '#',
    githubUrl: 'https://github.com/rohitddangi',
  },
  {
    id: 4,
    title: 'Personal Portfolio',
    category: 'Personal',
    type: 'Premium Developer Portfolio',
    image: '/assets/project_portfolio.png',
    description: 'This very portfolio — a luxury Black & Gold themed personal portfolio with particle animations, glassmorphism design, Framer Motion animations, and instant load performance.',
    problem: 'Generic portfolio templates fail to reflect a developer\'s personal brand or technical depth, blending into a sea of identical resume websites.',
    solution: 'Designed and built a fully custom portfolio from scratch using React + Vite with a bespoke Black & Gold design system, animated particle canvas background, and premium micro-interactions.',
    features: [
      'Canvas-rendered animated gold particle background system',
      'Framer Motion scroll-triggered entrance animations',
      'Glassmorphism cards with animated gold borders',
      'Custom cursor, scroll progress bar, and back-to-top button',
    ],
    challenges: 'Achieving 90+ Lighthouse performance score while running a 60fps canvas particle system and multiple CSS backdrop-filter blur effects simultaneously.',
    howSolved: 'Sprite-cached pre-rendered dot textures, used will-change: transform on animated elements, and separated canvas from DOM layout to avoid composite layer conflicts.',
    tech: ['React.js', 'Vite', 'Framer Motion', 'Tailwind CSS', 'CSS3'],
    demoUrl: '#',
    githubUrl: 'https://github.com/rohitddangi',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 },
  }),
};``

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="reveal">
      <div className="container">
        <div className="section-glass-wrap">
          <div className="section-header">
            <span className="section-subtitle">03 . Featured Work</span>
            <h2 className="section-title">Case Studies & Projects</h2>
            <p className="section-description">
              A selection of web apps and personal projects designed to solve real-world problems. Click a card to read the full technical case study.
            </p>
          </div>

          {/* Filters */}
          <div className="skills-filter">
            {filters.map((filter) => (
              <button
                key={filter}
                className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <motion.div
            className="projects-grid"
            layout
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, i) => (
                <motion.div
                  key={project.id}
                  className="project-card glass-card"
                  custom={i}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  onClick={() => {
                    if (project.title === 'Personal Portfolio') {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else {
                      setSelectedProject(project);
                    }
                  }}
                  layout
                >
                  <div className="project-img-container">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="project-img"
                      loading="lazy"
                    />
                    <div className="project-img-overlay">
                      <Layers size={24} />
                      <span>View Case Study</span>
                    </div>
                  </div>
                  <div className="project-card-content">
                    <span className="project-tag">{project.category} Project</span>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-desc">{project.description}</p>
                    <div className="project-tech-tags">
                      {project.tech.slice(0, 4).map((t) => (
                        <span key={t} className="tech-tag">{t}</span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="tech-tag">+{project.tech.length - 4} more</span>
                      )}
                    </div>
                    <div className="project-card-footer">
                      <button className="case-study-btn">
                        <span>View Case Study</span>
                        <ArrowRight size={16} />
                      </button>
                      <div className="project-links" onClick={(e) => e.stopPropagation()}>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="proj-link"
                          aria-label={`${project.title} GitHub`}
                        >
                          <Github size={18} />
                        </a>
                        {project.demoUrl !== '#' && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="proj-link"
                            aria-label={`${project.title} Live Demo`}
                          >
                            <ExternalLink size={18} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="modal-content"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="modal-hero-img"
              />

              <div className="modal-body">
                <div className="modal-header">
                  <span className="modal-tag">{selectedProject.type}</span>
                  <h3 className="modal-title">{selectedProject.title}</h3>
                </div>

                <div className="modal-section">
                  <h4 className="modal-section-title">The Problem</h4>
                  <p className="modal-text">{selectedProject.problem}</p>
                </div>

                <div className="modal-section">
                  <h4 className="modal-section-title">The Solution</h4>
                  <p className="modal-text">{selectedProject.solution}</p>
                </div>

                <div className="modal-section">
                  <h4 className="modal-section-title">Key Features</h4>
                  <ul className="modal-list">
                    {selectedProject.features.map((feat, idx) => (
                      <li key={idx} className="modal-list-item">
                        <CheckCircle2 size={16} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="modal-section">
                  <h4 className="modal-section-title">Engineering Challenge</h4>
                  <p className="modal-text" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                    {selectedProject.challenges}
                  </p>
                  <p className="modal-text" style={{ marginTop: '0.5rem' }}>
                    {selectedProject.howSolved}
                  </p>
                </div>

                <div className="modal-section">
                  <h4 className="modal-section-title">Technologies Used</h4>
                  <div className="project-tech-tags" style={{ marginTop: '0.5rem' }}>
                    {selectedProject.tech.map((t) => (
                      <span key={t} className="tech-tag">{t}</span>
                    ))}
                  </div>
                </div>

                <div className="modal-action-bar">
                  {selectedProject.demoUrl !== '#' && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary"
                    >
                      <span>Visit Live Demo</span>
                      <ExternalLink size={16} />
                    </a>
                  )}
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary"
                  >
                    <Github size={16} />
                    <span>GitHub Repository</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
