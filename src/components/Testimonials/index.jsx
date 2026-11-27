import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Testimonials.css';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const autoSlideTimerRef = useRef(null);

  const testimonialsData = [
    {
      id: 1,
      quote: "Rohit delivered our SaaS portal ahead of schedule. The dashboard analytics load in milliseconds, and the UI animations are highly polished. Our customer session times increased by 20% within weeks.",
      name: 'Sarah Jenkins',
      role: 'Lead Product Manager',
      company: 'CloudSync Corp',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120'
    },
    {
      id: 2,
      quote: "A talented full-stack engineer who understands code performance. The Express server API routing and database queries Rohit designed helped optimize our server load by 35%. Highly recommended.",
      name: 'David Chen',
      role: 'Engineering Director',
      company: 'FinStream Ltd',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120'
    },
    {
      id: 3,
      quote: "Collaborating with Rohit was seamless. He has an outstanding eye for modern design trends, communicates clearly, and takes feedback constructively. The final build feels extremely premium.",
      name: 'Elena Rostova',
      role: 'Founder & CEO',
      company: 'AeroMedia Agency',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=120'
    }
  ];

  const startAutoSlide = () => {
    stopAutoSlide();
    autoSlideTimerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 6000); // 6s duration per slide
  };

  const stopAutoSlide = () => {
    if (autoSlideTimerRef.current) {
      clearInterval(autoSlideTimerRef.current);
    }
  };

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, []);

  const handlePrev = () => {
    stopAutoSlide();
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
    startAutoSlide();
  };

  const handleNext = () => {
    stopAutoSlide();
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
    startAutoSlide();
  };

  const handleDotClick = (index) => {
    stopAutoSlide();
    setCurrentIndex(index);
    startAutoSlide();
  };

  const activeTestimonial = testimonialsData[currentIndex];

  return (
    <section id="testimonials" className="reveal">
      <div className="container">
        <div className="section-glass-wrap">
          <div className="section-header">
            <span className="section-subtitle">06 . Endorsements</span>
            <h2 className="section-title">Client Testimonials</h2>
            <p className="section-description">
              What clients and engineering leads say about working with me.
            </p>
          </div>

          <div 
            className="testimonials-container"
            onMouseEnter={stopAutoSlide}
            onMouseLeave={startAutoSlide}
          >
            {/* Previous Arrow */}
            <button 
              className="carousel-btn carousel-btn-prev" 
              onClick={handlePrev}
              aria-label="Previous Testimonial"
            >
              <ChevronLeft size={22} />
            </button>

            {/* Carousel viewport slide card */}
            <div className="testimonial-carousel glass-card">
              <div className="testimonial-card-slide">
                <p className="testimonial-quote">
                  {activeTestimonial.quote}
                </p>
                
                <div className="testimonial-author">
                  <img 
                    src={activeTestimonial.avatar} 
                    alt={activeTestimonial.name} 
                    className="testimonial-avatar"
                  />
                  <h3 className="testimonial-name">{activeTestimonial.name}</h3>
                  <span className="testimonial-role">{activeTestimonial.role}</span>
                  <span className="testimonial-company">{activeTestimonial.company}</span>
                </div>
              </div>
            </div>

            {/* Next Arrow */}
            <button 
              className="carousel-btn carousel-btn-next" 
              onClick={handleNext}
              aria-label="Next Testimonial"
            >
              <ChevronRight size={22} />
            </button>

            {/* Slider Indicators dots */}
            <div className="carousel-indicators">
              {testimonialsData.map((_, idx) => (
                <button
                  key={idx}
                  className={`indicator-dot ${currentIndex === idx ? 'active' : ''}`}
                  onClick={() => handleDotClick(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
