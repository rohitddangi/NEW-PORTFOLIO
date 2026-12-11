import { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle, Copy, Check } from 'lucide-react';
import { Github, Linkedin } from '../SocialIcons';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Please enter your name.';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) tempErrors.subject = 'Please add a subject.';
    if (!formData.message.trim()) tempErrors.message = 'Please enter your message.';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('rohitdangi0829@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback ignored cleanly
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');
    try {
      const response = await fetch('https://formsubmit.co/ajax/rohitdangi0829@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          _subject: `Portfolio Inquiry: ${formData.subject}`,
          _captcha: 'false',
        }),
      });

      const data = await response.json();
      if (response.ok && (data.success === 'true' || data.success === true)) {
        setStatus('success');
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.65 },
        });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setStatus('idle');
  };

  return (
    <section id="contact" className="portfolio-section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">08 / Contact</span>
          <h2 className="section-title">Let&apos;s connect about opportunities.</h2>
          <p className="section-description">
            Available for Software Development Internships, Web Development roles, Java Developer
            positions, and collaborative projects. Reach out directly or send a quick message.
          </p>
        </motion.div>

        <div className="contact-layout">
          {/* Left: Direct Channels */}
          <div className="contact-channels">
            <div className="contact-card surface-card">
              <div className="contact-item-head">
                <div className="contact-icon-wrap">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="contact-label">Email</span>
                  <a href="mailto:rohitdangi0829@gmail.com" className="contact-value">
                    rohitdangi0829@gmail.com
                  </a>
                </div>
                <button
                  type="button"
                  className="copy-email-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <a
              href="https://www.linkedin.com/in/rohit-dangi-b1806b33a/"
              target="_blank"
              rel="noreferrer"
              className="contact-card surface-card surface-card-interactive"
            >
              <div className="contact-item-head">
                <div className="contact-icon-wrap">
                  <Linkedin size={18} />
                </div>
                <div>
                  <span className="contact-label">LinkedIn</span>
                  <span className="contact-value">linkedin.com/in/rohit-dangi-b1806b33a</span>
                </div>
              </div>
            </a>

            <a
              href="https://github.com/rohitddangi"
              target="_blank"
              rel="noreferrer"
              className="contact-card surface-card surface-card-interactive"
            >
              <div className="contact-item-head">
                <div className="contact-icon-wrap">
                  <Github size={18} />
                </div>
                <div>
                  <span className="contact-label">GitHub</span>
                  <span className="contact-value">github.com/rohitddangi</span>
                </div>
              </div>
            </a>

            <div className="contact-card surface-card">
              <div className="contact-item-head">
                <div className="contact-icon-wrap">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="contact-label">Location</span>
                  <span className="contact-value">Bhopal, Madhya Pradesh, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="contact-form-panel surface-card">
            {status === 'success' ? (
              <div className="contact-success">
                <div className="success-badge">
                  <CheckCircle size={28} />
                </div>
                <h3>Message Sent</h3>
                <p>
                  Thank you for reaching out. Your message has been delivered and I&apos;ll get back
                  to you as soon as possible.
                </p>
                <button type="button" className="btn btn-secondary" onClick={handleReset}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row-2">
                  <div className="field-group">
                    <label htmlFor="contact-name" className="field-label">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder="Recruiter or Hiring Manager"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`field-input ${errors.name ? 'has-error' : ''}`}
                    />
                    {errors.name && <span className="field-error">{errors.name}</span>}
                  </div>

                  <div className="field-group">
                    <label htmlFor="contact-email" className="field-label">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`field-input ${errors.email ? 'has-error' : ''}`}
                    />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="contact-subject" className="field-label">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder="Internship / Role / Project Inquiry"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className={`field-input ${errors.subject ? 'has-error' : ''}`}
                  />
                  {errors.subject && <span className="field-error">{errors.subject}</span>}
                </div>

                <div className="field-group">
                  <label htmlFor="contact-message" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Share details about the role, team, or project..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`field-textarea ${errors.message ? 'has-error' : ''}`}
                  />
                  {errors.message && <span className="field-error">{errors.message}</span>}
                </div>

                {status === 'error' && (
                  <p className="form-error-banner">
                    Unable to send right now. Please try emailing directly at{' '}
                    <a href="mailto:rohitdangi0829@gmail.com">rohitdangi0829@gmail.com</a>.
                  </p>
                )}

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  disabled={status === 'sending'}
                >
                  <Send size={16} />
                  <span>{status === 'sending' ? 'Sending Message...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
