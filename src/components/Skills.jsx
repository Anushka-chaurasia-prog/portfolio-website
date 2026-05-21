import React, { useState } from 'react';
import { Terminal, Database, Shield, Layers } from 'lucide-react';

const Skills = () => {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', label: 'All Assets', icon: Layers },
    { id: 'languages', label: 'Languages', icon: Terminal },
    { id: 'frameworks', label: 'Backends & Frameworks', icon: Database },
    { id: 'tools', label: 'Developer Tools', icon: Shield },
    { id: 'core', label: 'Engineering Core', icon: Layers }
  ];

  const skillsData = [
    // Languages
    { name: "Java", category: "languages" },
    { name: "Python", category: "languages" },
    { name: "C/C++", category: "languages" },
    { name: "SQL (Postgres / MySQL)", category: "languages" },
    { name: "JavaScript", category: "languages" },
    { name: "TypeScript", category: "languages" },
    { name: "HTML5 / CSS3", category: "languages" },
    { name: "C#", category: "languages" },

    // Frameworks & Backends
    { name: "Spring Boot", category: "frameworks" },
    { name: "React.js", category: "frameworks" },
    { name: "React Native", category: "frameworks" },
    { name: "Microservices", category: "frameworks" },
    { name: "Hibernate", category: "frameworks" },
    { name: "REST APIs", category: "frameworks" },
    { name: "Node.js", category: "frameworks" },
    { name: "Express.js", category: "frameworks" },
    { name: "Flask", category: "frameworks" },
    { name: "JUnit", category: "frameworks" },
    { name: "PowerApps", category: "frameworks" },
    { name: "Material-UI", category: "frameworks" },
    { name: "Socket.io", category: "frameworks" },

    // Developer Tools
    { name: "Git & Github", category: "tools" },
    { name: "Docker", category: "tools" },
    { name: "AWS (S3 / EC2)", category: "tools" },
    { name: "Splunk (SIEM)", category: "tools" },
    { name: "Linux Systems", category: "tools" },
    { name: "VMware", category: "tools" },
    { name: "VS Code / Visual Studio", category: "tools" },
    { name: "PyCharm / IntelliJ", category: "tools" },
    { name: "JIRA", category: "tools" },

    // Core Concepts
    { name: "Data Structures & Algorithms", category: "core" },
    { name: "Object-Oriented Programming (OOP)", category: "core" },
    { name: "Operating Systems", category: "core" },
    { name: "Computer Networks", category: "core" },
    { name: "Low Level Design (LLD)", category: "core" },
    { name: "Gang of Four (GoF) Patterns", category: "core" },
    { name: "Machine Learning Models", category: "core" }
  ];

  const filteredSkills = activeTab === 'all' 
    ? skillsData 
    : skillsData.filter(skill => skill.category === activeTab);

  return (
    <section id="skills" style={styles.section}>
      {/* Title */}
      <div style={styles.sectionHeader}>
        <span className="mono-label">[ 05 / CAPABILITIES_MATRIX ]</span>
        <h2 style={styles.sectionTitle}>TECHNICAL SKILLS MATRIX</h2>
      </div>

      {/* Tabs */}
      <div style={styles.tabsContainer}>
        {categories.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button 
              key={tab.id} 
              onClick={() => setActiveTab(tab.id)}
              style={{
                ...styles.tabBtn,
                borderColor: isActive ? 'var(--color-accent-mint)' : 'var(--color-border-grid)',
                color: isActive ? 'var(--color-accent-mint)' : 'var(--color-text-muted)',
                backgroundColor: isActive ? 'rgba(57, 233, 145, 0.04)' : 'var(--color-card-glass)'
              }}
            >
              <Icon size={12} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Dynamic Grid Panel */}
      <div style={styles.gridContainer}>
        {filteredSkills.map((skill, index) => (
          <div key={index} className="skill-card" style={styles.skillBlock}>
            <span style={styles.skillDot}></span>
            <span style={styles.skillName}>{skill.name}</span>
            <span style={styles.skillCategoryTag}>{skill.category}</span>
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
    marginBottom: '40px',
  },
  sectionTitle: {
    fontSize: 'clamp(24px, 4vw, 36px)',
    marginTop: '8px',
  },
  tabsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    marginBottom: '32px',
  },
  tabBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    border: '1px solid var(--color-border-grid)',
    transition: 'var(--transition-fast)',
    borderRadius: '0px',
  },
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '16px',
  },
  skillBlock: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    border: '1px solid var(--color-border-grid)',
    padding: '16px',
    backgroundColor: 'var(--color-card-glass)',
    position: 'relative',
    overflow: 'hidden',
    transition: 'var(--transition-smooth)',
  },
  skillDot: {
    width: '5px',
    height: '5px',
    borderRadius: '50%',
    backgroundColor: 'var(--color-accent-mint)',
    flexShrink: 0,
  },
  skillName: {
    fontFamily: 'var(--font-mono)',
    fontSize: '13px',
    color: 'var(--color-text-title)',
    fontWeight: '400',
    flexGrow: 1,
  },
  skillCategoryTag: {
    position: 'absolute',
    bottom: '4px',
    right: '8px',
    fontFamily: 'var(--font-mono)',
    fontSize: '7px',
    color: 'var(--color-text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    opacity: 0.5,
  },
};

export default Skills;
