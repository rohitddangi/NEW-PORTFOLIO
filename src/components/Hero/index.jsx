import React, { useState, useEffect } from 'react';
import { Download, Mail, ArrowRight } from 'lucide-react';
import { Github, Linkedin } from '../SocialIcons';
import { motion } from 'framer-motion';
import './Hero.css';

const roles = [
  'Full-Stack Web Developer',
  'AI & ML Enthusiast',
  'React Developer',
  'Problem Solver',
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

const profileVariants = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  const [roleText, setRoleText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(90);

  useEffect(() => {
    let timer;
    const currentFullRole = roles[roleIndex];

    const tick = () => {
      if (!isDeleting) {
        setRoleText(currentFullRole.substring(0, roleText.length + 1));
        setTypingSpeed(90);

        if (roleText === currentFullRole) {
          timer = setTimeout(() => setIsDeleting(true), 1600);
          return;
        }
      } else {
        setRoleText(currentFullRole.substring(0, roleText.length - 1));
        setTypingSpeed(45);

        if (roleText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }

      timer = setTimeout(tick, typingSpeed);
    };

    timer = setTimeout(tick, typingSpeed);
    return () => clearTimeout(timer);
  }, [roleText, isDeleting, roleIndex]);

  const handleScrollClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 70, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="radial-blob blob-purple" />
      <div className="radial-blob blob-cyan" />

      <div className="container">
        <div className="section-glass-wrap hero-grid">

          {/* Left Column: Animated Profile */}
          <motion.div
            className="hero-profile-area"
            variants={profileVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="profile-frame-container">
              <div className="profile-frame-glow" />
              <div className="profile-ring-outer" />
              <div className="profile-ring-inner" />
              <div className="profile-image-wrapper">
                <img
                  src="/assets/profile.png"
                  alt="Rohit Dangi — Full Stack Developer"
                  className="profile-image"
                  onError={(e) => {
                    e.target.src = 'https://ui-avatars.com/api/?name=Rohit+Dangi&background=c5a059&color=000&size=400&bold=true';
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Content */}
          <motion.div
            className="hero-content"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div className="status-badge" variants={itemVariants}>
              <span className="status-dot" />
              <span>Available for Internships & Projects</span>
            </motion.div>

            <motion.span className="hero-subtitle" variants={itemVariants}>
              B.Tech CSE (AI &amp; ML) Student
            </motion.span>

            <motion.h1 className="hero-title gradient-text" variants={itemVariants}>
              Rohit Dangi
            </motion.h1>

            <motion.div className="hero-typing" variants={itemVariants}>
              <span>I am a&nbsp;</span>
              <span className="hero-role-text">{roleText}</span>
              <span className="typing-cursor" />
            </motion.div>

            <motion.p className="hero-description" variants={itemVariants}>
              A passionate B.Tech CSE (AI &amp; ML) student specializing in building responsive, user-friendly, and visually stunning web applications. Continuously improving technical skills and exploring the intersection of Web Development and Artificial Intelligence.
            </motion.p>

            <motion.div className="hero-actions" variants={itemVariants}>
              <a
                href="/assets/Rohit_Dangi_Resume.pdf"
                download="Rohit_Dangi_Resume.pdf"
                className="btn btn-primary"
                aria-label="Download Resume"
              >
                <Download size={18} />
                <span>Download Resume</span>
              </a>
              <button
                className="btn btn-secondary"
                onClick={() => handleScrollClick('contact')}
                aria-label="Contact Me"
              >
                <Mail size={18} />
                <span>Contact Me</span>
              </button>
            </motion.div>

            <motion.div className="hero-socials" variants={itemVariants}>
              <span className="hero-social-label">Connect</span>
              <div className="hero-social-links">
                <a
                  href="https://github.com/rohitddangi"
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon-btn"
                  aria-label="GitHub Profile"
                >
                  <Github size={18} />
                </a>
                <a
                  href="https://www.linkedin.com/in/rohit-dangi-b1806b33a/"
                  target="_blank"
                  rel="noreferrer"
                  className="social-icon-btn"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="mailto:rohitdangi0829@gmail.com"
                  className="social-icon-btn"
                  aria-label="Send Email"
                >
                  <Mail size={18} />
                </a>
              </div>
            </motion.div>

            {/* Scroll CTA */}
            <motion.button
              className="hero-scroll-cta"
              variants={itemVariants}
              onClick={() => handleScrollClick('about')}
              aria-label="Scroll to About section"
            >
              <ArrowRight size={14} />
              <span>Explore my work</span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
