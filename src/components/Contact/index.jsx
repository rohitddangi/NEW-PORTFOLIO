import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle } from 'lucide-react';
import { Github, Linkedin } from '../SocialIcons';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import './Contact.css';


export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required.';
    
    // Simple email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required.';
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required.';
    if (!formData.message.trim()) tempErrors.message = 'Message is required.';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');

    try {
      const response = await fetch("https://formsubmit.co/ajax/rohitdangi0829@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _subject: `New Portfolio Message: ${formData.subject}`,
          _captcha: "false"
        }),
      });

      const data = await response.json();

      if (response.ok && data.success === "true") {
        setStatus('success');
        
        // Delighting the recruiter with high-end micro-interactions
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 }
        });
      } else {
        console.error("FormSubmit submission failed:", data);
        setStatus('error');
      }
    } catch (err) {
      console.error("Error submitting contact form:", err);
      setStatus('error');
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setStatus('idle');
  };

  return (
    <section id="contact" className="reveal">
      <div className="container">
        <div className="section-glass-wrap">
          <div className="section-header">
            <span className="section-subtitle">09 . Contact</span>
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-description">
              Have a project in mind, an internship opening, or just want to connect? Send a message and let's work together.
            </p>
          </div>

          <motion.div
            className="contact-grid"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Left Column: Direct Links Panel */}
            <div className="contact-info-panel">
              <h3 className="contact-info-title">Let's connect</h3>
              <p className="contact-info-desc">
                If you prefer traditional channels, feel free to use the contact details listed below or connect with me via social handles.
              </p>

              <div className="contact-methods-list">
                <a href="mailto:rohitdangi0829@gmail.com" className="contact-method-item glass-card">
                  <div className="contact-method-icon">
                    <Mail size={18} />
                  </div>
                  <div className="contact-method-details">
                    <span className="contact-method-label">Email</span>
                    <span className="contact-method-value">rohitdangi0829@gmail.com</span>
                  </div>
                </a>

                <a href="https://www.linkedin.com/in/rohit-dangi-b1806b33a/" target="_blank" rel="noreferrer" className="contact-method-item glass-card">
                  <div className="contact-method-icon">
                    <Linkedin size={18} />
                  </div>
                  <div className="contact-method-details">
                    <span className="contact-method-label">LinkedIn</span>
                    <span className="contact-method-value">linkedin.com/in/rohit-dangi-b1806b33a/</span>
                  </div>
                </a>

                <a href="https://github.com/rohitddangi" target="_blank" rel="noreferrer" className="contact-method-item glass-card">
                  <div className="contact-method-icon">
                    <Github size={18} />
                  </div>
                  <div className="contact-method-details">
                    <span className="contact-method-label">GitHub</span>
                    <span className="contact-method-value">github.com/rohitddangi</span>
                  </div>
                </a>

                <div className="contact-method-item glass-card">
                  <div className="contact-method-icon">
                    <MapPin size={18} />
                  </div>
                  <div className="contact-method-details">
                    <span className="contact-method-label">Location</span>
                    <span className="contact-method-value">Bhopal, Madhya Pradesh, India</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="contact-form-container glass-card">
              {status === 'success' ? (
                <div className="contact-success-card">
                  <div className="success-icon-wrapper">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="success-title">Message Transmitted!</h3>
                  <p className="success-desc">
                    Thank you for reaching out, your message has been received. I will respond to your query within 24 hours.
                  </p>
                  <button className="btn btn-secondary" onClick={handleReset}>
                    <span>Send Another Message</span>
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  {/* Name */}
                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      id="contact-name"
                      placeholder=" "
                      className="form-input"
                      value={formData.name}
                      onChange={handleInputChange}
                      style={errors.name ? { borderColor: 'var(--accent-rose)' } : {}}
                    />
                    <label htmlFor="contact-name" className="form-label">Your Name</label>
                    {errors.name && <span style={{ fontSize: '0.8rem', color: 'var(--accent-rose)', marginTop: '0.25rem', display: 'block' }}>{errors.name}</span>}
                  </div>

                  {/* Email */}
                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      id="contact-email"
                      placeholder=" "
                      className="form-input"
                      value={formData.email}
                      onChange={handleInputChange}
                      style={errors.email ? { borderColor: 'var(--accent-rose)' } : {}}
                    />
                    <label htmlFor="contact-email" className="form-label">Email Address</label>
                    {errors.email && <span style={{ fontSize: '0.8rem', color: 'var(--accent-rose)', marginTop: '0.25rem', display: 'block' }}>{errors.email}</span>}
                  </div>

                  {/* Subject */}
                  <div className="form-group">
                    <input
                      type="text"
                      name="subject"
                      id="contact-subject"
                      placeholder=" "
                      className="form-input"
                      value={formData.subject}
                      onChange={handleInputChange}
                      style={errors.subject ? { borderColor: 'var(--accent-rose)' } : {}}
                    />
                    <label htmlFor="contact-subject" className="form-label">Subject</label>
                    {errors.subject && <span style={{ fontSize: '0.8rem', color: 'var(--accent-rose)', marginTop: '0.25rem', display: 'block' }}>{errors.subject}</span>}
                  </div>

                  {/* Message */}
                  <div className="form-group">
                    <textarea
                      name="message"
                      id="contact-message"
                      placeholder=" "
                      className="form-textarea"
                      value={formData.message}
                      onChange={handleInputChange}
                      style={errors.message ? { borderColor: 'var(--accent-rose)' } : {}}
                    />
                    <label htmlFor="contact-message" className="form-label">Message Details...</label>
                    {errors.message && <span style={{ fontSize: '0.8rem', color: 'var(--accent-rose)', marginTop: '0.25rem', display: 'block' }}>{errors.message}</span>}
                  </div>

                  {status === 'error' && (
                    <div className="form-error-message" style={{ color: 'var(--accent-rose)', fontSize: '0.9rem', textAlign: 'center', marginTop: '-0.5rem' }}>
                      Failed to send message. Please check your connection or access key.
                    </div>
                  )}
 
                  {/* Submit button */}
                  <button
                    type="submit"
                    className="btn btn-primary"
                    style={{ width: '100%', justifyContent: 'center' }}
                    disabled={status === 'sending'}
                  >
                    <Send size={16} />
                    <span>{status === 'sending' ? 'Transmitting Message...' : (status === 'error' ? 'Retry Sending' : 'Send Message')}</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

