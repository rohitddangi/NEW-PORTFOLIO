import React from 'react';
import { Download, Printer, Mail, MapPin, Globe } from 'lucide-react';
import './Resume.css';

export default function Resume() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume" className="reveal">
      <div className="container">
        <div className="section-glass-wrap">
          <div className="section-header">
            <span className="section-subtitle">09 . Recruiter Access</span>
            <h2 className="section-title">Resume & CV</h2>
            <p className="section-description">
              Review my professional qualifications. You can export this CV directly to a clean A4 PDF or print it using the actions below.
            </p>
          </div>

          {/* Action Panel */}
          <div className="resume-action-bar">
            <button className="btn btn-primary" onClick={handlePrint}>
              <Printer size={18} />
              <span>Print CV / Save PDF</span>
            </button>
            <a
              href="/assets/resume.pdf"
              download
              className="btn btn-secondary"
              onClick={(e) => {
                // Prevent default click if no file exists, fail gracefully
                console.warn('PDF download template not configured. Defaulting to print mode.');
              }}
            >
              <Download size={18} />
              <span>Download Mock CV</span>
            </a>
          </div>

          {/* Resume Preview Grid (Printed directly as A4) */}
          <div className="resume-preview-frame glass-card">
            <div className="resume-header">
              <div className="resume-identity">
                <h3>Rohit</h3>
                <span>B.Tech Student &amp; Web Developer</span>
              </div>
              <div className="resume-contact-info">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                  <MapPin size={12} />
                  <span>Bhopal, Madhya Pradesh, India</span>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Mail size={12} />
                  <span>rohitdangi0829@gmail.com</span>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Globe size={12} />
                  <span>https://github.com/rohitddangi</span>
                </span>
              </div>
            </div>

            {/* Professional Summary */}
            <div className="resume-section">
              <h4 className="resume-section-title">Professional Summary</h4>
              <p className="resume-exp-desc">
                Passionate and dedicated 2nd-year B.Tech student with a strong interest in software development and modern web technologies. Experienced in building responsive, user-friendly, and visually appealing web applications with HTML, CSS, JavaScript, React, and Node.js. Eager to secure internships and gain practical industry experience while strengthening programming and problem-solving fundamentals (C, Java, Python).
              </p>
            </div>

            {/* Core Technologies */}
            <div className="resume-section">
              <h4 className="resume-section-title">Core Technologies</h4>
              <div className="resume-skills-list">
                <span className="resume-skill-badge">HTML5 &amp; CSS3</span>
                <span className="resume-skill-badge">JavaScript (ES6+)</span>
                <span className="resume-skill-badge">React.js</span>
                <span className="resume-skill-badge">Node.js</span>
                <span className="resume-skill-badge">C Programming</span>
                <span className="resume-skill-badge">Core Java</span>
                <span className="resume-skill-badge">Basic Python</span>
                <span className="resume-skill-badge">Express.js</span>
                <span className="resume-skill-badge">MongoDB</span>
                <span className="resume-skill-badge">Git &amp; GitHub</span>
                <span className="resume-skill-badge">Postman / APIs</span>
              </div>
            </div>

            {/* Professional Experience */}
            <div className="resume-section">
              <h4 className="resume-section-title">Academic &amp; Freelance Experience</h4>

              <div className="resume-exp-item">
                <div className="resume-exp-title-row">
                  <span>Web Developer (Freelance)</span>
                  <span>Bhopal, Madhya Pradesh, India</span>
                </div>
                <div className="resume-exp-meta">
                  <span>Independent Client Projects</span>
                  <span>June 2024 - Present</span>
                </div>
                <p className="resume-exp-desc">
                  Developed responsive, user-friendly frontend templates and dashboards for small business clients. Configured simple express servers and database schemas to manage customer contact records and static page configurations.
                </p>
              </div>

              <div className="resume-exp-item">
                <div className="resume-exp-title-row">
                  <span>Open Source Developer</span>
                  <span>Bhopal, Madhya Pradesh, India</span>
                </div>
                <div className="resume-exp-meta">
                  <span>Coding Communities</span>
                  <span>Nov 2023 - May 2024</span>
                </div>
                <p className="resume-exp-desc">
                  Contributed code to open source developer utilities, refining CSS layout rules, fixing navigation issues, and learning industry git workflows and conflict resolutions.
                </p>
              </div>
            </div>

            {/* Education */}
            <div className="resume-section">
              <h4 className="resume-section-title">Education &amp; Credentials</h4>

              <div className="resume-exp-item">
                <div className="resume-exp-title-row">
                  <span>B.Tech in Computer Science &amp; Engineering</span>
                  <span>VTU Affiliated University</span>
                </div>
                <div className="resume-exp-meta">
                  <span>2nd-Year Student (Graduation: 2028)</span>
                  <span>2024 - 2028</span>
                </div>
              </div>

              <div className="resume-exp-item">
                <div className="resume-exp-title-row">
                  <span>MERN Fullstack Web Development Certificate</span>
                  <span>Sheryians Coding School</span>
                </div>
                <div className="resume-exp-meta">
                  <span>Bootcamp Training Program</span>
                  <span>May 2025 - Mar 2026</span>
                </div>
              </div>

              <div className="resume-exp-item">
                <div className="resume-exp-title-row">
                  <span>C Programming Certificate</span>
                  <span>Sheryians Coding School</span>
                </div>
                <div className="resume-exp-meta">
                  <span>Training Certificate</span>
                  <span>Dec 2024 - Feb 2025</span>
                </div>
              </div>

              <div className="resume-exp-item">
                <div className="resume-exp-title-row">
                  <span>CodeSprint 2.0 Participation Certificate</span>
                  <span>CodeQueue (TIT Bhopal Campus)</span>
                </div>
                <div className="resume-exp-meta">
                  <span>Competitive Coding Event</span>
                  <span>June 2025</span>
                </div>
              </div>

              <div className="resume-exp-item">
                <div className="resume-exp-title-row">
                  <span>Problem Solver Bronze Badge</span>
                  <span>CodeChef</span>
                </div>
                <div className="resume-exp-meta">
                  <span>50+ Problems Solved</span>
                  <span>June 2025</span>
                </div>
              </div>

              <div className="resume-exp-item">
                <div className="resume-exp-title-row">
                  <span>React Basics Masterclass</span>
                  <span>WsCube Tech</span>
                </div>
                <div className="resume-exp-meta">
                  <span>90-Minute Technical Masterclass</span>
                  <span>Nov 2025</span>
                </div>
              </div>

              <div className="resume-exp-item">
                <div className="resume-exp-title-row">
                  <span>AI for Beginners Certificate</span>
                  <span>HP LIFE (HP Foundation)</span>
                </div>
                <div className="resume-exp-meta">
                  <span>AI Core Concepts & Ethics</span>
                  <span>May 2025</span>
                </div>
              </div>

              <div className="resume-exp-item">
                <div className="resume-exp-title-row">
                  <span>Git &amp; GitHub Masterclass</span>
                  <span>WsCube Tech</span>
                </div>
                <div className="resume-exp-meta">
                  <span>Version Control &amp; Collaboration</span>
                  <span>Dec 2025</span>
                </div>
              </div>

              <div className="resume-exp-item">
                <div className="resume-exp-title-row">
                  <span>Building An E-Commerce React App</span>
                  <span>WsCube Tech</span>
                </div>
                <div className="resume-exp-meta">
                  <span>Functional React Components &amp; State</span>
                  <span>Nov 2025</span>
                </div>
              </div>

              <div className="resume-exp-item">
                <div className="resume-exp-title-row">
                  <span>Future AI Skills Certificate</span>
                  <span>WsCube Tech</span>
                </div>
                <div className="resume-exp-meta">
                  <span>AI Agentic Trends &amp; Workflows</span>
                  <span>May 2026</span>
                </div>
              </div>

              <div className="resume-exp-item">
                <div className="resume-exp-title-row">
                  <span>Internshala Student Partner (ISP)</span>
                  <span>Internshala</span>
                </div>
                <div className="resume-exp-meta">
                  <span>Student Partner Program Selection</span>
                  <span>June 2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
