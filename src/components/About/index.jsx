import React from 'react';
import { BookOpen, Target, Code2, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';
import './About.css';

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

const stats = [
  { num: '5+', label: 'Web Projects Completed' },
  { num: '98%', label: 'Average Page Performance' },
  { num: '300+', label: 'GitHub Contributions' },
  { num: '100%', label: 'Learning & Adaptability' },
];

export default function About() {
  return (
    <section id="about" className="reveal">
      <div className="container">
        <div className="section-glass-wrap">
          <div className="section-header">
            <span className="section-subtitle">01 . My Story</span>
            <h2 className="section-title">About Me</h2>
            <p className="section-description">
              A builder dedicated to clean architecture, interactive animations, and responsive software design.
            </p>
          </div>

          <motion.div
            className="about-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            {/* Left: Bio */}
            <div className="about-narrative">
              <motion.h3 className="about-intro-text" variants={itemVariants}>
                Hi, I'm Rohit Dangi — a 2nd-Year B.Tech CSE (AI &amp; ML) Student and Aspiring Full-Stack Developer. I build modern, responsive, and interactive web applications while continuously learning new technologies and working on real-world projects. 🚀
              </motion.h3>

              <motion.p className="about-body-text" variants={itemVariants}>
                My expertise spans Web Development with HTML, CSS, JavaScript, React, and Tailwind CSS. I also work with C Programming, Core Java, and Python, which strengthens my problem-solving and programming fundamentals. I'm passionate about the intersection of <strong style={{ color: 'var(--accent-gold)' }}>Web Development</strong> and <strong style={{ color: 'var(--accent-gold)' }}>AI & Machine Learning</strong>.
              </motion.p>

              <motion.p className="about-body-text" variants={itemVariants}>
                I am currently focused on building real-world projects, expanding my full-stack development skills, and exploring AI-powered applications. My goal is to become a skilled Software Engineer capable of creating impactful digital products and scalable applications.
              </motion.p>

              {/* Passion Cards */}
              <motion.div className="passion-cards" variants={itemVariants}>
                <div className="passion-card glass-card">
                  <Code2 size={20} />
                  <span>Web Development</span>
                </div>
                <div className="passion-card glass-card">
                  <Cpu size={20} />
                  <span>AI &amp; Machine Learning</span>
                </div>
              </motion.div>

              {/* Stats */}
              <motion.h4 className="about-highlights-title" variants={itemVariants}>
                Academic &amp; Tech Highlights:
              </motion.h4>

              <motion.div className="highlights-grid" variants={itemVariants}>
                {stats.map((s) => (
                  <div key={s.label} className="highlight-item glass-card">
                    <span className="highlight-num gradient-text">{s.num}</span>
                    <span className="highlight-label">{s.label}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: Cards */}
            <div className="about-cards-area">
              <motion.div className="info-luxury-card glass-card" variants={itemVariants}>
                <div className="info-card-header">
                  <BookOpen size={20} />
                  <h4 className="info-card-title">Education</h4>
                </div>
                <div className="info-card-body">
                  <div className="info-sub-item">
                    <div className="info-sub-title">B.Tech in Computer Science &amp; Engineering (AI &amp; ML)</div>
                    <div className="info-sub-meta">VTU Affiliated University | 2024 – 2028</div>
                    <div className="info-sub-desc">
                      Specializing in Artificial Intelligence and Machine Learning alongside programming fundamentals, data structures, algorithms, and modern full-stack web development.
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div className="info-luxury-card glass-card" variants={itemVariants}>
                <div className="info-card-header">
                  <Target size={20} />
                  <h4 className="info-card-title">Career Goals</h4>
                </div>
                <div className="info-card-body">
                  <div className="info-sub-item">
                    <div className="info-sub-title">Full-Stack Developer Internship</div>
                    <div className="info-sub-desc">
                      Seeking opportunities to apply technical skills in frontend/backend development, collaborating with industry engineering teams to build scalable platforms.
                    </div>
                  </div>
                  <div className="info-sub-item">
                    <div className="info-sub-title">AI-Powered Product Development</div>
                    <div className="info-sub-desc">
                      Building intelligent web applications that integrate ML models and LLM APIs — combining my web development skills with my AI/ML knowledge.
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
