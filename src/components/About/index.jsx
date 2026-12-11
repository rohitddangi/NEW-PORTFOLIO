import { Code2, Cpu, Compass, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import './About.css';

const pillars = [
  {
    icon: Code2,
    title: 'Java & DSA Problem Solving',
    description:
      'Building strong algorithmic thinking, Object-Oriented Programming (OOP) principles, and core data structures in Java alongside C and Python.',
  },
  {
    icon: Compass,
    title: 'Full-Stack Web Engineering',
    description:
      'Designing and shipping responsive, user-friendly interfaces with React, JavaScript, HTML/CSS, and backend APIs using Node.js, Express, and MongoDB.',
  },
  {
    icon: Cpu,
    title: 'AI / ML Exploration',
    description:
      'Studying Artificial Intelligence & Machine Learning fundamentals in my B.Tech CSE (AI & ML) curriculum and exploring practical LLM-powered web workflows.',
  },
];

const targetRoles = [
  'Software Development Internships',
  'Web Development Internships',
  'Full-Stack Developer Roles',
  'Java Developer Roles',
  'AI / ML Opportunities',
  'Campus & Off-Campus Placements',
];

export default function About() {
  return (
    <section id="about" className="portfolio-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">01 / About Me</span>
          <h2 className="section-title">Engineering mindset, continuous learning.</h2>
          <p className="section-description">
            Combining core computer science fundamentals with practical full-stack web development
            to build useful, clean, and reliable software.
          </p>
        </motion.div>

        <div className="about-layout">
          {/* Left Narrative */}
          <motion.div
            className="about-story surface-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="about-lead">
              I&apos;m a 2nd-year B.Tech CSE (AI &amp; ML) student focused on becoming a well-rounded
              Software Developer.
            </h3>

            <p className="about-paragraph">
              My journey in software development sits at the intersection of structured problem
              solving and practical application building. Alongside my coursework, I am actively
              strengthening my foundations in <strong>Java</strong>,{' '}
              <strong>Data Structures and Algorithms (DSA)</strong>, and{' '}
              <strong>Object-Oriented Programming</strong>—complemented by experience in{' '}
              <strong>C</strong> and <strong>Python</strong>.
            </p>

            <p className="about-paragraph">
              On the web side, I enjoy turning ideas into responsive, user-friendly applications
              using <strong>HTML, CSS, JavaScript, and React</strong>, backed by{' '}
              <strong>Node.js, Express, and database fundamentals</strong>. I also have a strong
              interest in <strong>AI and Machine Learning</strong> and enjoy exploring how intelligent
              features can make everyday software more helpful.
            </p>

            <p className="about-paragraph">
              Beyond writing code, I value clear documentation, team collaboration, and actively
              improving my <strong>English and technical communication</strong> so I can contribute
              effectively in engineering discussions, presentations, and real-world software teams.
            </p>

            <div className="about-roles-box">
              <span className="about-roles-label">Opportunities I&apos;m Targeting</span>
              <div className="about-roles-grid">
                {targetRoles.map((role) => (
                  <div key={role} className="about-role-item">
                    <CheckCircle2 size={15} />
                    <span>{role}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Pillars */}
          <div className="about-pillars">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  className="pillar-card surface-card surface-card-interactive"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                >
                  <div className="pillar-icon">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="pillar-title">{item.title}</h3>
                    <p className="pillar-desc">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}

            <motion.div
              className="pillar-card pillar-highlight surface-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: 0.24 }}
            >
              <div className="pillar-icon">
                <Sparkles size={20} />
              </div>
              <div>
                <h3 className="pillar-title">Committed to Continuous Growth</h3>
                <p className="pillar-desc">
                  Consistent practice in algorithmic problem solving, full-stack project builds,
                  and professional communication skills for campus and off-campus engineering roles.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
