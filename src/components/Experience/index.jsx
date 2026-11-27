import React, { useState } from 'react';
import { Calendar, Briefcase, GraduationCap, CheckCircle2 } from 'lucide-react';
import './Experience.css';

export default function Experience() {
  const [activeTab, setActiveTab] = useState('career');

  const careerData = [
    {
      date: 'June 2026 - Present',
      title: 'Internshala Student Partner (ISP)',
      company: 'Internshala',
      highlights: [
        'Selected as a student partner to represent the platform and bridge the gap between academic education and professional industry opportunities.',
        'Promoting professional internships, online certification courses, and skill-building opportunities among the college student community.',
        'Organizing and driving campus awareness campaigns in collaboration with the Internshala growth and marketing team.'
      ]
    },
    {
      date: 'June 2025 - Present',
      title: 'Freelance Full-Stack Developer',
      company: 'Self-Employed / Client Projects',
      highlights: [
        'Building responsive frontend layouts using React.js with smooth UX interactions.',
        'Creating custom Express.js servers and REST APIs integrated with MongoDB for database operations.',
        'Developing complete full-stack applications like Weather Hub and Nexus Calculator from design to hosting.'
      ]
    },
    {
      date: 'May 2025 - Present',
      title: 'MERN Stack Developer (Trainee)',
      company: 'Sheryians Coding School & WsCube Tech',
      highlights: [
        'Developing interactive dashboards and single-page apps (SPAs) with complex state management.',
        'Implementing secure user authentication, JWT session verification, and custom server middlewares.',
        'Practicing version control workflows, commit trees, and repository management via Git & GitHub.'
      ]
    },
    {
      date: 'Dec 2024 - Present',
      title: 'Competitive Programmer & Logic Builder',
      company: 'CodeChef & Campus Coding Events',
      highlights: [
        'Solving algorithm challenges using C and JavaScript, earning the Bronze Badge on CodeChef.',
        'Competing in campus hackathons like CodeSprint 2.0, implementing sorting and search logic.',
        'Developing structural concepts of memory management and logical problem solving.'
      ]
    }
  ];

  const educationData = [
    {
      date: '2024 - Present',
      title: 'B.Tech in Computer Science & Engineering',
      company: 'VTU Affiliated University',
      highlights: [
        'Pursuing undergraduate studies in CSE, building strong fundamentals in software engineering, structures, and algorithms.',
        'Actively learning computer networking, object-oriented concepts, and relational databases.'
      ]
    },
    {
      date: 'May 2025 - Mar 2026',
      title: 'MERN Fullstack Web Development',
      company: 'Sheryians Coding School',
      highlights: [
        'Engaged in a 10-month intensive coding bootcamp covering HTML5/CSS3, JavaScript, React.js, Node.js, Express, and MongoDB.',
        'Created and deployed multiple full-stack websites, mastering custom routing, middleware functions, JWT session validation, and database operations.'
      ]
    },
    {
      date: 'Dec 2024 - Feb 2025',
      title: 'C Programming Certification',
      company: 'Sheryians Coding School',
      highlights: [
        'Trained in core programming logic, covering data types, flow structures, scopes, and standard libraries.',
        'Studied pointer operations, memory alignments, custom structure allocations, and basic searching/sorting algorithms.'
      ]
    },
    {
      date: 'June 2025',
      title: 'CodeSprint 2.0 Participation',
      company: 'CodeQueue (TIT Bhopal Campus)',
      highlights: [
        'Successfully competed in the campus coding sprint, solving logical problems under pressure.',
        'Applied sorting, search algorithms, and basic logic implementations to complete multiple challenges.'
      ]
    },
    {
      date: 'June 2025',
      title: 'Problem Solver Bronze Badge',
      company: 'CodeChef',
      highlights: [
        'Recognized for successfully solving 50+ algorithm/syntax challenges on CodeChef.',
        'Practiced memory management, array manipulation, and string operations in competitive scenarios.'
      ]
    },
    {
      date: 'Nov 2025',
      title: 'React Basics Masterclass',
      company: 'WsCube Tech',
      highlights: [
        'Attended a focused masterclass on React hooks, functional component life cycles, and virtual DOM syncing.',
        'Built prototype component layers testing basic state distribution configurations and JSX trees.'
      ]
    },
    {
      date: 'May 2025',
      title: 'AI for Beginners',
      company: 'HP LIFE (HP Foundation)',
      highlights: [
        'Completed the AI introductory path, evaluating technical paradigms, data sets, and automation logic.',
        'Analyzed AI regulatory standards, privacy frameworks, and the ethical responsibilities of software engineers.'
      ]
    },
    {
      date: 'Dec 2025',
      title: 'Git & GitHub Masterclass',
      company: 'WsCube Tech',
      highlights: [
        'Attended a masterclass on version control architectures, commit trees, and branching workflows.',
        'Learned conflict resolution strategies, remote repository integrations, and pull requests.'
      ]
    },
    {
      date: 'Nov 2025',
      title: 'Building An E-Commerce React App',
      company: 'WsCube Tech',
      highlights: [
        'Built a dynamic e-commerce mockup app, learning state routing, props forwarding, and cart state patterns.',
        'Structured modular templates to practice component reusability and event handling.'
      ]
    },
    {
      date: 'May 2026',
      title: 'Future AI Skills',
      company: 'WsCube Tech',
      highlights: [
        'Studied emerging trends in prompt design, pipeline integrations, and automation systems.',
        'Explored structural concepts of AI agent alignment, testing basic API workflows for smart assistance.'
      ]
    },
    {
      date: 'June 2026',
      title: 'Internshala Student Partner (ISP)',
      company: 'Internshala',
      highlights: [
        'Appointed as a campus student partner after a competitive selection process by Internshala.',
        'Authorized to lead student development programs, internship drives, and skill training awareness campaigns.'
      ]
    }
  ];

  const currentTimelineData = activeTab === 'career' ? careerData : educationData;

  return (
    <section id="experience" className="reveal">
      <div className="container">
        <div className="section-glass-wrap">
          <div className="section-header">
            <span className="section-subtitle">04 . Journey</span>
            <h2 className="section-title">Experience & Education</h2>
            <p className="section-description">
              A timeline of my professional roles, contract history, academic milestones, and certifications.
            </p>
          </div>

          {/* Timeline Tabs Toggle */}
          <div className="experience-tabs">
            <button
              className={`filter-btn ${activeTab === 'career' ? 'active' : ''}`}
              onClick={() => setActiveTab('career')}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <Briefcase size={16} />
                <span>Career & Internships</span>
              </span>
            </button>
            <button
              className={`filter-btn ${activeTab === 'education' ? 'active' : ''}`}
              onClick={() => setActiveTab('education')}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <GraduationCap size={16} />
                <span>Education & Certs</span>
              </span>
            </button>
          </div>

          {/* Timeline Trace */}
          <div className="timeline-container">
            <div className="timeline-line"></div>

            {currentTimelineData.map((item, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-dot"></div>
                
                <div className="timeline-content-wrapper">
                  <div className="timeline-card glass-card">
                    <span className="timeline-date">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                        <Calendar size={12} />
                        <span>{item.date}</span>
                      </span>
                    </span>
                    <h3 className="timeline-card-title">{item.title}</h3>
                    <div className="timeline-subtitle">{item.company}</div>

                    <ul className="timeline-list">
                      {item.highlights.map((high, idx) => (
                        <li key={idx} className="timeline-list-item">
                          <CheckCircle2 size={14} />
                          <span>{high}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
