// src/components/FAQContent/FAQSection.jsx
import React from 'react';
import FAQItem from './FAQItem';

const FAQSection = ({ category, title, items, activeItem, onItemToggle, isVisible }) => {
  if (!isVisible) return null;

  return (
    <div className="faq-section visible" data-category={category}>
      <h2 className="section-title">{title}</h2>
      {items.map(item => (
        <FAQItem
          key={item.id}
          item={item}
          isActive={activeItem === item.id}
          onToggle={onItemToggle}
        />
      ))}
    </div>
  );
};

export default FAQSection;