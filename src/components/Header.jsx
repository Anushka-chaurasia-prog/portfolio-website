import React from 'react';

const Header = ({ onViewResume }) => {
  return (
    <header style={styles.header}>
      <div style={styles.logoContainer}>
        <a href="#hero" style={styles.logo}>
          ANUSHKA CHAURASIA <span style={styles.slash}>/</span>
        </a>
        <span style={styles.subtitle}>FULL-STACK ENGINEER</span>
      </div>
      
      <nav style={styles.nav}>
        <a href="#timeline" style={styles.navLink}>.timeline()</a>
        <a href="#projects" style={styles.navLink}>.projects()</a>
        <a href="#about" style={styles.navLink}>.human()</a>
        <a href="#innovation" style={styles.navLink}>.innovation()</a>
        <button onClick={onViewResume} style={styles.navBtn}>.resume()</button>
        <a href="#contact" style={styles.navLink}>.contact()</a>
      </nav>
    </header>
  );
};

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '30px 0',
    borderBottom: '1px solid var(--color-border-grid)',
    position: 'sticky',
    top: 0,
    backgroundColor: 'rgba(11, 14, 20, 0.85)',
    backdropFilter: 'blur(12px)',
    zIndex: 100,
  },
  logoContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  logo: {
    fontFamily: 'var(--font-heading)',
    fontWeight: 700,
    fontSize: '16px',
    letterSpacing: '0.05em',
    color: 'var(--color-text-title)',
  },
  slash: {
    color: 'var(--color-accent-mint)',
  },
  subtitle: {
    fontFamily: 'var(--font-mono)',
    fontSize: '9px',
    letterSpacing: '0.15em',
    color: 'var(--color-text-muted)',
  },
  nav: {
    display: 'flex',
    gap: '24px',
  },
  navLink: {
    fontFamily: 'var(--font-mono)',
    fontSize: '12px',
    color: 'var(--color-text-muted)',
    transition: 'var(--transition-fast)',
  },
  navBtn: {
    fontFamily: 'var(--font-mono)',
    fontSize: '12px',
    color: 'var(--color-text-muted)',
    transition: 'var(--transition-fast)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
  },
};

// Add responsive override inside the code component using media queries or inline handlers
export default Header;
