import React from 'react';
import { X, Printer, Briefcase, Calendar, Award, BookOpen, Mail, Phone, ExternalLink } from 'lucide-react';

const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={styles.modalOverlay} onClick={onClose}>
      {/* Modal Card */}
      <div style={styles.modalCard} onClick={(e) => e.stopPropagation()}>
        
        {/* Header Action Row */}
        <div style={styles.actionHeader}>
          <div style={styles.actionsLeft}>
            <Printer size={16} style={{ color: 'var(--color-accent-mint)' }} />
            <span style={styles.actionText}>RECRUITER PORTAL / ACTIVE CV</span>
          </div>
          <div style={styles.actionsRight}>
            <button onClick={handlePrint} className="magnetic-btn magnetic-btn-primary" style={styles.printBtn}>
              <Printer size={13} />
              <span>Print / Save PDF</span>
            </button>
            <button onClick={onClose} style={styles.closeBtn} aria-label="Close modal">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Printable/Scrollable Resume Sheet */}
        <div className="resume-print-wrapper" style={styles.resumeSheet}>
          
          {/* Resume Title Header */}
          <div style={styles.resumeHeader}>
            <div style={styles.headerInfo}>
              <h1 style={styles.candidateName}>ANUSHKA CHAURASIA</h1>
              <p style={styles.candidateTitle}>SOFTWARE ENGINEER & FULL-STACK SYSTEM DESIGNER</p>
              <p style={styles.candidateLocation}>Noida, Uttar Pradesh, India · Open to Hybrid & Remote</p>
            </div>
            
            <div style={styles.headerContacts}>
              <a href="mailto:anushkachaurasia81@gmail.com" style={styles.contactItem}>
                <Mail size={12} style={{ color: 'var(--color-accent-mint)' }} />
                <span>anushkachaurasia81@gmail.com</span>
              </a>
              <a href="tel:+919123144327" style={styles.contactItem}>
                <Phone size={12} style={{ color: 'var(--color-accent-indigo)' }} />
                <span>+91 9123144327</span>
              </a>
              <a href="https://linkedin.com/in/anushka-chaurasia" target="_blank" rel="noreferrer" style={styles.contactItem}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-accent-sunset)', flexShrink: 0 }}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                <span>linkedin.com/in/anushka-chaurasia</span>
              </a>
              <a href="https://github.com/Anushka-chaurasia-prog" target="_blank" rel="noreferrer" style={styles.contactItem}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-text-title)', flexShrink: 0 }}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
                <span>github.com/Anushka-chaurasia-prog</span>
              </a>
            </div>
          </div>

          <div style={styles.divider}></div>

          {/* Core Profile Narrative */}
          <div style={styles.sectionBlock}>
            <span style={styles.monoHeading}>[ PROFESSIONAL_SUMMARY ]</span>
            <p style={styles.summaryText}>
              Goal-driven Software Engineer specializing in enterprise Java systems, microservices backends, and responsive React web interfaces. Proven experience building scalable full-stack pipelines at Accenture, managing active open-source integrations in multi-million user mobile clients (Mattermost), and designing robust system architectures. Semi-finalist in Google Girl Hackathon and author of published machine learning research (IEEE).
            </p>
          </div>

          <div style={styles.divider}></div>

          {/* Split Layout: Left Col (Exp/Edu), Right Col (Projects/Skills) */}
          <div style={styles.columnsGrid}>
            
            {/* Left Column: Careers & Schooling */}
            <div style={styles.colLeft}>
              
              {/* Professional Experience */}
              <div style={styles.subSection}>
                <span style={styles.monoHeading}>[ PROFESSIONAL_TIMELINE ]</span>
                
                {/* Accenture */}
                <div style={styles.timelineCard}>
                  <div style={styles.cardHeader}>
                    <h3 style={styles.cardTitle}>Software Engineer (FTE)</h3>
                    <span style={styles.cardMeta}>Jan 2025 - Present</span>
                  </div>
                  <h4 style={styles.cardCompany}>Accenture India · Noida / Gurugram</h4>
                  <ul style={styles.cardBulletList}>
                    <li>Developed responsive client analytics dashboards and internal React components, reducing manual processing cycles by 40%.</li>
                    <li>Designed operational flows across Linux and secure VMware local virtual networks.</li>
                    <li>Trained in threat detection logging and threat classification metrics using Splunk SIEM and Nozomi Networks.</li>
                  </ul>
                </div>

                {/* Open Source */}
                <div style={styles.timelineCard}>
                  <div style={styles.cardHeader}>
                    <h3 style={styles.cardTitle}>Open Source Contributor</h3>
                    <span style={styles.cardMeta}>Aug 2024 - Present</span>
                  </div>
                  <h4 style={styles.cardCompany}>Mattermost Mobile (React Native) · Remote</h4>
                  <ul style={styles.cardBulletList}>
                    <li>Authored schema migrations and database local storage variables using WatermelonDB for ephemeral message flags.</li>
                    <li>Corrected critical contrast visibility bugs inside input component templates, securing full WCAG dark mode accessibility.</li>
                  </ul>
                </div>

                {/* Freelance */}
                <div style={styles.timelineCard}>
                  <div style={styles.cardHeader}>
                    <h3 style={styles.cardTitle}>Full Stack Developer (Intern)</h3>
                    <span style={styles.cardMeta}>Sep 2023 - Dec 2023</span>
                  </div>
                  <h4 style={styles.cardCompany}>Octaeduconsultants · Noida</h4>
                  <ul style={styles.cardBulletList}>
                    <li>Designed and implemented the core corporate portal (octaeduconsultants.com), driving 30% page load optimization.</li>
                    <li>Configured secure record search databases and asset file index scripts in Node.js.</li>
                  </ul>
                </div>
              </div>

              {/* Education */}
              <div style={styles.subSection}>
                <span style={styles.monoHeading}>[ ACADEMIC_CREDENTIALS ]</span>
                <div style={styles.timelineCard}>
                  <div style={styles.cardHeader}>
                    <h3 style={styles.cardTitle}>B.Tech, Computer Science & Eng.</h3>
                    <span style={styles.cardMeta}>Graduation: 2025</span>
                  </div>
                  <h4 style={styles.cardCompany}>GL Bajaj Institute of Technology & Management</h4>
                  <p style={styles.bulletItemText}>Specialization: Artificial Intelligence & Machine Learning (AI & ML)</p>
                  <p style={styles.bulletItemText}>Key Achievements: Founding member & design lead for university Abhyudaya Club, Google Girl Hackathon semi-finalist.</p>
                </div>
              </div>

              {/* Certifications & Patents */}
              <div style={styles.subSection}>
                <span style={styles.monoHeading}>[ INTELLECTUAL_ASSETS ]</span>
                
                <div style={styles.simpleAssetCard}>
                  <strong style={styles.assetHeader}>CCTV Video Analytics Door Security System</strong>
                  <span style={styles.assetSub}>Patent ID: 202311042038 A (Published, 2023)</span>
                </div>

                <div style={styles.simpleAssetCard}>
                  <strong style={styles.assetHeader}>Machine Learning Stray Animal Adoption System</strong>
                  <span style={styles.assetSub}>Published Paper: IEEE (March, 2024)</span>
                </div>
              </div>

            </div>

            {/* Right Column: Projects & Capabilities */}
            <div style={styles.colRight}>
              
              {/* Technical Capabilities Matrix */}
              <div style={styles.subSection}>
                <span style={styles.monoHeading}>[ CORE_TECH_MATRIX ]</span>
                <div style={styles.skillsMatrixBox}>
                  <div style={styles.skillsCategory}>
                    <span style={styles.skillsLabel}>LANGUAGES:</span>
                    <span style={styles.skillsValue}>Java, Python, C/C++, SQL (Postgres/MySQL), JavaScript, TypeScript, HTML/CSS, C#</span>
                  </div>
                  <div style={styles.skillsCategory}>
                    <span style={styles.skillsLabel}>FRAMEWORKS:</span>
                    <span style={styles.skillsValue}>Spring Boot, Microservices, Hibernate ORM, Spring Cloud, React.js, React Native, Node.js, Express, Flask</span>
                  </div>
                  <div style={styles.skillsCategory}>
                    <span style={styles.skillsLabel}>DEV TOOLS:</span>
                    <span style={styles.skillsValue}>Git, GitHub, Redis, RabbitMQ, Docker, AWS (S3/EC2), Splunk (SIEM), Linux, VMware, IntelliJ, VS Code, JIRA</span>
                  </div>
                  <div style={styles.skillsCategory}>
                    <span style={styles.skillsLabel}>CONCEPTS:</span>
                    <span style={styles.skillsValue}>Data Structures & Algorithms (500+ solved), OOPs, LLD, Design Patterns, Computer Networks, Operating Systems</span>
                  </div>
                </div>
              </div>

              {/* Featured Projects Built */}
              <div style={styles.subSection}>
                <span style={styles.monoHeading}>[ SYSTEM_PORTFOLIO ]</span>
                
                {/* Food Delivery */}
                <div style={styles.projectCard}>
                  <div style={styles.cardHeader}>
                    <strong style={styles.projectTitle}>MERN Food Delivery Platform</strong>
                    <span style={styles.projectTag}>MongoDB / React / Express</span>
                  </div>
                  <p style={styles.projectDesc}>
                    Granular role-based customer and administrator dashboards supporting real-time catalog changes, secure payments, and custom checkout pipeline states.
                  </p>
                </div>

                {/* Recommendation */}
                <div style={styles.projectCard}>
                  <div style={styles.cardHeader}>
                    <strong style={styles.projectTitle}>Collaborative Filtering Engine</strong>
                    <span style={styles.projectTag}>Python / Flask / Scikit-Learn</span>
                  </div>
                  <p style={styles.projectDesc}>
                    Lightweight recommendations tool parsing viewing grids and rating matrices to compile content similarity recommendations under strict processing limits.
                  </p>
                </div>

                {/* URL Shortener */}
                <div style={styles.projectCard}>
                  <div style={styles.cardHeader}>
                    <strong style={styles.projectTitle}>URL Redirection & Analytics Engine</strong>
                    <span style={styles.projectTag}>Node.js / Redis / Postgres</span>
                  </div>
                  <p style={styles.projectDesc}>
                    High-performance URL shortening utility. Configured Base62 redirection hash encoding, sub-10ms read latencies using Redis cache, and time-series click telemetry tracking.
                  </p>
                </div>

                {/* Mattermost Mobile */}
                <div style={styles.projectCard}>
                  <div style={styles.cardHeader}>
                    <strong style={styles.projectTitle}>Mattermost Mobile (Open Source)</strong>
                    <span style={styles.projectTag}>React Native / TypeScript / WatermelonDB</span>
                  </div>
                  <p style={styles.projectDesc}>
                    Enterprise client contributions. Authored schema migrations for ephemeral message flags and resolved critical contrast visibility bugs to secure full WCAG dark mode accessibility.
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* Printable Resume Footer */}
          <div style={styles.resumeFooter}>
            <span style={styles.footerMono}>GENERATED DIRECTLY VIA ANUSHKA-CHAURASIA.DEV / DESIGNED FOR PRINT (A4 FORMAT)</span>
          </div>

        </div>

      </div>
    </div>
  );
};

