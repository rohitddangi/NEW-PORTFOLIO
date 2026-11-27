import React, { useState, useEffect } from 'react';
import { Briefcase, Award, Code2 } from 'lucide-react';
import './Achievements.css';

// Staggered animated count-up component
function AnimatedCounter({ end, duration = 1500, suffix = '' }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    // 60 frames per second
    const frameRate = 16;
    const totalFrames = duration / frameRate;
    const increment = end / totalFrames;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, frameRate);

    return () => clearInterval(timer);
  }, [end, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function Achievements() {
  const stats = [
    {
      id: 1,
      icon: <Briefcase size={22} />,
      endVal: 15,
      suffix: '+',
      label: 'Projects Completed',
      desc: 'SaaS platforms, Web3 collaborative workspaces, and API configurations deployed.'
    },
    {
      id: 2,
      icon: <Award size={22} />,
      endVal: 9,
      suffix: '+',
      label: 'Certifications & Badges',
      desc: 'Credentials in web development, coding competitions, and algorithmic problem-solving.'
    },
    {
      id: 3,
      icon: <Code2 size={22} />,
      endVal: 20,
      suffix: '+',
      label: 'Coding Challenges',
      desc: 'Basic algorithm design and logical coding challenges completed during coursework.'
    }
  ];

  return (
    <section id="achievements" className="reveal">
      <div className="container">
        <div className="section-glass-wrap">
          <div className="section-header">
            <span className="section-subtitle">02 . Metrics</span>
            <h2 className="section-title">Key Statistics</h2>
            <p className="section-description">
              Quantifiable achievements in full-stack engineering, cloud architecture, and algorithms.
            </p>
          </div>

          <div className="achievements-grid">
            {stats.map((stat) => (
              <div key={stat.id} className="achievement-stat-card glass-card">
                <div className="stat-icon-wrapper">
                  {stat.icon}
                </div>
                <div className="stat-counter-number">
                  <AnimatedCounter end={stat.endVal} suffix={stat.suffix} />
                </div>
                <h3 className="stat-counter-label">{stat.label}</h3>
                <p className="stat-counter-desc">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
