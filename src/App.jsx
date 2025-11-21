// src/App.jsx
import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FAQSection from './components/FAQContent/FAQSection';
import Footer from './components/Footer';
import { faqData, categoryLabels } from './data/faqData';

function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeItem, setActiveItem] = useState(null);
  
  // Handle FAQ item toggle
  const handleItemToggle = (itemId) => {
    setActiveItem(activeItem === itemId ? null : itemId);
  };

  // Handle category filter
  const handleCategoryFilter = (category) => {
    setActiveCategory(category);
    setActiveItem(null);
  };

  // Smooth scrolling for anchor links
  useEffect(() => {
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (anchor) {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  // Page load animation
  useEffect(() => {
    document.body.style.opacity = '0';
    setTimeout(() => {
      document.body.style.transition = 'opacity 0.5s ease';
      document.body.style.opacity = '1';
    }, 100);
  }, []);

  // Handle scroll effects for header
  useEffect(() => {
    let lastScrollTop = 0;

    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const header = document.querySelector('header');
      
      if (scrollTop > lastScrollTop && scrollTop > 100) {
        header.style.transform = 'translateY(-100%)';
      } else {
        header.style.transform = 'translateY(0)';
      }
      
      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;

      // Header shadow
      if (scrollTop > 10) {
        header.style.boxShadow = '0 4px 20px rgba(45, 47, 74, 0.15)';
      } else {
        header.style.boxShadow = '0 4px 12px rgba(45, 47, 74, 0.1)';
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="App">
      <Header />
      <Hero />
      
      <section className="faq-content">
        <div className="faq-container">
          {/* Category Filter */}
          <div className="category-filter">
            <button 
              className={`filter-btn ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => handleCategoryFilter('all')}
            >
              All Questions
            </button>
            {Object.keys(faqData).map(category => (
              <button
                key={category}
                className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => handleCategoryFilter(category)}
              >
                {categoryLabels[category]}
              </button>
            ))}
          </div>

          {/* FAQ Sections */}
          {Object.entries(faqData).map(([category, items]) => (
            <FAQSection
              key={category}
              category={category}
              title={categoryLabels[category]}
              items={items}
              activeItem={activeItem}
              onItemToggle={handleItemToggle}
              isVisible={activeCategory === 'all' || activeCategory === category}
            />
          ))}
        </div>
      </section>
      
      <Footer />
    </div>
  );
}

export default App;