const styles = {
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(5, 7, 10, 0.96)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
    padding: '20px',
    backdropFilter: 'blur(10px)',
    animation: 'fadeIn 0.3s ease-out',
  },
  modalCard: {
    width: '100%',
    maxWidth: '1000px',
    height: '90vh',
    backgroundColor: 'var(--color-canvas-bg)',
    border: '1px solid var(--color-border-grid)',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
  },
  actionHeader: {
    padding: '16px 24px',
    borderBottom: '1px solid var(--color-border-grid)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(11, 14, 20, 0.5)',
    zIndex: 5,
  },
  actionsLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  actionText: {
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    letterSpacing: '0.08em',
    color: 'var(--color-text-muted)',
  },
  actionsRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  printBtn: {
    padding: '6px 16px',
    fontSize: '11px',
    cursor: 'pointer',
  },
  closeBtn: {
    color: 'var(--color-text-muted)',
    transition: 'var(--transition-fast)',
    padding: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resumeSheet: {
    flexGrow: 1,
    overflowY: 'auto',
    padding: '48px',
    fontFamily: 'var(--font-body)',
    color: 'var(--color-text-body)',
    backgroundColor: 'var(--color-canvas-bg)',
  },
  resumeHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '24px',
  },
  headerInfo: {
    flex: '1 1 500px',
  },
  candidateName: {
    fontSize: 'clamp(28px, 4vw, 38px)',
    fontWeight: '700',
    letterSpacing: '-0.02em',
    color: 'var(--color-text-title)',
  },
  candidateTitle: {
    fontSize: '13px',
    fontFamily: 'var(--font-mono)',
    color: 'var(--color-accent-mint)',
    letterSpacing: '0.05em',
    marginTop: '6px',
    textTransform: 'uppercase',
  },
  candidateLocation: {
    fontSize: '12px',
    color: 'var(--color-text-muted)',
    marginTop: '4px',
  },
  headerContacts: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    fontSize: '12px',
  },
  contactItem: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    color: 'var(--color-text-title)',
    transition: 'var(--transition-fast)',
  },
  divider: {
    width: '100%',
    height: '1px',
    backgroundColor: 'var(--color-border-grid)',
    margin: '24px 0',
  },
  sectionBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  monoHeading: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    letterSpacing: '0.15em',
    color: 'var(--color-accent-mint)',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  summaryText: {
    fontSize: '13.5px',
    lineHeight: '1.65',
    color: 'var(--color-text-body)',
    fontWeight: '300',
  },
  columnsGrid: {
    display: 'grid',
    gridTemplateColumns: '1.1fr 0.9fr',
    gap: '40px',
  },
  colLeft: {
    display: 'flex',
    flexDirection: 'column',
    gap: '28px',
  },
  colRight: {
    display: 'flex',
    flexDirection: 'column',
    gap: '28px',
  },
  subSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  timelineCard: {
    borderLeft: '1px solid var(--color-border-grid)',
    paddingLeft: '16px',
    marginLeft: '2px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: '10px',
  },
  cardTitle: {
    fontSize: '14.5px',
    fontWeight: '600',
    color: 'var(--color-text-title)',
  },
  cardMeta: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9.5px',
    color: 'var(--color-text-muted)',
    whiteSpace: 'nowrap',
  },
  cardCompany: {
    fontSize: '12.5px',
    color: 'var(--color-accent-sunset)',
    fontWeight: '500',
  },
  cardBulletList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginTop: '6px',
  },
  bulletItemText: {
    fontSize: '12px',
    color: 'var(--color-text-body)',
    lineHeight: '1.5',
    fontWeight: '300',
  },
  simpleAssetCard: {
    border: '1px solid var(--color-border-grid)',
    padding: '12px 16px',
    backgroundColor: 'var(--color-card-glass)',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  assetHeader: {
    fontSize: '12.5px',
    color: 'var(--color-text-title)',
    fontWeight: '500',
  },
  assetSub: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--color-text-muted)',
  },
  skillsMatrixBox: {
    border: '1px solid var(--color-border-grid)',
    padding: '20px',
    backgroundColor: 'var(--color-card-glass)',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  skillsCategory: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  skillsLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--color-accent-mint)',
    fontWeight: '600',
  },
  skillsValue: {
    fontSize: '12px',
    color: 'var(--color-text-body)',
    lineHeight: '1.4',
    fontWeight: '300',
  },
  projectCard: {
    border: '1px solid var(--color-border-grid)',
    padding: '16px',
    backgroundColor: 'var(--color-card-glass)',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  projectTitle: {
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--color-text-title)',
  },
  projectTag: {
    fontFamily: 'var(--font-mono)',
    fontSize: '8.5px',
    color: 'var(--color-text-muted)',
    backgroundColor: 'var(--color-canvas-bg)',
    border: '1px solid var(--color-border-grid)',
    padding: '2px 6px',
  },
  projectDesc: {
    fontSize: '12px',
    color: 'var(--color-text-body)',
    lineHeight: '1.5',
    fontWeight: '300',
  },
  resumeFooter: {
    marginTop: '40px',
    borderTop: '1px dashed var(--color-border-grid)',
    paddingTop: '20px',
    textAlign: 'center',
  },
  footerMono: {
    fontFamily: 'var(--font-mono)',
    fontSize: '8px',
    color: 'var(--color-text-muted)',
    letterSpacing: '0.08em',
  },
};

// Set dynamic bullet list items in card
const ListItem = ({ children }) => (
  <li style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '12.5px', color: 'var(--color-text-body)', fontWeight: 300, lineHeight: 1.5 }}>
    <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--color-accent-mint)', marginTop: '7px', flexShrink: 0 }}></span>
    <span>{children}</span>
  </li>
);

// Map custom dynamic list structure
const OriginalUl = styles.cardBulletList;
styles.cardBulletList = ({ children }) => (
  <ul style={OriginalUl}>
    {React.Children.map(children, (child) => {
      if (child.type === 'li') {
        return <ListItem>{child.props.children}</ListItem>;
      }
      return child;
    })}
  </ul>
);

export default ResumeModal;
