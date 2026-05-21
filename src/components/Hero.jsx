import React from 'react';
import { ArrowRight, FileDown } from 'lucide-react';

const Hero = ({ onViewResume }) => {
  return (
    <section id="hero" style={styles.heroSection}>
      {/* Live Badge */}
      <div style={styles.badgeWrapper}>
        <div className="glow-badge">
          <div className="glow-dot"></div>
          <span>ACTIVE IN NOIDA, IN / SWE @ ACCENTURE (FTE)</span>
        </div>
      </div>

      {/* Massive Headline */}
      <div style={styles.headlineContainer}>
        <h1 style={styles.mainTitle}>
          BUILDING ROBUST BACKENDS <br />
          <span style={styles.accentText}>& CREATIVE SURFACES.</span>
        </h1>
      </div>

      {/* Narrative Subtext */}
      <div style={styles.subtextContainer}>
        <p style={styles.introParagraph}>
          I am a <strong style={styles.strongText}>Full-Stack Software Engineer</strong> who bridges the gap between deep systems engineering and elegant graphic interfaces. Currently architecting core systems at Accenture, I combine the logical rigor of Java and Spring Boot with a designer's eye for visual harmony.
        </p>
      </div>

      {/* Dynamic CTAs */}
      <div style={styles.ctaContainer}>
        <a href="#projects" className="magnetic-btn magnetic-btn-primary" style={styles.btn}>
          Explore Systems <ArrowRight size={14} />
        </a>
        <button onClick={onViewResume} className="magnetic-btn" style={styles.btn}>
          View Resume <FileDown size={14} />
        </button>
      </div>
    </section>
  );
};

const styles = {
  heroSection: {
    padding: '100px 0 80px 0',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    borderBottom: '1px solid var(--color-border-grid)',
    position: 'relative',
  },
  badgeWrapper: {
    marginBottom: '24px',
  },
  headlineContainer: {
    maxWidth: '1000px',
    marginBottom: '32px',
  },
  mainTitle: {
    fontSize: 'clamp(36px, 6vw, 68px)',
    lineHeight: '1.05',
    fontWeight: '700',
    fontFamily: 'var(--font-heading)',
    textTransform: 'uppercase',
  },
  accentText: {
    color: 'var(--color-accent-mint)',
    background: 'linear-gradient(90deg, var(--color-accent-mint) 0%, var(--color-accent-indigo) 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  subtextContainer: {
    maxWidth: '720px',
    marginBottom: '40px',
  },
  introParagraph: {
    fontSize: 'clamp(15px, 2vw, 17px)',
    color: 'var(--color-text-body)',
    fontFamily: 'var(--font-body)',
    fontWeight: '300',
    lineHeight: '1.65',
  },
  strongText: {
    fontWeight: '500',
    color: 'var(--color-text-title)',
  },
  ctaContainer: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
  },
  btn: {
    borderRadius: '0px',
  }
};

export default Hero;
