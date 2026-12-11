import { useState, useEffect } from 'react';
import { ExternalLink, ArrowUpRight, CheckCircle2, X, FileText } from 'lucide-react';
import { Github } from '../SocialIcons';
import { motion, AnimatePresence } from 'framer-motion';
import './Projects.css';

const filters = ['All', 'Full-Stack & AI', 'Web Apps', 'Frontend'];

const projectsData = [
  {
    id: 1,
    title: 'AI Career Assistant',
    category: 'Full-Stack & AI',
    badge: 'Featured • Full-Stack & AI',
    image: '/assets/project_ai_career.png',
    description:
      'An AI-powered career guidance platform that analyzes resumes, suggests job matches, generates tailored cover letters, and outlines personalized career roadmaps.',
    problem:
      'Job seekers often lack personalized, structured feedback when tailoring resumes and planning skill transitions for target engineering roles.',
    solution:
      'Built a full-stack AI career assistant integrating LLM APIs for resume scoring, skill-gap analysis, and interactive multi-turn career guidance.',
    features: [
      'AI-powered resume analysis with actionable feedback and scoring',
      'Personalized job matching based on user skills and career goals',
      'Automated cover letter generation tailored to specific job descriptions',
      'Career roadmap visualization with milestone tracking',
    ],
    challenges:
      'Maintaining conversational context across multi-turn AI interactions while keeping response latency responsive for users.',
    howSolved:
      'Implemented structured prompt chaining and conversation context windowing with streaming API responses for fast perceived feedback.',
    tech: ['React.js', 'Python', 'Node.js', 'LLM APIs', 'Tailwind CSS'],
    demoUrl: '#',
    githubUrl: 'https://github.com/rohitddangi',
  },
  {
    id: 2,
    title: 'Weather Hub',
    category: 'Web Apps',
    badge: 'Live • Real-World App',
    image: '/assets/project_weather.png',
    description:
      'A personalized weather dashboard featuring interactive Leaflet maps, dynamic packing checklists based on UV and AQI, and an integrated Weather Assistant chat drawer.',
    problem:
      'Most weather dashboards display raw forecasts without helping users translate UV, temperature, and air quality data into practical daily decisions.',
    solution:
      'Created a responsive React weather dashboard that suggests outdoor activities and generates dynamic packing checklists based on real-time weather conditions.',
    features: [
      'Real-time city autocomplete search with favorite quick-access cards',
      'Interactive Leaflet weather maps with temperature overlay layers',
      'Dynamic packing checklist adapting to UV index, temperature, and AQI',
      'Contextual Weather Assistant chat drawer pre-seeded for the active city',
    ],
    challenges:
      'Keeping shared state synchronized across user preferences, dynamic packing checkboxes, map overlays, and assistant context.',
    howSolved:
      'Used centralized React context for UI state coordination and lazy-loaded Leaflet map instances to maintain smooth rendering performance.',
    tech: ['React.js', 'Tailwind CSS', 'Leaflet.js', 'Weather API'],
    demoUrl: 'https://weatherhbb.netlify.app/',
    githubUrl: 'https://github.com/rohitddangi/weather-hub',
  },
  {
    id: 3,
    title: 'Nexus Calculator',
    category: 'Web Apps',
    badge: 'Live • Interactive UI',
    image: '/assets/project_nexus.png',
    description:
      'An interactive web-based computing console with Simple and Scientific modes, calculation history sidebar, keyboard support, and Web Audio API feedback.',
    problem:
      'Standard web calculators often feel plain and lack reliable scientific expression parsing alongside responsive visual and audio confirmation.',
    solution:
      'Built a dual-mode scientific calculator with safe expression sanitization, calculation history retrieval, and synthesized Web Audio feedback.',
    features: [
      'Dual layout configurations supporting Simple and Scientific modes',
      'Synthesized Web Audio feedback for keystrokes and evaluations',
      'Calculation history sidebar with one-click recall and clear actions',
      'Toggleable dark and light themes with responsive mobile layout',
    ],
    challenges:
      'Handling nested parentheses, factorials, and complex floating-point expressions in scientific mode without parser errors.',
    howSolved:
      'Built an expression sanitizer and validation pipeline using regex token checks and safe math evaluation wrappers.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Web Audio API'],
    demoUrl: 'https://nexussci.netlify.app',
    githubUrl: 'https://github.com/rohitddangi/nexus-calculator',
  },
  {
    id: 4,
    title: 'Developer Portfolio',
    category: 'Frontend',
    badge: 'Frontend Architecture',
    image: '/assets/project_portfolio.png',
    description:
      'A modern, responsive developer portfolio built with React, Vite, and Framer Motion—featuring zero-flash Light/Dark theming, interactive case studies, and recruiter-first UX.',
    problem:
      'Generic portfolio templates rarely highlight a student developer’s problem-solving focus, verified credentials, and engineering case studies clearly.',
    solution:
      'Architected a custom React + Vite portfolio with a cohesive design system, persistent Light/Dark mode toggle, accessible components, and A4 printable resume preview.',
    features: [
      'Zero-flash Light & Dark theme system with localStorage and OS preference sync',
      'Interactive project case study modal and verified certificate lightbox',
      'Live GitHub profile integration and FormSubmit contact workflow',
      'Responsive navigation and smooth section transitions across all devices',
    ],
    challenges:
      'Balancing rich interactive components, modals, and theme switching while keeping bundle size lean and layout performance smooth.',
    howSolved:
      'Used CSS custom properties for instant theme switching, modular React components, and lightweight Framer Motion transitions.',
    tech: ['React.js', 'Vite', 'Framer Motion', 'Tailwind CSS'],
    demoUrl: '#',
    githubUrl: 'https://github.com/rohitddangi',
  },
];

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
    <section id="projects" className="portfolio-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">03 / Featured Projects</span>
          <h2 className="section-title">Built to solve practical problems.</h2>
          <p className="section-description">
            Selected full-stack, AI-assisted, and frontend applications. Open any project&apos;s
            case study to review the engineering problem, solution, and architecture.
          </p>
        </motion.div>

        {/* Filter Bar */}
        <div className="filter-bar" role="tablist" aria-label="Filter projects">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              className={`filter-pill ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              className="project-card surface-card surface-card-interactive"
              initial={{ rotateY: -90, opacity: 0 }}
              whileInView={{ rotateY: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              style={{ transformOrigin: 'right center' }}
            >
              <div
                className="project-media"
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                aria-label={`Open case study for ${project.title}`}
              >
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="project-img"
                  loading="lazy"
                />
                <span className="project-media-badge">{project.badge}</span>
              </div>

              <div className="project-body">
                <div className="project-heading-row">
                  <h3 className="project-title">{project.title}</h3>
                </div>

                <p className="project-desc">{project.description}</p>

                <div className="project-tech-list">
                  {project.tech.map((t) => (
                    <span key={t} className="tag-pill">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <button
                    type="button"
                    className="btn btn-secondary project-case-btn"
                    onClick={() => setSelectedProject(project)}
                  >
                    <FileText size={15} />
                    <span>Case Study</span>
                  </button>

                  <div className="project-external-links">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="icon-link-btn"
                      aria-label={`${project.title} GitHub Repository`}
                      title="GitHub Repository"
                    >
                      <Github size={17} />
                    </a>

                    {project.demoUrl !== '#' && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary project-demo-btn"
                        aria-label={`${project.title} Live Demo`}
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              className="modal-panel surface-card"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
              >
                <X size={18} />
              </button>

              <div className="modal-cover">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="modal-cover-img"
                />
              </div>

              <div className="modal-content-body">
                <span className="tag-pill tag-pill-accent">{selectedProject.badge}</span>
                <h3 id="project-modal-title" className="modal-title">
                  {selectedProject.title}
                </h3>

                <div className="modal-grid">
                  <div className="modal-block">
                    <h4 className="modal-label">Problem</h4>
                    <p className="modal-text">{selectedProject.problem}</p>
                  </div>
                  <div className="modal-block">
                    <h4 className="modal-label">Solution</h4>
                    <p className="modal-text">{selectedProject.solution}</p>
                  </div>
                </div>

                <div className="modal-block">
                  <h4 className="modal-label">Key Features</h4>
                  <ul className="modal-feature-list">
                    {selectedProject.features.map((feat) => (
                      <li key={feat} className="modal-feature-item">
                        <CheckCircle2 size={16} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="modal-block modal-challenge-box">
                  <h4 className="modal-label">Engineering Challenge &amp; Resolution</h4>
                  <p className="modal-text strong-line">{selectedProject.challenges}</p>
                  <p className="modal-text" style={{ marginTop: '0.45rem' }}>
                    {selectedProject.howSolved}
                  </p>
                </div>

                <div className="modal-block">
                  <h4 className="modal-label">Technologies</h4>
                  <div className="project-tech-list">
                    {selectedProject.tech.map((t) => (
                      <span key={t} className="tag-pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="modal-footer-actions">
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
