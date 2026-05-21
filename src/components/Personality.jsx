import React from 'react';
import { Palette, Heart, Trophy, Users } from 'lucide-react';

const Personality = () => {
  return (
    <section id="about" style={styles.section}>
      {/* Editorial Title */}
      <div style={styles.sectionHeader}>
        <span className="mono-label">[ 03 / NARRATIVE ]</span>
        <h2 style={styles.sectionTitle}>THE HUMAN BEHIND THE SYSTEM</h2>
      </div>

      {/* Main Narrative Paragraph */}
      <div style={styles.narrativeBlock}>
        <p style={styles.narrativeText}>
          I’m a software engineer who loves the puzzle of a complex backend and the craftsmanship of a clean UI. Currently, I write full-stack code at Accenture, building systems that make enterprise workflows simpler.
        </p>
        <p style={styles.narrativeText}>
          My path into tech wasn't purely academic—it started with a love for visual design. As a founding member and lead designer for my university's Abhyudaya Club, I spent years obsessing over layouts, typography, and graphic assets before I ever wrote a database query. When I finally dove into backend engineering, I realized coding is just another medium for design: structuring clean databases, building fast microservices, and writing elegant APIs.
        </p>
        <p style={styles.narrativeText}>
          I don't believe in separating logic from art. My focus is on combining both. That philosophy drives me to build full-stack web platforms, solve 500+ DSA algorithmic challenges as a daily creative ritual, mentor school children in emerging STEM tech at Atal Tinkering Labs, and publish IEEE research on using machine learning to find homes for stray animals.
        </p>
      </div>

      <span className="mono-label" style={{ marginTop: '40px', display: 'block' }}>[ BENTO / PERSONALITY PANELS ]</span>
      
      {/* Bento Grid */}
      <div style={styles.bentoGrid}>
        
        {/* Card 1: Creative Lead */}
        <div style={{ ...styles.bentoCard, ...styles.cardSunset }}>
          <div style={styles.cardHeader}>
            <Palette size={20} style={{ color: 'var(--color-accent-sunset)' }} />
            <span style={styles.cardMonospace}>DESIGN LEADER</span>
          </div>
          <h3 style={styles.cardTitle}>Visual Storyteller</h3>
          <p style={styles.cardBody}>
            As the Founding Member and Design/Media Lead of Abhyudaya Club, I fell in love with grid layouts, color balances, and corporate branding. I believe software works better when typography is perfect.
          </p>
          <div style={{...styles.glowingDot, background: 'var(--color-accent-sunset)'}}></div>
        </div>

        {/* Card 2: Empath */}
        <div style={{ ...styles.bentoCard, ...styles.cardIndigo }}>
          <div style={styles.cardHeader}>
            <Heart size={20} style={{ color: 'var(--color-accent-indigo)' }} />
            <span style={styles.cardMonospace}>PET WELFARE</span>
          </div>
          <h3 style={styles.cardTitle}>The Empath</h3>
          <p style={styles.cardBody}>
            Dedicated to animal advocacy. My belief that code should heal real-world issues inspired my IEEE publication, using machine learning to match stray pets with local adopters.
          </p>
          <div style={{...styles.glowingDot, background: 'var(--color-accent-indigo)'}}></div>
        </div>

        {/* Card 3: DSA Workout */}
        <div style={{ ...styles.bentoCard, ...styles.cardMint }}>
          <div style={styles.cardHeader}>
            <Trophy size={20} style={{ color: 'var(--color-accent-mint)' }} />
            <span style={styles.cardMonospace}>ALGORITHMIC SHARPENING</span>
          </div>
          <h3 style={styles.cardTitle}>500+ DSA Solutions</h3>
          <p style={styles.cardBody}>
            Solving coding challenges on LeetCode and GFG is my daily creative ritual. It sharpens my performance habits, memory indexing, and low-level system designs. Google Girl Hackathon semi-finalist.
          </p>
          <div style={{...styles.glowingDot, background: 'var(--color-accent-mint)'}}></div>
        </div>

        {/* Card 4: Mentor */}
        <div style={{ ...styles.bentoCard, ...styles.cardNormal }}>
          <div style={styles.cardHeader}>
            <Users size={20} style={{ color: 'var(--color-text-title)' }} />
            <span style={styles.cardMonospace}>STEM MENTORSHIP</span>
          </div>
          <h3 style={styles.cardTitle}>ATAL Tinkering Labs</h3>
          <p style={styles.cardBody}>
            Taught elementary engineering and embedded systems to schoolchildren under the Ministry of Education, inspiring the next wave of local computer science builders.
          </p>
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
    marginBottom: '40px',
  },
  sectionTitle: {
    fontSize: 'clamp(24px, 4vw, 36px)',
    marginTop: '8px',
  },
  narrativeBlock: {
    maxWidth: '850px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  narrativeText: {
    fontSize: '15px',
    lineHeight: '1.7',
    color: 'var(--color-text-body)',
    fontWeight: '300',
  },
  bentoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '24px',
    marginTop: '20px',
  },
  bentoCard: {
    backgroundColor: 'var(--color-card-glass)',
    border: '1px solid var(--color-border-grid)',
    padding: '24px',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '260px',
    transition: 'var(--transition-smooth)',
    cursor: 'default',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '16px',
  },
  cardMonospace: {
    fontFamily: 'var(--font-mono)',
    fontSize: '10px',
    color: 'var(--color-text-muted)',
    letterSpacing: '0.1em',
  },
  cardTitle: {
    fontSize: '20px',
    fontFamily: 'var(--font-heading)',
    color: 'var(--color-text-title)',
    marginBottom: '10px',
  },
  cardBody: {
    fontSize: '13px',
    color: 'var(--color-text-body)',
    fontWeight: '300',
    lineHeight: '1.6',
    flexGrow: 1,
  },
  cardSunset: {
    borderLeft: '2px solid var(--color-accent-sunset)',
  },
  cardIndigo: {
    borderLeft: '2px solid var(--color-accent-indigo)',
  },
  cardMint: {
    borderLeft: '2px solid var(--color-accent-mint)',
  },
  cardNormal: {
    borderLeft: '2px solid var(--color-text-muted)',
  },
  glowingDot: {
    position: 'absolute',
    top: '24px',
    right: '24px',
    width: '6px',
    height: '6px',
    borderRadius: '50%',
  }
};

export default Personality;
