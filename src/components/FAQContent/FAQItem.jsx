// src/components/FAQContent/FAQItem.jsx
import React from 'react';

const FAQItem = ({ item, isActive, onToggle }) => {
  return (
    <div className={`faq-item ${isActive ? 'active' : ''}`}>
      <button className="faq-question" onClick={() => onToggle(item.id)}>
        {item.question}
        <i className={`fas ${isActive ? 'fa-minus' : 'fa-plus'} icon`}></i>
      </button>
      <div className="faq-answer">
        <div dangerouslySetInnerHTML={{ __html: item.answer }} />
      </div>
    </div>
  );
};

export default FAQItem;