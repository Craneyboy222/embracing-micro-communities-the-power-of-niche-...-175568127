import React, { useState } from 'react';

interface AccordionProps {
  title: string;
  content: React.ReactNode;
}

const Accordion: React.FC<AccordionProps> = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="border rounded mb-2">
      <button
        className="w-full flex justify-between items-center p-4 bg-gray-100"
        onClick={toggleOpen}
        aria-expanded={isOpen}
        aria-controls="accordion-content"
      >
        <span>{title}</span>
        <span>{isOpen ? '-' : '+'}</span>
      </button>
      {isOpen && (
        <div id="accordion-content" className="p-4 bg-white">
          {content}
        </div>
      )}
    </div>
  );
};

export default Accordion;