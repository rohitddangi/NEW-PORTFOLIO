import { useState, useEffect } from 'react';
import {
  Briefcase,
  Award,
  ShieldCheck,
  Calendar,
  CheckCircle2,
  ExternalLink,
  X,
  PlusCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Experience.css';

const experienceItems = [
  {
    date: 'June 2026 – Present',
    role: 'Internshala Student Partner (ISP)',
    org: 'Internshala',
    type: 'Campus Leadership',
    highlights: [
      'Selected as a Student Partner to represent Internshala on campus and bridge academic learning with industry internship opportunities.',
      'Guided peers toward verified internship opportunities, technical trainings, and career readiness resources.',
      'Collaborated with the Internshala growth team to plan and execute campus engagement campaigns.',
    ],
  },
  {
    date: 'June 2025 – Present',
    role: 'Freelance Full-Stack Developer',
    org: 'Self-Employed / Independent Projects',
    type: 'Project Work',
    highlights: [
      'Designed and built responsive web interfaces with React.js focusing on clean UX and accessibility.',
      'Developed Express.js servers and RESTful APIs connected to MongoDB for application data management.',
      'Delivered end-to-end web projects from UI layout to live Netlify deployment, including Weather Hub and Nexus Calculator.',
    ],
  },
  {
    date: 'May 2025 – Mar 2026',
    role: 'MERN Stack Developer (Trainee)',
    org: 'Sheryians Coding School & WsCube Tech',
    type: 'Intensive Training',
    highlights: [
      'Completed a 10-month hands-on training track covering HTML5, CSS3, JavaScript, React.js, Node.js, Express, and MongoDB.',
      'Built single-page applications implementing authentication flows, JWT session verification, and server middleware.',
      'Practiced Git & GitHub branching, pull requests, and merge conflict resolution workflows.',
    ],
  },
  {
    date: 'Dec 2024 – Present',
    role: 'Competitive Programmer & Logic Builder',
    org: 'CodeChef & Campus Coding Events',
    type: 'Problem Solving',
    highlights: [
      'Earned the CodeChef Problem Solver Bronze Badge by solving 50+ algorithmic and syntax problems.',
      'Competed in CodeSprint 2.0 at TIT Bhopal, applying searching, sorting, and logical problem solving under time limits.',
      'Continuously practicing Data Structures & Algorithms in Java and C for software engineering roles.',
    ],
  },
];

const achievementItems = [
  {
    title: 'Problem Solver Bronze Badge',
    issuer: 'CodeChef',
    date: 'June 2025',
    summary:
      'Recognized for solving 50+ algorithmic and logic challenges covering arrays, strings, searching, and time-efficient solutions.',
    assetUrl: '/assets/badge_codechef.jpg',
  },
  {
    title: 'CodeSprint 2.0 Participation',
    issuer: 'CodeQueue (TIT Bhopal Campus)',
    date: 'June 2025',
    summary:
      'Competed in an on-campus competitive programming sprint, solving timed logical and algorithmic problems.',
    assetUrl: '/assets/cert_codequeue.jpg',
  },
  {
    title: 'Internshala Student Partner (ISP)',
    issuer: 'Internshala',
    date: 'June 2026',
    summary:
      'Selected through an application process to lead campus student outreach and internship awareness initiatives.',
    assetUrl: '/assets/cert_internshala.png',
  },
];

const certificationItems = [
  {
    id: 1,
    title: 'MERN Fullstack Web Development',
    issuer: 'Sheryians Coding School',
    date: 'May 2025 – Mar 2026',
    verifyUrl: '/assets/cert_mern.jpg',
    summary: '10-month bootcamp covering MongoDB, Express.js, React.js, Node.js, JWT auth, and REST APIs.',
  },
  {
    id: 2,
    title: 'Internshala Student Partner (ISP)',
    issuer: 'Internshala',
    date: 'June 2026',
    verifyUrl: '/assets/cert_internshala.png',
    summary: 'Official campus representation, student outreach, and career-readiness campaign leadership.',
  },
  {
    id: 3,
    title: 'Problem Solver Bronze Badge',
    issuer: 'CodeChef',
    date: 'June 2025',
    verifyUrl: '/assets/badge_codechef.jpg',
    summary: 'Awarded for solving 50+ algorithmic problems on CodeChef across arrays, strings, and core logic.',
  },
  {
    id: 4,
    title: 'CodeSprint 2.0 Participation',
    issuer: 'CodeQueue (TIT Bhopal Campus)',
    date: 'June 2025',
    verifyUrl: '/assets/cert_codequeue.jpg',
    summary: 'Hands-on participation in timed competitive programming challenges at TIT Bhopal.',
  },
  {
    id: 5,
    title: 'C Programming Certification',
    issuer: 'Sheryians Coding School',
    date: 'Dec 2024 – Feb 2025',
    verifyUrl: '/assets/cert_c.jpg',
    summary: 'Core C fundamentals, pointers, memory concepts, structures, and foundational algorithms.',
  },
  {
    id: 6,
    title: 'Future AI Skills Masterclass',
    issuer: 'WsCube Tech',
    date: 'May 2026',
    verifyUrl: '/assets/cert_aiskills.jpg',
    summary: 'Applied AI workflows, prompt refinement, and modern agentic developer capabilities.',
  },
  {
    id: 7,
    title: 'Git & GitHub Masterclass',
    issuer: 'WsCube Tech',
    date: 'Dec 2025',
    verifyUrl: '/assets/cert_git.jpg',
    summary: 'Version control, branching strategies, pull requests, and conflict resolution.',
  },
  {
    id: 8,
    title: 'Building An E-Commerce React App',
    issuer: 'WsCube Tech',
    date: 'Nov 2025',
    verifyUrl: '/assets/cert_ecommerce.jpg',
    summary: 'Dynamic React product catalog, cart state management, and modular component architecture.',
  },
  {
    id: 9,
    title: 'React Basics Masterclass',
    issuer: 'WsCube Tech',
    date: 'Nov 2025',
    verifyUrl: '/assets/cert_wscube.jpg',
    summary: 'Functional React components, JSX, props, hooks, and single-page app architecture.',
  },
  {
    id: 10,
    title: 'AI for Beginners',
    issuer: 'HP LIFE (HP Foundation)',
    date: 'May 2025',
    verifyUrl: '/assets/cert_hplife.jpg',
    summary: 'Foundational Artificial Intelligence concepts, data workflows, and responsible AI principles.',
  },
];

export default function Experience() {
  const [activeTab, setActiveTab] = useState('experience');
  const [previewCert, setPreviewCert] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    if (previewCert) {
      window.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [previewCert]);

  return (
    <section id="experience" className="portfolio-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">04 / Experience &amp; Achievements</span>
          <h2 className="section-title">Practical milestones &amp; verified credentials.</h2>
          <p className="section-description">
            My hands-on development roles, competitive programming milestones, hackathons, and
            verified technical certifications.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="filter-bar" role="tablist" aria-label="Experience and credentials tabs">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'experience'}
            className={`filter-pill ${activeTab === 'experience' ? 'active' : ''}`}
            onClick={() => setActiveTab('experience')}
          >
            Experience &amp; Roles
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'achievements'}
            className={`filter-pill ${activeTab === 'achievements' ? 'active' : ''}`}
            onClick={() => setActiveTab('achievements')}
          >
            Achievements &amp; Hackathons
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'certifications'}
            className={`filter-pill ${activeTab === 'certifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('certifications')}
          >
            Certifications ({certificationItems.length})
          </button>
        </div>

        {/* Tab 1: Experience */}
        {activeTab === 'experience' && (
          <div className="experience-list">
            {/* Open Internship Milestone Placeholder */}
            <div className="exp-card exp-placeholder surface-card">
              <div className="exp-header-row">
                <div className="exp-title-group">
                  <div className="exp-icon-box placeholder">
                    <PlusCircle size={18} />
                  </div>
                  <div>
                    <h3 className="exp-role">Software / Web Development Internship</h3>
                    <p className="exp-org">Seeking Next Opportunity &bull; Campus &amp; Off-Campus</p>
                  </div>
                </div>
                <span className="tag-pill tag-pill-accent">Open to Internships</span>
              </div>
              <p className="exp-placeholder-note">
                Actively preparing for Software Development, Java, and Full-Stack Web Development
                internships. Ready to contribute to production teams and grow under experienced mentors.
              </p>
            </div>

            {experienceItems.map((item) => (
              <motion.article
                key={item.role}
                className="exp-card surface-card surface-card-interactive"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35 }}
              >
                <div className="exp-header-row">
                  <div className="exp-title-group">
                    <div className="exp-icon-box">
                      <Briefcase size={18} />
                    </div>
                    <div>
                      <h3 className="exp-role">{item.role}</h3>
                      <p className="exp-org">{item.org}</p>
                    </div>
                  </div>
                  <div className="exp-meta-right">
                    <span className="tag-pill">{item.type}</span>
                    <span className="exp-date">
                      <Calendar size={13} />
                      <span>{item.date}</span>
                    </span>
                  </div>
                </div>

                <ul className="exp-highlights">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="exp-highlight-item">
                      <CheckCircle2 size={15} />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        )}

        {/* Tab 2: Achievements & Hackathons */}
        {activeTab === 'achievements' && (
          <div className="achievements-cards-grid">
            {achievementItems.map((item) => (
              <div key={item.title} className="ach-card surface-card surface-card-interactive">
                <div className="ach-top">
                  <div className="exp-icon-box">
                    <Award size={19} />
                  </div>
                  <span className="exp-date">
                    <Calendar size={13} />
                    <span>{item.date}</span>
                  </span>
                </div>
                <h3 className="ach-title">{item.title}</h3>
                <p className="ach-issuer">{item.issuer}</p>
                <p className="ach-summary">{item.summary}</p>
                <button
                  type="button"
                  className="btn btn-secondary ach-btn"
                  onClick={() =>
                    setPreviewCert({
                      title: item.title,
                      issuer: item.issuer,
                      date: item.date,
                      verifyUrl: item.assetUrl,
                    })
                  }
                >
                  <span>View Credential</span>
                  <ExternalLink size={14} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Verified Certifications */}
        {activeTab === 'certifications' && (
          <div className="certs-grid">
            {certificationItems.map((cert) => (
              <div key={cert.id} className="cert-card surface-card surface-card-interactive">
                <div className="cert-card-top">
                  <div className="exp-icon-box">
                    <ShieldCheck size={18} />
                  </div>
                  <span className="cert-date">{cert.date}</span>
                </div>
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
                <p className="cert-summary">{cert.summary}</p>
                <button
                  type="button"
                  className="cert-preview-btn"
                  onClick={() => setPreviewCert(cert)}
                >
                  <span>View Certificate</span>
                  <ExternalLink size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Certificate Image Lightbox Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            className="cert-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Certificate preview for ${previewCert.title}`}
          >
            <motion.div
              className="cert-modal-panel surface-card"
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="cert-modal-header">
                <div>
                  <h3 className="cert-modal-title">{previewCert.title}</h3>
                  <p className="cert-modal-meta">
                    {previewCert.issuer} &bull; {previewCert.date}
                  </p>
                </div>
                <div className="cert-modal-actions">
                  <a
                    href={previewCert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary"
                    style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem' }}
                  >
                    <span>Open Original</span>
                    <ExternalLink size={14} />
                  </a>
                  <button
                    type="button"
                    className="icon-link-btn"
                    onClick={() => setPreviewCert(null)}
                    aria-label="Close certificate preview"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="cert-modal-img-wrap">
                <img
                  src={previewCert.verifyUrl}
                  alt={`${previewCert.title} Certificate`}
                  className="cert-modal-img"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
