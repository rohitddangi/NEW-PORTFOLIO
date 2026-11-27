import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Layout, Brain, Smartphone } from 'lucide-react';
import './Services.css';

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    description: 'End-to-end web applications built with modern technologies. From architecture to deployment — fast, scalable, and production-ready.',
    tags: ['React', 'Node.js', 'APIs', 'Databases'],
    gradient: 'from-gold-light to-gold-dark',
  },
  {
    icon: Layout,
    title: 'Frontend Development',
    description: 'Pixel-perfect, responsive UIs that delight users. Component-driven architecture with smooth animations and accessibility built in.',
    tags: ['React.js', 'CSS3', 'Framer Motion', 'Tailwind'],
    gradient: 'from-gold-dark to-gold-light',
  },
  {
    icon: Brain,
    title: 'AI-Powered Applications',
    description: 'Integrating AI/ML capabilities into web apps — chatbots, intelligent dashboards, prediction models, and LLM-powered features.',
    tags: ['Python', 'LLM APIs', 'TensorFlow', 'OpenAI'],
    gradient: 'from-gold-light to-gold-dark',
  },
  {
    icon: Smartphone,
    title: 'Responsive Design',
    description: 'Flawless experiences across all devices. Mobile-first thinking with adaptive layouts, touch-friendly interactions, and zero overflow issues.',
    tags: ['Mobile-First', 'CSS Grid', 'Flexbox', 'Media Queries'],
    gradient: 'from-gold-dark to-gold-light',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Services() {
  return (
    <section id="services" className="reveal">
      <div className="container">
        <div className="section-glass-wrap">
          <div className="section-header">
            <span className="section-subtitle">05 . What I Offer</span>
            <h2 className="section-title">My Services</h2>
            <p className="section-description">
              From concept to deployment — I build digital products that look stunning, perform flawlessly, and solve real problems.
            </p>
          </div>

          <motion.div
            className="services-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={idx}
                  className="service-card glass-card"
                  variants={cardVariants}
                  whileHover={{ y: -6, transition: { duration: 0.3 } }}
                >
                  <div className="service-icon-wrap">
                    <Icon size={26} />
                  </div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc">{service.description}</p>
                  <div className="service-tags">
                    {service.tags.map((tag) => (
                      <span key={tag} className="service-tag">{tag}</span>
                    ))}
                  </div>
                  <div className="service-glow" />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
