import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Personality from './components/Personality';
import Timeline from './components/Timeline';
import Projects from './components/Projects';
import Innovation from './components/Innovation';
import Skills from './components/Skills';
import Contact from './components/Contact';
import ResumeModal from './components/ResumeModal';

function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    // Dynamic body scroll locking when modal is open
    if (isResumeOpen) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
  }, [isResumeOpen]);

  useEffect(() => {
    // Elegant dynamic reveal observer for scroll animation triggers
    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, {
      threshold: 0.05, // trigger when 5% of element is in viewport
      rootMargin: '0px 0px -50px 0px' // offset to trigger slightly before coming into view
    });

    revealElements.forEach((el) => {
      observer.observe(el);
    });

    return () => {
      revealElements.forEach((el) => {
        observer.unobserve(el);
      });
    };
  }, []);

  return (
    <>
      {/* Decorative Floating Canvas Blobs */}
      <div className="bg-blob-indigo"></div>
      <div className="bg-blob-sunset"></div>

      {/* Main Structural Editorial Layout Wrapper */}
      <Header onViewResume={() => setIsResumeOpen(true)} />
      
      <main>
        {/* Each core panel uses the reveal-on-scroll styling class */}
        <div className="reveal-on-scroll active">
          <Hero onViewResume={() => setIsResumeOpen(true)} />
        </div>

        <div className="reveal-on-scroll">
          <Timeline />
        </div>

        <div className="reveal-on-scroll">
          <Projects />
        </div>

        <div className="reveal-on-scroll">
          <Personality />
        </div>

        <div className="reveal-on-scroll">
          <Innovation />
        </div>

        <div className="reveal-on-scroll">
          <Skills />
        </div>

        <div className="reveal-on-scroll">
          <Contact />
        </div>
      </main>

      {/* Printable Interactive Resume Overlay */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </>
  );
}

export default App;
