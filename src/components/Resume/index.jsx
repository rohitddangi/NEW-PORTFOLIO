import { Download, Printer, Mail, MapPin, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import './Resume.css';

export default function Resume() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume" className="portfolio-section">
      <div className="container">
        <motion.div
          className="section-header no-print"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">07 / Recruiter Access</span>
          <h2 className="section-title">Resume &amp; CV</h2>
          <p className="section-description">
            Download the PDF resume directly or print this structured CV summary in A4 format.
          </p>
        </motion.div>

        <div className="resume-actions no-print">
          <a
            href="/assets/Rohit_Dangi_Resume.pdf"
            download="Rohit_Dangi_Resume.pdf"
            className="btn btn-primary"
          >
            <Download size={17} />
            <span>Download Resume (PDF)</span>
          </a>

          <button type="button" className="btn btn-secondary" onClick={handlePrint}>
            <Printer size={17} />
            <span>Print / Save A4</span>
          </button>
        </div>

        {/* Printable A4 Resume Preview */}
        <div className="resume-sheet surface-card">
          <div className="resume-sheet-header">
            <div>
              <h3 className="resume-name">Rohit Dangi</h3>
              <p className="resume-headline">
                B.Tech CSE (AI &amp; ML) Student &bull; Java, DSA &amp; Full-Stack Web Developer
              </p>
            </div>
            <div className="resume-contact-col">
              <span>
                <MapPin size={13} /> Bhopal, Madhya Pradesh, India
              </span>
              <span>
                <Mail size={13} /> rohitdangi0829@gmail.com
              </span>
              <span>
                <Globe size={13} /> github.com/rohitddangi
              </span>
            </div>
          </div>

          <div className="resume-block">
            <h4 className="resume-block-title">Career Summary</h4>
            <p className="resume-paragraph">
              2nd-year B.Tech Computer Science &amp; Engineering (AI &amp; ML) student focused on
              Software Development, Java, Data Structures &amp; Algorithms (DSA), and Full-Stack Web
              Development. Experienced in building responsive web applications with React,
              JavaScript, Node.js, Express, and MongoDB, and committed to continuous improvement in
              problem solving and professional communication.
            </p>
          </div>

          <div className="resume-block">
            <h4 className="resume-block-title">Core Skills</h4>
            <div className="resume-skills-grid">
              <div>
                <strong>Programming &amp; Problem Solving:</strong> Java, DSA, OOP, Problem Solving,
                C, Python
              </div>
              <div>
                <strong>Web Development:</strong> HTML, CSS, JavaScript, React, Node.js, Express.js,
                MongoDB, REST APIs
              </div>
              <div>
                <strong>UI/UX &amp; Design:</strong> UI/UX Fundamentals, User-Centered Design,
                Responsive Web Design
              </div>
              <div>
                <strong>Professional:</strong> English Communication, Verbal Communication, Team
                Collaboration, Presentation Skills
              </div>
            </div>
          </div>

          <div className="resume-block">
            <h4 className="resume-block-title">Experience &amp; Roles</h4>
            <div className="resume-entry">
              <div className="resume-entry-top">
                <strong>Internshala Student Partner (ISP) &mdash; Internshala</strong>
                <span>June 2026 – Present</span>
              </div>
              <p className="resume-paragraph">
                Representing Internshala on campus, organizing student outreach initiatives, and
                promoting verified internships and technical skill programs.
              </p>
            </div>
            <div className="resume-entry">
              <div className="resume-entry-top">
                <strong>Freelance Full-Stack Developer &mdash; Independent Projects</strong>
                <span>June 2025 – Present</span>
              </div>
              <p className="resume-paragraph">
                Built and deployed responsive React applications and Express/MongoDB backend APIs,
                including Weather Hub and Nexus Calculator.
              </p>
            </div>
            <div className="resume-entry">
              <div className="resume-entry-top">
                <strong>MERN Stack Developer (Trainee) &mdash; Sheryians Coding School</strong>
                <span>May 2025 – Mar 2026</span>
              </div>
              <p className="resume-paragraph">
                Completed a 10-month bootcamp building full-stack web apps with React, Node.js,
                Express, MongoDB, JWT authentication, and Git workflows.
              </p>
            </div>
          </div>

          <div className="resume-block">
            <h4 className="resume-block-title">Education &amp; Credentials</h4>
            <div className="resume-entry">
              <div className="resume-entry-top">
                <strong>
                  B.Tech in Computer Science &amp; Engineering (AI &amp; ML) &mdash; VTU Affiliated
                  University
                </strong>
                <span>2024 – 2028</span>
              </div>
              <p className="resume-paragraph">
                2nd-Year Undergraduate &bull; CodeChef Problem Solver Bronze Badge (50+ problems)
                &bull; CodeSprint 2.0 (TIT Bhopal) &bull; C Programming &amp; MERN Fullstack
                Certifications.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
