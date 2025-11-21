import React, { useState } from 'react';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    document.body.style.overflow = !mobileMenuOpen ? 'hidden' : 'auto';
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <>
      <header>
        <div className="logo-container">
          <div className="logo">CF</div>
          <div className="logo-text">Career<span>Forge</span></div>
        </div>
        
        <nav>
          <ul>
            <li><a href="career-forge.html">Home</a></li>
            <li className="dropdown">
              <a href="#features">Features <i className="fas fa-chevron-down dropdown-arrow"></i></a>
              <div className="dropdown-content">
                <a href="#resume-builder">Resume Builder</a>
                <a href="#post-generator">Post Generator</a>
                <a href="emailgenerator.html">Email Generator</a>
                <a href="job-alert.html">Job Alerts</a>
                <a href="#training-courses">Training Courses</a>
              </div>
            </li>
            <li><a href="#membership">Membership</a></li>
            <li><a href="#career-tips">Career Tips</a></li>
          </ul>
        </nav>
        
        <button className="login-btn">
          <i className="fas fa-sign-in-alt"></i> Login
        </button>
        <button 
          className={`hamburger ${mobileMenuOpen ? 'active' : ''}`} 
          onClick={toggleMobileMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>
      
      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`}>
        <ul>
          <li><a href="career-forge.html" onClick={closeMobileMenu}>Home</a></li>
          <li><a href="#features" onClick={closeMobileMenu}>Features</a></li>
          <li><a href="#membership" onClick={closeMobileMenu}>Membership</a></li>
          <li><a href="#career-tips" onClick={closeMobileMenu}>Career Tips</a></li>
        </ul>
        <button className="login-btn" onClick={closeMobileMenu}>
          <i className="fas fa-sign-in-alt"></i> Login
        </button>
      </div>
    </>
  );
};

export default Header;