import { GraduationCap, BookOpen, MapPin, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import './Education.css';

const coursework = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming (Java)',
  'C Programming',
  'Python Fundamentals',
  'Database Management Basics',
  'Web Technologies',
  'Computer Networks',
  'AI & Machine Learning Foundations',
];

export default function Education() {
  return (
    <section id="education" className="portfolio-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">05 / Education</span>
          <h2 className="section-title">Academic background &amp; technical training.</h2>
          <p className="section-description">
            Undergraduate Computer Science &amp; Engineering studies paired with focused full-stack
            development training.
          </p>
        </motion.div>

        <div className="education-grid">
          {/* Primary Degree Card */}
          <motion.article
            className="edu-card edu-primary surface-card surface-card-interactive"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45 }}
          >
            <div className="edu-top-row">
              <div className="edu-icon-box">
                <GraduationCap size={22} />
              </div>
              <span className="tag-pill tag-pill-accent">2024 – 2028</span>
            </div>

            <h3 className="edu-degree">
              B.Tech in Computer Science &amp; Engineering (AI &amp; ML)
            </h3>
            <p className="edu-institution">VTU Affiliated University</p>

            <div className="edu-meta-bar">
              <span className="edu-meta-item">
                <Calendar size={14} />
                <span>2nd-Year Student (Expected Graduation: 2028)</span>
              </span>
              <span className="edu-meta-item">
                <MapPin size={14} />
                <span>Bhopal, Madhya Pradesh, India</span>
              </span>
            </div>

            <p className="edu-desc">
              Building strong engineering fundamentals in software design, Data Structures &amp;
              Algorithms, Object-Oriented Programming, and Artificial Intelligence &amp; Machine
              Learning concepts.
            </p>

            <div className="edu-academic-note">
              <span className="edu-note-label">Academic Performance:</span>
              <span className="edu-note-value">
                Pursuing 2nd Year (CGPA / Semester Transcript placeholder &mdash; available on request)
              </span>
            </div>

            <div className="edu-coursework-wrap">
              <span className="edu-coursework-label">Relevant Coursework &amp; Focus Areas</span>
              <div className="edu-coursework-tags">
                {coursework.map((subject) => (
                  <span key={subject} className="tag-pill">
                    {subject}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>

          {/* Intensive Technical Training Card */}
          <motion.article
            className="edu-card surface-card surface-card-interactive"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <div className="edu-top-row">
              <div className="edu-icon-box secondary">
                <BookOpen size={20} />
              </div>
              <span className="tag-pill">May 2025 – Mar 2026</span>
            </div>

            <h3 className="edu-degree">MERN Full-Stack Web Development Bootcamp</h3>
            <p className="edu-institution">Sheryians Coding School</p>

            <p className="edu-desc">
              10-month structured engineering program focused on building full-stack web applications
              from scratch—covering responsive frontend architecture, RESTful backend APIs, JWT
              authentication, and MongoDB database workflows.
            </p>

            <div className="edu-training-highlights">
              <div className="edu-training-row">
                <span className="edu-training-key">Frontend</span>
                <span className="edu-training-val">HTML5, CSS3, JavaScript (ES6+), React.js</span>
              </div>
              <div className="edu-training-row">
                <span className="edu-training-key">Backend &amp; DB</span>
                <span className="edu-training-val">Node.js, Express.js, MongoDB, REST APIs</span>
              </div>
              <div className="edu-training-row">
                <span className="edu-training-key">Foundations</span>
                <span className="edu-training-val">C Programming Certification (Dec 2024 – Feb 2025)</span>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
