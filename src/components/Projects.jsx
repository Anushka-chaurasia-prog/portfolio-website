import React from 'react';
import { ExternalLink, Cpu, Terminal } from 'lucide-react';

const Projects = () => {
  const projectsList = [
    {
      num: "01",
      title: "FOOD DELIVERY PLATFORM",
      category: "FULL-STACK MERN ARCHITECTURE",
      tags: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT Auth", "Payment API"],
      specifications: [
        "Granular Role-based authentication (Customer & System Admin dashboards).",
        "Orchestrated custom state transitions for real-time delivery status tracking.",
        "Secure payments integration and dynamic product inventory controllers."
      ],
      readmeExtract: "Built to solve administrative bottlenecks in order management systems. Rather than relying on simple templates, this project focuses heavily on building robust API schemas and role-based permissions in the Express/MongoDB backend, coupled with a completely responsive, modern React dashboard.",
      github: "https://github.com/Anushka-chaurasia-prog",
      live: "https://github.com/Anushka-chaurasia-prog",
      accent: "var(--color-accent-mint)"
    },
    {
      num: "02",
      title: "MOVIE RECOMMENDATION ENGINE",
      category: "COLLABORATIVE FILTERING SYSTEM",
      tags: ["Python", "Flask", "Pandas", "Scikit-Learn", "Machine Learning Algorithms"],
      specifications: [
        "Calculates content-based similarities based on sparse user rating matrices.",
        "Engineered localized data pre-processing loops to parse metadata arrays.",
        "Lightweight Flask integration delivering clean recommendation tables."
      ],
      readmeExtract: "An algorithm-centric project that suggestions cinematic content by analyzing viewing history, rankings, and film metadata. It focuses on optimizing the mathematical vectors under collaborative filtering to retrieve recommendations under tight time and processing constraints.",
      github: "https://github.com/Anushka-chaurasia-prog",
      live: "",
      accent: "var(--color-accent-indigo)"
    },
    {
      num: "03",
      title: "URL REDIRECTION & TELEMETRY ENGINE",
      category: "HIGH-PERFORMANCE SYSTEM UTILITY",
      tags: ["Node.js", "Express.js", "Redis Cache", "PostgreSQL", "Base62 Encoding", "Geolocation API"],
      specifications: [
        "Developed high-speed Base62 conversion algorithm mapping secure unique short keys.",
        "Achieved sub-10ms redirection latency by writing write-through caching logic with Redis.",
        "Configured click telemetry logging geographical and user-agent metadata arrays."
      ],
      readmeExtract: "A high-performance URL shortening service focusing on extreme speed. It avoids slow relational lookups for active links by routing redirections directly through an in-memory Redis database, utilizing a background Postgres database to hold analytical data and audit trails.",
      github: "https://github.com/Anushka-chaurasia-prog",
      live: "",
      accent: "var(--color-accent-sunset)"
    },
    {
      num: "04",
      title: "MATTERMOST MOBILE",
      category: "OPEN SOURCE CONTRIBUTION",
      tags: ["React Native", "TypeScript", "WatermelonDB", "SQLite Migrations", "WCAG Accessibility"],
      specifications: [
        "Authored database migrations adding visual persistence flags for ephemeral session nodes.",
        "Resolved critical input placeholder text visibility and contrast anomalies in extreme dark mode.",
        "Collaborated in enterprise-scale code reviews ensuring performance and WCAG accessibility standards."
      ],
      readmeExtract: "Contributed directly to the core React Native application of Mattermost. Focused on resolving high-priority placeholder text contrast bugs in dark-mode themes, as well as developing local database persistence configurations for enterprise chat client stability.",
      github: "https://github.com/mattermost/mattermost-mobile/pulls?q=is%3Apr+author%3AAnushka-chaurasia-prog",
      live: "https://github.com/mattermost/mattermost-mobile",
      accent: "var(--color-accent-mint)"
    }
  ];

  return (
    <section id="projects" style={styles.section}>
      {/* Title block */}
      <div style={styles.sectionHeader}>
        <span className="mono-label">[ 02 / SYSTEM_BUILDS ]</span>
        <h2 style={styles.sectionTitle}>FEATURED PROJECTS & PROOF OF WORK</h2>
      </div>

      {/* Dynamic Projects Layout */}
      <div style={styles.projectsContainer}>
        {projectsList.map((project, index) => (
          <div key={index} style={styles.projectBlock}>
            {/* Number and Title line */}
            <div style={styles.blockHeader}>
              <div style={styles.blockTitleContainer}>
                <span style={{ ...styles.blockNum, color: project.accent }}>[{project.num}]</span>
                <h3 style={styles.blockTitle}>{project.title}</h3>
              </div>
              <span style={styles.blockCategory}>{project.category}</span>
            </div>

            {/* Asymmetrical Side-by-Side Details */}
            <div style={styles.contentGrid}>
              
              {/* Left Column: Tech Spec Panel */}
              <div style={styles.specPanel}>
                <div style={styles.specHeader}>
                  <Cpu size={14} style={{ color: project.accent }} />
                  <span style={styles.specTitle}>TECHNICAL CAPABILITIES</span>
                </div>
                <ul style={styles.specList}>
                  {project.specifications.map((spec, specIdx) => (
                    <li key={specIdx} style={styles.specItem}>
                      <span style={{ ...styles.specMarker, background: project.accent }}></span>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Badges */}
                <div style={styles.badgeContainer}>
                  {project.tags.map((tag, tagIdx) => (
                    <span key={tagIdx} style={styles.tagBadge}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: README Extract */}
              <div style={styles.readmePanel}>
                <div style={styles.readmeHeader}>
                  <Terminal size={14} style={{ color: 'var(--color-text-muted)' }} />
                  <span style={styles.readmeTitle}>README.md EXTRACT</span>
                </div>
                <blockquote style={styles.readmeBody}>
                  "{project.readmeExtract}"
                </blockquote>

                {/* Code Links */}
                <div style={styles.linkContainer}>
                  <a href={project.github} target="_blank" rel="noreferrer" style={styles.link}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg> <span>view_source_code()</span>
                  </a>
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer" style={{ ...styles.link, color: project.accent }}>
                      <ExternalLink size={16} /> <span>launch_deployment()</span>
                    </a>
                  )}
                </div>
              </div>

            </div>

            {/* Editorial Separation Line */}
            {index !== projectsList.length - 1 && <div className="editorial-line" style={{ marginTop: '50px' }}></div>}
          </div>
        ))}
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
  projectsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '60px',
  },
  projectBlock: {
    display: 'flex',
    flexDirection: 'column',
  },
  blockHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: '12px',
    marginBottom: '32px',
    borderBottom: '1px dashed var(--color-border-grid)',
    paddingBottom: '16px',
  },
  blockTitleContainer: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '12px',
  },
  blockNum: {
    fontFamily: 'var(--font-mono)',
    fontSize: '18px',
    fontWeight: '500',
  },
  blockTitle: {
    fontSize: 'clamp(20px, 3vw, 26px)',
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  blockCategory: {
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    color: 'var(--color-text-muted)',
    letterSpacing: '0.05em',
  },
  contentGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '40px',
  },
  specPanel: {
    backgroundColor: 'var(--color-card-glass)',
    border: '1px solid var(--color-border-grid)',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  specHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '16px',
  },
  specTitle: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    letterSpacing: '0.1em',
    color: 'var(--color-text-title)',
  },
  specList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '20px',
  },
  specItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '10px',
    fontSize: '13px',
    color: 'var(--color-text-body)',
    fontWeight: '300',
    lineHeight: '1.5',
  },
  specMarker: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    marginTop: '6px',
    flexShrink: 0,
  },
  badgeContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
  },
  tagBadge: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    backgroundColor: 'var(--color-canvas-bg)',
    border: '1px solid var(--color-border-grid)',
    color: 'var(--color-text-muted)',
    padding: '2px 8px',
  },
  readmePanel: {
    border: '1px solid var(--color-border-grid)',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    position: 'relative',
  },
  readmeHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '16px',
  },
  readmeTitle: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    letterSpacing: '0.1em',
    color: 'var(--color-text-muted)',
  },
  readmeBody: {
    fontFamily: 'var(--font-body)',
    fontSize: '14px',
    color: 'var(--color-text-body)',
    fontWeight: '300',
    lineHeight: '1.7',
    borderLeft: '2px solid var(--color-border-light)',
    paddingLeft: '16px',
    margin: '0 0 24px 0',
    fontStyle: 'italic',
  },
  linkContainer: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
  },
  link: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    fontFamily: 'var(--font-mono)',
    fontSize: '12px',
    color: 'var(--color-text-title)',
    transition: 'var(--transition-fast)',
  },
};

// Insert basic responsive layouts for narrower widths inside compiled assemblies
export default Projects;
