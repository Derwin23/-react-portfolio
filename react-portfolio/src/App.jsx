import React, { useState, useEffect } from 'react';
import AboutMe from './AboutMe';
import Projects from './Projects';
import Contact from './Contact';
import Popup from './Popup';
import './App.css';

function App() {
  const [showPopup, setShowPopup] = useState(false);
  const [popupContent, setPopupContent] = useState({});
  const [isBackToTopVisible, setIsBackToTopVisible] = useState(false);

  // Handle scroll to show back to top button
  useEffect(() => {
    const handleScroll = () => {
      setIsBackToTopVisible(window.pageYOffset > 300);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle smooth scrolling to sections
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Handle back to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle opening popup
  const openPopup = (content) => {
    setPopupContent(content);
    setShowPopup(true);
    document.body.style.overflow = 'hidden';
  };

  // Handle closing popup
  const closePopup = () => {
    setShowPopup(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <div className="app">
      {/* NAVIGATION */}
      <header className="header">
        <div className="nav-container">
          <h3 className="logo">My Portfolio</h3>
          <ul className="nav-menu">
            <li className="nav-item" onClick={() => scrollToSection('projectsSection')}>
              Projects
            </li>
            <li className="nav-item" onClick={() => scrollToSection('aboutSection')}>
              About
            </li>
            <li className="nav-item" onClick={() => scrollToSection('contactSection')}>
              Contact
            </li>
          </ul>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="main-container">
        <AboutMe />
        <Projects openPopup={openPopup} />
        <Contact />
      </main>

      {/* POPUP */}
      {showPopup && (
        <Popup content={popupContent} onClose={closePopup} />
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="social-links">
            <a href="#" className="social-link"><i className="bi bi-behance"></i></a>
            <a href="#" className="social-link"><i className="bi bi-dribbble"></i></a>
            <a href="#" className="social-link"><i className="bi bi-instagram"></i></a>
            <a href="#" className="social-link"><i className="bi bi-linkedin"></i></a>
          </div>
          <p className="footer-text">© 2025 MDV Portfolio. All rights reserved.</p>
        </div>
      </footer>

      {/* Back to top button */}
      <button 
        className={`back-to-top ${isBackToTopVisible ? 'visible' : ''}`} 
        onClick={scrollToTop}
      >
        <i className="bi bi-arrow-up"></i>
      </button>

      {/* Theme toggle (for future functionality) */}
      <button className="theme-toggle" id="themeToggle">
        <i className="bi bi-brightness-high"></i>
      </button>
    </div>
  );
}

export default App;