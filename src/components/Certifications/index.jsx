import React from 'react';
import { Award, ExternalLink, ShieldCheck } from 'lucide-react';
import './Certifications.css';

export default function Certifications() {
  const certificationsData = [
    {
      id: 1,
      title: 'MERN Fullstack Web Development',
      issuer: 'Sheryians Coding School',
      date: 'May 2025 - Mar 2026',
      verifyUrl: '/assets/cert_mern.jpg',
      description: [
        'Completed a comprehensive 10-month intensive training program focusing on MongoDB, Express.js, React.js, and Node.js.',
        'Developed production-ready full-stack applications implementing secure session handling, JWT authentication, and custom server middlewares.',
        'Acquired strong understanding of database schema design, asynchronous server architectures, and clean API routing.'
      ]
    },
    {
      id: 2,
      title: 'C Programming Certification',
      issuer: 'Sheryians Coding School',
      date: 'Dec 2024 - Feb 2025',
      verifyUrl: '/assets/cert_c.jpg',
      description: [
        'Finished an intensive bootcamp focused on algorithmic syntax, variables, logical structures, and standard libraries.',
        'Strengthened logic-building and problem-solving skills through hands-on scripting and debugging exercises.',
        'Gained fundamental understanding of memory management, pointer variables, structure templates, and arrays.'
      ]
    },
    {
      id: 3,
      title: 'CodeSprint 2.0 Participation',
      issuer: 'CodeQueue (TIT Bhopal Campus)',
      date: 'June 2025',
      verifyUrl: '/assets/cert_codequeue.jpg',
      description: [
        'Participated in the live competitive programming event CodeSprint 2.0 at Technocrats Institute of Technology.',
        'Applied logic patterns and data structure design concepts to solve programming challenges under time bounds.',
        'Demonstrated strong teamwork, algorithmic adaptability, and rapid debug/testing cycles.'
      ]
    },
    {
      id: 4,
      title: 'Problem Solver Bronze Badge',
      issuer: 'CodeChef',
      date: 'June 2025',
      verifyUrl: '/assets/badge_codechef.jpg',
      description: [
        'Successfully solved 50 algorithm and logic problems on the competitive coding platform CodeChef.',
        'Developed algorithms implementing search optimizations, array patterns, string manipulations, and flow control.',
        'Cultivated a strong problem-solving mindset, focusing on optimal execution times and storage usage.'
      ]
    },
    {
      id: 5,
      title: 'React Basics Masterclass',
      issuer: 'WsCube Tech',
      date: 'Nov 2025',
      verifyUrl: '/assets/cert_wscube.jpg',
      description: [
        'Participated in an intensive masterclass on React.js basics, focusing on functional components and hooks.',
        'Studied JSX syntax structures, prop pass configurations, and component tree hierarchies.',
        'Gained foundational clarity on single page application architectures and virtual DOM rendering principles.'
      ]
    },
    {
      id: 6,
      title: 'AI for Beginners',
      issuer: 'HP LIFE (HP Foundation)',
      date: 'May 2025',
      verifyUrl: '/assets/cert_hplife.jpg',
      description: [
        'Completed the HP LIFE course on Artificial Intelligence, analyzing its impact on modern technology and business.',
        'Studied core AI terminology, data significance, machine learning concepts, and practical everyday use-cases.',
        'Explored the ethical considerations, privacy regulations, and social implications of intelligent automation.'
      ]
    },
    {
      id: 7,
      title: 'Git & GitHub Masterclass',
      issuer: 'WsCube Tech',
      date: 'Dec 2025',
      verifyUrl: '/assets/cert_git.jpg',
      description: [
        'Participated in a 90-minute masterclass focusing on version control using Git and remote collaboration on GitHub.',
        'Studied branch creation, commit workflows, merge strategies, and conflict resolution mechanisms.',
        'Explored repository management, pull requests, and standard open-source contribution patterns.'
      ]
    },
    {
      id: 8,
      title: 'Building An E-Commerce React App',
      issuer: 'WsCube Tech',
      date: 'Nov 2025',
      verifyUrl: '/assets/cert_ecommerce.jpg',
      description: [
        'Participated in a masterclass focusing on building a dynamic e-commerce frontend interface in React.',
        'Implemented product catalog listings, cart state management, and basic router configurations.',
        'Learned structural setups for component synchronization and simulated transaction triggers.'
      ]
    },
    {
      id: 9,
      title: 'Future AI Skills Masterclass',
      issuer: 'WsCube Tech',
      date: 'May 2026',
      verifyUrl: '/assets/cert_aiskills.jpg',
      description: [
        'Completed training focusing on key artificial intelligence competencies and developer tools.',
        'Analyzed core concepts in prompt refinement, automated workflows, and cognitive programming.',
        'Explored structural paradigms to align modern web applications with agentic capabilities.'
      ]
    },
    {
      id: 10,
      title: 'Internshala Student Partner (ISP)',
      issuer: 'Internshala',
      date: 'June 2026',
      verifyUrl: '/assets/cert_internshala.png',
      description: [
        'Selected as an Internshala Student Partner (ISP) to represent the organization and bridge the gap between academia and industry.',
        'Facilitated student awareness of professional internships, online training programs, and career development initiatives.',
        'Collaborated with the growth and marketing teams at Internshala to lead campus campaigns and student engagement initiatives.'
      ]
    }
  ];

  return (
    <section id="certifications" className="reveal">
      <div className="container">
        <div className="section-glass-wrap">
          <div className="section-header">
            <span className="section-subtitle">07 . Verification</span>
            <h2 className="section-title">Certifications</h2>
            <p className="section-description">
              Validated credentials certifying my technical capabilities in full-stack web applications and programming fundamentals.
            </p>
          </div>

          <div className="certifications-grid">
            {certificationsData.map((cert) => (
              <div key={cert.id} className="cert-card glass-card">
                <div className="cert-icon-wrapper">
                  <ShieldCheck size={24} />
                </div>
                <span className="cert-date">{cert.date}</span>
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
                
                {cert.description && (
                  <ul className="cert-description-list">
                    {cert.description.map((desc, idx) => (
                      <li key={idx} className="cert-description-item">{desc}</li>
                    ))}
                  </ul>
                )}
                
                <a 
                  href={cert.verifyUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="cert-verify-link"
                >
                  <span>View Certificate</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
