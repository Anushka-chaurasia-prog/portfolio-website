import React, { useState } from 'react';
import { Calendar, Briefcase, ChevronDown, ChevronUp } from 'lucide-react';

const Timeline = () => {
  const [expandedRole, setExpandedRole] = useState(0);

  const roles = [
    {
      title: "Software Engineer (Full-Time)",
      company: "Accenture India",
      duration: "Jan 2025 - Present",
      location: "Noida / Gurugram · On-site & Hybrid",
      highlights: [
        "Dashboard Optimization: Developed client-specific dashboards and automated UI workflows that reduced manual data logging and reporting pipelines by 40%.",
        "Full-Stack Web Utilities: Engineered internal applications leveraging modern React interfaces and Linux core environments.",
        "Cybersecurity Operations: Trained in SIEM security metrics, event logging, threat detection, and edge vulnerability checks using Splunk, Nozomi Networks, Linux tools, and VMware."
      ],
      tech: ["React.js", "Spring Boot", "Splunk", "Linux", "VMware", "PowerApps", "PowerBI"],
      accent: "var(--color-accent-indigo)",
    },
    {
      title: "Open Source Contributor",
      company: "Mattermost Mobile (GitHub)",
      duration: "Aug 2024 - Present",
      location: "Remote · Collaborative Open Source",
      highlights: [
        "Database Persistence & Ephemeral Cache: Contributed to database migrations adding visual persistence flags and metadata controllers for ephemeral channels in React Native.",
        "Accessibility & Theme Optimization: Resolved high-priority contrast anomalies inside input placeholder segments across extreme dark mode themes.",
        "Enterprise Peer Reviews: Engaged in enterprise-scale code verification pipelines, managing local Git trees and review structures under Mattermost core maintainers."
      ],
      tech: ["React Native", "TypeScript", "WatermelonDB", "SQLite", "WCAG Accessibility"],
      accent: "var(--color-accent-sunset)",
    },
    {
      title: "Full Stack Developer (Freelance Intern)",
      company: "Octaeduconsultants",
      duration: "Sep 2023 - Dec 2023",
      location: "Noida · Hybrid",
      highlights: [
        "Designed and streamlined the official client-facing company site (octaeduconsultants.com), focusing on responsive columns, SEO optimization, and browser asset compression.",
        "Engineered an interactive Ed-Tech platform maintaining academic growth records and localized resource indexing."
      ],
      tech: ["React.js", "Node.js", "Python", "JavaScript", "HTML5", "CSS3"],
      accent: "var(--color-accent-sunset)",
    },
    {
      title: "Technical STEM Mentor",
      company: "Atal Tinkering Labs (Ministry of Education)",
      duration: "Mar 2023 - Aug 2023",
      location: "India · Educational Outreach",
      highlights: [
        "Guided high school students in crafting hands-on technical prototypes using microcontrollers, sensors, and basic software logic.",
        "Fostered deep local awareness in emerging computer science concepts, robotics, and design methodologies."
      ],
      tech: ["Arduino", "Embedded Systems", "Robotics", "Python", "STEM Pedagogy"],
      accent: "var(--color-accent-mint)",
    },
    {
      title: "Founding Member & Design Lead",
      company: "Abhyudaya Club",
      duration: "Jun 2023 - Apr 2025",
      location: "GL Bajaj Institute · Noida",
      highlights: [
        "Spearheaded structural event branding, social layouts, and visual graphic designs for university-wide Hackathons.",
        "Managed social media outreach and coordinated technical developer teams of 15+ student creators."
      ],
      tech: ["Graphic Design", "Brand Identity", "Event Management", "Figma", "UI/UX Layouts"],
      accent: "var(--color-text-muted)",
    }
  ];

  return (
    <section id="timeline" style={styles.section}>
      {/* Header */}
      <div style={styles.sectionHeader}>
        <span className="mono-label">[ 01 / PROGRESSION ]</span>
        <h2 style={styles.sectionTitle}>MY TIMELINE & CAREER PROGRESS</h2>
      </div>

      {/* Modern Split Timeline */}
      <div style={styles.timelineContainer}>
        {roles.map((role, index) => {
          const isExpanded = expandedRole === index;
          return (
            <div key={index} style={styles.timelineItem}>
              {/* Left Side: Monospace Duration */}
              <div style={styles.leftCol}>
                <div style={styles.timeWrapper}>
                  <Calendar size={13} style={{ color: role.accent }} />
                  <span style={styles.timeText}>{role.duration}</span>
                </div>
              </div>

              {/* Central Divider Node */}
              <div style={styles.centerCol}>
                <div style={{ ...styles.timelineNode, backgroundColor: role.accent, boxShadow: `0 0 10px ${role.accent}80` }}></div>
                {index !== roles.length - 1 && <div style={styles.timelineLine}></div>}
              </div>

              {/* Right Side: Role Card */}
              <div style={styles.rightCol}>
                <div 
                  style={{ 
                    ...styles.roleCard, 
                    borderColor: isExpanded ? role.accent : 'var(--color-border-grid)',
                    backgroundColor: isExpanded ? 'var(--color-card-glass-hover)' : 'var(--color-card-glass)'
                  }}
                  onClick={() => setExpandedRole(isExpanded ? null : index)}
                >
                  <div style={styles.roleHeader}>
                    <div>
                      <h3 style={styles.roleTitle}>{role.title}</h3>
                      <h4 style={styles.roleCompany}>{role.company}</h4>
                      <p style={styles.roleLocation}>{role.location}</p>
                    </div>
                    <button style={styles.expandBtn}>
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  </div>

                  {/* Bullet Achievements (Collapsible) */}
                  {isExpanded && (
                    <div style={styles.expandedContent}>
                      <ul style={styles.bulletList}>
                        {role.highlights.map((bullet, bulletIdx) => (
                          <li key={bulletIdx} style={styles.bulletItem}>
                            <Briefcase size={12} style={styles.bulletIcon} />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Used pills */}
                      <div style={styles.techContainer}>
                        {role.tech.map((tag, tagIdx) => (
                          <span key={tagIdx} style={styles.techTag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '80px 0',
    borderBottom: '1px solid var(--color-border-grid)',
  },
  sectionHeader: {
    marginBottom: '48px',
  },
  sectionTitle: {
    fontSize: 'clamp(24px, 4vw, 36px)',
    marginTop: '8px',
  },
  timelineContainer: {
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    maxWidth: '1000px',
  },
  timelineItem: {
    display: 'flex',
    marginBottom: '32px',
  },
  leftCol: {
    width: '200px',
    paddingRight: '30px',
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    paddingTop: '20px',
  },
  timeWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'var(--color-card-glass)',
    border: '1px solid var(--color-border-grid)',
    padding: '4px 12px',
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    color: 'var(--color-text-title)',
  },
  timeText: {
    whiteSpace: 'nowrap',
  },
  centerCol: {
    width: '30px',
    position: 'relative',
    display: 'flex',
    justifyContent: 'center',
  },
  timelineNode: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    zIndex: 1,
    marginTop: '23px',
  },
  timelineLine: {
    position: 'absolute',
    top: '33px',
    bottom: '-45px',
    width: '1px',
    backgroundColor: 'var(--color-border-grid)',
  },
  rightCol: {
    flexGrow: 1,
  },
  roleCard: {
    border: '1px solid var(--color-border-grid)',
    padding: '24px',
    transition: 'var(--transition-smooth)',
    cursor: 'pointer',
  },
  roleHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  roleTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: 'var(--color-text-title)',
  },
  roleCompany: {
    fontSize: '14px',
    color: 'var(--color-accent-mint)',
    fontWeight: '500',
    marginTop: '4px',
  },
  roleLocation: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    color: 'var(--color-text-muted)',
    marginTop: '4px',
  },
  expandBtn: {
    color: 'var(--color-text-muted)',
    padding: '4px',
  },
  expandedContent: {
    marginTop: '20px',
    borderTop: '1px dashed var(--color-border-grid)',
    paddingTop: '20px',
    animation: 'fadeIn 0.4s ease-out',
  },
  bulletList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  bulletItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    fontSize: '13px',
    color: 'var(--color-text-body)',
    fontWeight: '300',
    lineHeight: '1.6',
  },
  bulletIcon: {
    marginTop: '4px',
    flexShrink: 0,
    color: 'var(--color-text-muted)',
  },
  techContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginTop: '24px',
  },
  techTag: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    backgroundColor: 'var(--color-canvas-bg)',
    border: '1px solid var(--color-border-grid)',
    color: 'var(--color-text-muted)',
    padding: '3px 8px',
  },
};

export default Timeline;
