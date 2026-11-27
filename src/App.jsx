import React, { useEffect } from 'react';
import Background from './components/Background';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import GitHubStats from './components/GitHubStats';
import Certifications from './components/Certifications';
import Achievements from './components/Achievements';
import Testimonials from './components/Testimonials';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Services from './components/Services';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';

import Lenis from 'lenis';
import './App.css';

export default function App() {
  useEffect(() => {
    // Lenis smooth scroll — tuned for cinematic responsiveness
    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
      wheelMultiplier: 1.2,
      touchMultiplier: 2,
    });

    let rafId;
    const tick = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    // Scroll reveal with IntersectionObserver
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      revealEls.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      {/* Utilities */}
      <CustomCursor />
      <BackToTop />

      {/* Particle Background */}
      <Background />

      {/* Sticky Header */}
      <Navbar />

      {/* Main Content */}
      <main className="container" style={{ position: 'relative', zIndex: 5 }}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Experience />
        <GitHubStats />
        <Certifications />
        <Achievements />
        <Testimonials />
        <Resume />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
