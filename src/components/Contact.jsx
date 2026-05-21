import React, { useState } from 'react';
import { Mail, Phone, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('Please fill in all the fields.');
      return;
    }
    // Mock successful submission
    setStatus('Connection request initiated. I will review and reply soon!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" style={styles.section}>
      {/* Title */}
      <div style={styles.sectionHeader}>
        <span className="mono-label">[ 06 / CONNECTIONS ]</span>
        <h2 style={styles.sectionTitle}>START A CONVERSATION</h2>
      </div>

      {/* Grid container */}
      <div style={styles.contactGrid}>
        
        {/* Left Side: Personal Info */}
        <div style={styles.infoCol}>
          <p style={styles.invitationText}>
            Let's build something meaningful together. Whether you are looking to hire a full-stack engineer, swap opinions on Java Spring architectures, talk about machine learning models, or discuss graphic design grids, my inbox is open.
          </p>

          <div style={styles.connectionsList}>
            {/* Email */}
            <a href="mailto:anushkachaurasia81@gmail.com" style={styles.connectionCard}>
              <Mail size={16} style={{ color: 'var(--color-accent-mint)' }} />
              <div style={styles.connectionDetail}>
                <span style={styles.connLabel}>EMAIL ADDRESS</span>
                <span style={styles.connValue}>anushkachaurasia81@gmail.com</span>
              </div>
            </a>

            {/* Phone */}
            <a href="tel:+919123144327" style={styles.connectionCard}>
              <Phone size={16} style={{ color: 'var(--color-accent-indigo)' }} />
              <div style={styles.connectionDetail}>
                <span style={styles.connLabel}>PHONE NUMBER</span>
                <span style={styles.connValue}>+91 9123144327</span>
              </div>
            </a>

            {/* LinkedIn */}
            <a href="https://www.linkedin.com/in/anushka-chaurasia/" target="_blank" rel="noreferrer" style={styles.connectionCard}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-accent-sunset)', flexShrink: 0 }}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              <div style={styles.connectionDetail}>
                <span style={styles.connLabel}>LINKEDIN</span>
                <span style={styles.connValue}>linkedin.com/in/anushka-chaurasia</span>
              </div>
            </a>

            {/* GitHub */}
            <a href="https://github.com/Anushka-chaurasia-prog" target="_blank" rel="noreferrer" style={styles.connectionCard}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-text-title)', flexShrink: 0 }}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
              <div style={styles.connectionDetail}>
                <span style={styles.connLabel}>GITHUB PROFILE</span>
                <span style={styles.connValue}>github.com/Anushka-chaurasia-prog</span>
              </div>
            </a>
          </div>
        </div>

        {/* Right Side: Form */}
        <div style={styles.formCol}>
          <form onSubmit={handleSubmit} style={styles.form}>
            {/* Name */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>[ INPUT_NAME ]</label>
              <input 
                type="text" 
                placeholder="What should I call you?"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={styles.input}
              />
            </div>

            {/* Email */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>[ INPUT_EMAIL ]</label>
              <input 
                type="email" 
                placeholder="Where should I reply?"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={styles.input}
              />
            </div>

            {/* Message */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>[ INPUT_MESSAGE ]</label>
              <textarea 
                rows="5"
                placeholder="Tell me about your project, idea, or role..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                style={styles.textarea}
              />
            </div>

            {/* Submit */}
            <button type="submit" className="magnetic-btn magnetic-btn-primary" style={styles.submitBtn}>
              <span>dispatch_message()</span> <Send size={12} />
            </button>

            {status && (
              <div style={{ 
                ...styles.statusMessage, 
                color: status.includes('initiated') ? 'var(--color-accent-mint)' : 'var(--color-accent-sunset)'
              }}>
                {status}
              </div>
            )}
          </form>
        </div>

      </div>

      {/* Footer credits */}
      <footer style={styles.footer}>
        <div className="editorial-line" style={{ marginBottom: '30px' }}></div>
        <div style={styles.footerRow}>
          <span style={styles.footerMono}>DESIGNED & ENGINEERED BY ANUSHKA CHAURASIA / © 2026</span>
          <span style={styles.footerMono}>REACT_VITE_CANVAS_V1.0</span>
        </div>
      </footer>
    </section>
  );
};

const styles = {
  section: {
    padding: '80px 0 40px 0',
  },
  sectionHeader: {
    marginBottom: '48px',
  },
  sectionTitle: {
    fontSize: 'clamp(24px, 4vw, 36px)',
    marginTop: '8px',
  },
  contactGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '60px',
  },
  infoCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '30px',
  },
  invitationText: {
    fontSize: '15px',
    lineHeight: '1.7',
    color: 'var(--color-text-body)',
    fontWeight: '300',
  },
  connectionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  connectionCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    border: '1px solid var(--color-border-grid)',
    padding: '16px',
    backgroundColor: 'var(--color-card-glass)',
    transition: 'var(--transition-fast)',
  },
  connectionDetail: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  connLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--color-text-muted)',
    letterSpacing: '0.05em',
  },
  connValue: {
    fontSize: '13px',
    fontWeight: '500',
    color: 'var(--color-text-title)',
  },
  formCol: {
    backgroundColor: 'var(--color-card-glass)',
    border: '1px solid var(--color-border-grid)',
    padding: '30px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--color-text-muted)',
    letterSpacing: '0.05em',
  },
  input: {
    fontFamily: 'var(--font-body)',
    fontSize: '14px',
    backgroundColor: 'var(--color-canvas-bg)',
    border: '1px solid var(--color-border-grid)',
    color: 'var(--color-text-title)',
    padding: '12px 16px',
    transition: 'var(--transition-fast)',
    borderRadius: '0px',
    outline: 'none',
  },
  textarea: {
    fontFamily: 'var(--font-body)',
    fontSize: '14px',
    backgroundColor: 'var(--color-canvas-bg)',
    border: '1px solid var(--color-border-grid)',
    color: 'var(--color-text-title)',
    padding: '12px 16px',
    transition: 'var(--transition-fast)',
    borderRadius: '0px',
    outline: 'none',
    resize: 'vertical',
  },
  submitBtn: {
    alignSelf: 'flex-start',
    borderRadius: '0px',
  },
  statusMessage: {
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    marginTop: '10px',
  },
  footer: {
    marginTop: '80px',
  },
  footerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '12px',
  },
  footerMono: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--color-text-muted)',
  },
};

export default Contact;
