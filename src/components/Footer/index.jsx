import React from 'react';
import { Mail, MapPin } from 'lucide-react';
import { Github, Linkedin } from '../SocialIcons';
import './Footer.css';

export default function Footer() {
  const handleLogoClick = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleNavClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const topOffset = el.offsetTop - 70;
      window.scrollTo({
        top: topOffset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-brand-title" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
              <span className="gradient-text">Rohit Dangi</span>
              <span className="logo-dot" />
            </div>
            <p className="footer-brand-desc">
              Building premium, highly interactive, and production-ready digital solutions for modern companies. Focused on clean code and exceptional user experience.
            </p>
            <div className="footer-socials">
              <a href="https://github.com/rohitddangi" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href="https://www.linkedin.com/in/rohit-dangi-b1806b33a/" target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href="mailto:rohitdangi0829@gmail.com" className="social-icon-btn" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-col-links">
              <li><a href="#about" onClick={(e) => { e.preventDefault(); handleNavClick('about'); }}>About Me</a></li>
              <li><a href="#skills" onClick={(e) => { e.preventDefault(); handleNavClick('skills'); }}>Skills</a></li>
              <li><a href="#projects" onClick={(e) => { e.preventDefault(); handleNavClick('projects'); }}>Projects</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); handleNavClick('services'); }}>Services</a></li>
              <li><a href="#experience" onClick={(e) => { e.preventDefault(); handleNavClick('experience'); }}>Timeline</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">Recruiter Quick links</h4>
            <ul className="footer-col-links">
              <li><a href="#github" onClick={(e) => { e.preventDefault(); handleNavClick('github'); }}>GitHub Stats</a></li>
              <li><a href="#resume" onClick={(e) => { e.preventDefault(); handleNavClick('resume'); }}>Resume / CV</a></li>
              <li><a href="#contact" onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }}>Get In Touch</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">Contact</h4>
            <div className="footer-contact-details">
              <div className="footer-contact-item">
                <Mail size={16} />
                <span>rohitdangi0829@gmail.com</span>
              </div>
              <div className="footer-contact-item">
                <MapPin size={16} />
                <span>Bhopal, Madhya Pradesh, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Rohit Dangi. All rights reserved.</p>
          <p className="footer-credit">
            Designed &amp; Developed with <span>❤</span> by Rohit Dangi
          </p>
        </div>
      </div>
    </footer>
  );
}
