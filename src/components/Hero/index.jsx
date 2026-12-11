import { Download, ArrowRight, Mail, MapPin, Terminal, Code2, GraduationCap } from 'lucide-react';
import { Github, Linkedin } from '../SocialIcons';
import { motion } from 'framer-motion';
import './Hero.css';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1], delay },
  }),
};

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Recruiter-Ready Intro & CTAs */}
          <div className="hero-content">
            <motion.div
              className="hero-status-pill"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.02}
            >
              <span className="status-pulse" aria-hidden="true" />
              <span>Open to Software &amp; Web Development Internships</span>
            </motion.div>

            <motion.p
              className="hero-kicker"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.07}
            >
              Hi, I&apos;m <strong>Rohit Dangi</strong> &mdash; B.Tech CSE (AI &amp; ML) Student
            </motion.p>

            <motion.h1
              className="hero-headline"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.12}
            >
              Building reliable web applications with strong{' '}
              <span className="hero-highlight">Java &amp; DSA</span> foundations.
            </motion.h1>

            <motion.p
              className="hero-description"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.18}
            >
              Aspiring Software &amp; Full-Stack Developer focused on{' '}
              <strong>Java</strong>, <strong>Data Structures &amp; Algorithms</strong>, and modern{' '}
              <strong>React &amp; Node.js</strong> web applications, while exploring practical{' '}
              <strong>AI/ML</strong> integrations. Seeking Software Engineering, Web Development, and
              Java Developer internships or entry-level opportunities.
            </motion.p>

            {/* Primary Focus Chips */}
            <motion.div
              className="hero-focus-row"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.22}
              aria-label="Primary Career Focus"
            >
              <span className="tag-pill tag-pill-priority">Java &amp; OOP</span>
              <span className="tag-pill tag-pill-priority">Data Structures &amp; Algorithms</span>
              <span className="tag-pill tag-pill-accent">Full-Stack Web (React / Node)</span>
              <span className="tag-pill">AI / ML</span>
            </motion.div>

            {/* Primary CTA Buttons */}
            <motion.div
              className="hero-cta-row"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.26}
            >
              <a
                href="/assets/Rohit_Dangi_Resume.pdf"
                download="Rohit_Dangi_Resume.pdf"
                className="btn btn-primary"
              >
                <Download size={17} />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => scrollTo('projects')}
              >
                <span>View Projects</span>
                <ArrowRight size={17} />
              </button>

              <button
                type="button"
                className="btn btn-ghost hero-contact-btn"
                onClick={() => scrollTo('contact')}
              >
                <Mail size={17} />
                <span>Contact</span>
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="hero-socials-row"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.32}
            >
              <a
                href="https://github.com/rohitddangi"
                target="_blank"
                rel="noreferrer"
                className="hero-social-link"
                aria-label="GitHub Profile"
              >
                <Github size={17} />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/rohit-dangi-b1806b33a/"
                target="_blank"
                rel="noreferrer"
                className="hero-social-link"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={17} />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:rohitdangi0829@gmail.com"
                className="hero-social-link"
                aria-label="Send Email"
              >
                <Mail size={17} />
                <span>rohitdangi0829@gmail.com</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Profile Card & Engineering Snapshot */}
          <motion.aside
            className="hero-profile-card surface-card"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.16}
            aria-label="Developer Profile Summary"
          >
            <div className="hero-portrait-wrap">
              <img
                src="dist/assets/profile 2.jpeg"
                alt="Rohit Dangi — Software and Full-Stack Developer"
                className="hero-portrait-img"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://ui-avatars.com/api/?name=Rohit+Dangi&background=2563eb&color=fff&size=400&bold=true';
                }}
              />
            </div>

            <div className="hero-snapshot-body">
              <div className="snapshot-header">
                <div>
                  <h2 className="snapshot-name">Rohit Dangi</h2>
                  <p className="snapshot-role">Software &amp; Web Developer</p>
                </div>
                <span className="snapshot-year">2024 – 2028</span>
              </div>

              <div className="snapshot-meta-list">
                <div className="snapshot-meta-item">
                  <Terminal size={15} className="snapshot-icon" />
                  <div>
                    <span className="snapshot-label">Core Focus</span>
                    <span className="snapshot-value">Java, DSA, Full-Stack Web</span>
                  </div>
                </div>

                <div className="snapshot-meta-item">
                  <GraduationCap size={15} className="snapshot-icon" />
                  <div>
                    <span className="snapshot-label">Degree</span>
                    <span className="snapshot-value">B.Tech CSE (AI &amp; ML)</span>
                  </div>
                </div>

                <div className="snapshot-meta-item">
                  <Code2 size={15} className="snapshot-icon" />
                  <div>
                    <span className="snapshot-label">Problem Solving</span>
                    <span className="snapshot-value">CodeChef Bronze (50+ Solved)</span>
                  </div>
                </div>

                <div className="snapshot-meta-item">
                  <MapPin size={15} className="snapshot-icon" />
                  <div>
                    <span className="snapshot-label">Location</span>
                    <span className="snapshot-value">Bhopal, Madhya Pradesh, India</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
