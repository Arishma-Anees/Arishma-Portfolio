import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle2, AlertCircle, Copy, Check } from 'lucide-react';
import { GitHubIcon } from './Icons';
import { SITE_CONFIG } from '../data/portfolioData';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (feedback) setFeedback(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFeedback({
        type: 'error',
        text: 'Please fix the highlighted fields before sending.',
      });
      return;
    }

    const subject = encodeURIComponent(`[Portfolio] ${form.subject.trim()}`);
    const body = encodeURIComponent(
      `Hi Arishma,\n\nName: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    const mailtoUrl = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;

    window.location.href = mailtoUrl;

    setFeedback({
      type: 'info',
      text: `Opening your email client to send this message to ${SITE_CONFIG.email}. If it didn't open automatically, you can email directly using the address on the left.`,
    });
    setForm(INITIAL_FORM);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">07 // Get In Touch</span>
          <h2 className="section-title">Let&apos;s Build Something Amazing Together</h2>
          <p className="section-subtitle">
            Have a project idea, collaboration opportunity, or just want to connect? I&apos;d love to hear from you.
          </p>
        </motion.div>

        <div className="contact-grid">
          {/* Contact Info Column */}
          <motion.div
            className="contact-info-col"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
          >
            <div className="contact-card glass-card">
              <h3 className="contact-card-title">Direct Channels</h3>
              <p className="contact-card-sub">
                Feel free to reach out via email or connect on GitHub.
              </p>

              <div className="contact-links-list">
                <div className="contact-channel-item">
                  <div className="channel-icon" aria-hidden="true">
                    <Mail size={19} />
                  </div>
                  <div className="channel-text">
                    <span className="channel-label">Email</span>
                    <a href={`mailto:${SITE_CONFIG.email}`} className="channel-value">
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title="Copy email address"
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                  </button>
                </div>

                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel-item channel-link"
                >
                  <div className="channel-icon" aria-hidden="true">
                    <GitHubIcon size={19} />
                  </div>
                  <div className="channel-text">
                    <span className="channel-label">GitHub</span>
                    <span className="channel-value">github.com/Arishma-Anees</span>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            className="contact-form-col"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <form className="contact-form glass-card" onSubmit={handleSubmit} noValidate>
              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="contact-name" className="form-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    className={`form-input ${errors.name ? 'has-error' : ''}`}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                  />
                  {errors.name && (
                    <span id="err-name" className="field-error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className={`form-input ${errors.email ? 'has-error' : ''}`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                  />
                  {errors.email && (
                    <span id="err-email" className="field-error">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Project inquiry or collaboration"
                  value={form.subject}
                  onChange={handleChange}
                  className={`form-input ${errors.subject ? 'has-error' : ''}`}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'err-subject' : undefined}
                />
                {errors.subject && (
                  <span id="err-subject" className="field-error">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your idea..."
                  value={form.message}
                  onChange={handleChange}
                  className={`form-input form-textarea ${errors.message ? 'has-error' : ''}`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'err-message' : undefined}
                />
                {errors.message && (
                  <span id="err-message" className="field-error">
                    {errors.message}
                  </span>
                )}
              </div>

              {feedback && (
                <div
                  className={`form-feedback ${feedback.type === 'error' ? 'is-error' : 'is-info'}`}
                  role="status"
                >
                  {feedback.type === 'error' ? (
                    <AlertCircle size={18} className="feedback-icon" />
                  ) : (
                    <CheckCircle2 size={18} className="feedback-icon" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              <button type="submit" className="btn btn-primary submit-btn">
                <Send size={16} />
                <span>Send via Email Client</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
