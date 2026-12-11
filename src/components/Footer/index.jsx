import { Mail, Download } from 'lucide-react';
import { Github, Linkedin } from '../SocialIcons';
import './Footer.css';

const quickLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export default function Footer() {
  const scrollTo = (id) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 72, behavior: 'smooth' });
    }
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-col">
            <a
              href="#home"
              className="footer-brand"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('home');
              }}
            >
              <span className="brand-mark">RD</span>
              <span>Rohit Dangi</span>
            </a>
            <p className="footer-tagline">
              B.Tech CSE (AI &amp; ML) student focused on Java, Data Structures &amp; Algorithms,
              and modern Full-Stack Web Development.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="footer-nav">
            {quickLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="footer-nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.id);
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-socials">
            <a
              href="/assets/Rohit_Dangi_Resume.pdf"
              download="Rohit_Dangi_Resume.pdf"
              className="icon-link-btn"
              aria-label="Download Resume"
              title="Download Resume"
            >
              <Download size={17} />
            </a>
            <a
              href="https://github.com/rohitddangi"
              target="_blank"
              rel="noreferrer"
              className="icon-link-btn"
              aria-label="GitHub"
              title="GitHub"
            >
              <Github size={17} />
            </a>
            <a
              href="https://www.linkedin.com/in/rohit-dangi-b1806b33a/"
              target="_blank"
              rel="noreferrer"
              className="icon-link-btn"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Linkedin size={17} />
            </a>
            <a
              href="mailto:rohitdangi0829@gmail.com"
              className="icon-link-btn"
              aria-label="Email"
              title="Email"
            >
              <Mail size={17} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Rohit Dangi. All rights reserved.</p>
          <p className="footer-location">Bhopal, Madhya Pradesh, India</p>
        </div>
      </div>
    </footer>
  );
}
