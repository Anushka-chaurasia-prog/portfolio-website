import React from 'react';
import { BookOpen, ShieldAlert, Award, FileText } from 'lucide-react';

const Innovation = () => {
  return (
    <section id="innovation" style={styles.section}>
      {/* Editorial Title */}
      <div style={styles.sectionHeader}>
        <span className="mono-label">[ 04 / RESEARCH_INTELLECT ]</span>
        <h2 style={styles.sectionTitle}>PATENTS & PUBLISHED RESEARCH</h2>
      </div>

      {/* Blueprint Grid */}
      <div style={styles.blueprintGrid}>
        
        {/* Blueprint 1: CCTV Patent */}
        <div style={styles.blueprintCard}>
          {/* Blueprint Border Pattern */}
          <div style={styles.blueprintLabel}>[ SCHEMATIC / PATENT_202311042038_A ]</div>
          
          <div style={styles.cardHeader}>
            <ShieldAlert size={24} style={{ color: 'var(--color-accent-sunset)' }} />
            <div>
              <h3 style={styles.cardTitle}>Video Analytics door security</h3>
              <p style={styles.cardSubtitle}>PATENT APPLICATION NO: 202311042038 A (PUBLISHED)</p>
            </div>
          </div>

          <div style={styles.blueprintDivider}></div>

          <div style={styles.blueprintContent}>
            <div style={styles.descBlock}>
              <span style={styles.descTitle}>THE PROBLEM:</span>
              <p style={styles.descText}>Traditional camera networks act passively, requiring manual reviewing after a threat has already occurred.</p>
            </div>

            <div style={styles.descBlock}>
              <span style={styles.descTitle}>THE INNOVATION:</span>
              <p style={styles.descText}>Developed an intelligent, real-time threat detection gateway that analyzes live video frames, profiles motion threats, and integrates with secure automated door lock hardware systems.</p>
            </div>

            <div style={styles.badgeRow}>
              <span style={styles.specBadge}>Computer Vision</span>
              <span style={styles.specBadge}>Video Analytics</span>
              <span style={styles.specBadge}>Threat Profiling</span>
              <span style={styles.specBadge}>Edge Systems</span>
            </div>
          </div>
        </div>

        {/* Blueprint 2: IEEE Publication */}
        <div style={styles.blueprintCard}>
          {/* Blueprint Border Pattern */}
          <div style={styles.blueprintLabel}>[ SCHEMATIC / IEEE_PUBLICATION_2024 ]</div>

          <div style={styles.cardHeader}>
            <BookOpen size={24} style={{ color: 'var(--color-accent-mint)' }} />
            <div>
              <h3 style={styles.cardTitle}>Stray Pet Adoption ML System</h3>
              <p style={styles.cardSubtitle}>PUBLISHED IN IEEE RESEARCH ARCHIVES / MARCH 2024</p>
            </div>
          </div>

          <div style={styles.blueprintDivider}></div>

          <div style={styles.blueprintContent}>
            <div style={styles.descBlock}>
              <span style={styles.descTitle}>THE MISSION:</span>
              <p style={styles.descText}>To solve stray animal shelters bottleneck problems, matching pets with families to increase adoption rates.</p>
            </div>

            <div style={styles.descBlock}>
              <span style={styles.descTitle}>THE ARCHITECTURE:</span>
              <p style={styles.descText}>A cross-platform mobile application combining a Flutter frontend and a Firebase backend with a custom-engineered dog breed recommendation algorithm that profiles user living spaces, activity levels, and preferences.</p>
            </div>

            <div style={styles.badgeRow}>
              <span style={styles.specBadge}>Flutter</span>
              <span style={styles.specBadge}>Firebase</span>
              <span style={styles.specBadge}>Collaborative Filtering</span>
              <span style={styles.specBadge}>User Profiling</span>
            </div>
          </div>
        </div>

      </div>

      {/* Extra Academic Honors */}
      <div style={styles.honorsPanel}>
        <div style={styles.honorsHeader}>
          <Award size={16} style={{ color: 'var(--color-accent-mint)' }} />
          <span style={styles.honorsTitle}>CREDENTIALS & NATIONAL MILESTONES</span>
        </div>
        <div style={styles.honorsGrid}>
          <div style={styles.honorItem}>
            <span style={styles.honorLabel}>GOOGLE GIRL HACKATHON</span>
            <p style={styles.honorValue}>Qualified Coding Round / Semi-Finalist</p>
          </div>
          <div style={styles.honorItem}>
            <span style={styles.honorLabel}>HACKERRANK</span>
            <p style={styles.honorValue}>Software Engineer Intern Certified</p>
          </div>
          <div style={styles.honorItem}>
            <span style={styles.honorLabel}>CYBERSECURITY</span>
            <p style={styles.honorValue}>Coursera Certified Foundations Analyst</p>
          </div>
        </div>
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
  blueprintGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '30px',
  },
  blueprintCard: {
    border: '1px dashed var(--color-border-light)',
    padding: '30px',
    position: 'relative',
    backgroundColor: 'rgba(11, 14, 20, 0.3)',
    display: 'flex',
    flexDirection: 'column',
  },
  blueprintLabel: {
    position: 'absolute',
    top: '-9px',
    left: '20px',
    backgroundColor: 'var(--color-canvas-bg)',
    padding: '0 8px',
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--color-text-muted)',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '16px',
    marginBottom: '20px',
  },
  cardTitle: {
    fontSize: '18px',
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  cardSubtitle: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--color-text-muted)',
    marginTop: '4px',
  },
  blueprintDivider: {
    height: '1px',
    backgroundColor: 'var(--color-border-grid)',
    margin: '0 0 20px 0',
  },
  blueprintContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    flexGrow: 1,
  },
  descBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  descTitle: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    color: 'var(--color-text-muted)',
  },
  descText: {
    fontSize: '13px',
    color: 'var(--color-text-body)',
    lineHeight: '1.5',
    fontWeight: '300',
  },
  badgeRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    marginTop: '10px',
  },
  specBadge: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    border: '1px solid var(--color-border-grid)',
    padding: '2px 8px',
    color: 'var(--color-text-body)',
    backgroundColor: 'var(--color-card-glass)',
  },
  honorsPanel: {
    marginTop: '48px',
    border: '1px solid var(--color-border-grid)',
    padding: '24px',
    backgroundColor: 'var(--color-card-glass)',
  },
  honorsHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '20px',
    borderBottom: '1px dashed var(--color-border-grid)',
    paddingBottom: '12px',
  },
  honorsTitle: {
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    letterSpacing: '0.1em',
    color: 'var(--color-text-title)',
  },
  honorsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '24px',
  },
  honorItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  honorLabel: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    color: 'var(--color-text-muted)',
    letterSpacing: '0.05em',
  },
  honorValue: {
    fontSize: '14px',
    fontWeight: '500',
    color: 'var(--color-text-title)',
  },
};

export default Innovation;
