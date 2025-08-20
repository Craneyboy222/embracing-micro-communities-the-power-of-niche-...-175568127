import React, { useState } from 'react';

interface Tab {
  label: string;
  content: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
}

const Tabs: React.FC<TabsProps> = ({ tabs }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <div className="flex border-b">
        {tabs.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`px-4 py-2 focus:outline-none ${activeIndex === index ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-500'}`}
            role="tab"
            aria-selected={activeIndex === index}
            aria-controls={`panel-${index}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${activeIndex}`} className="p-4">
        {tabs[activeIndex].content}
      </div>
    </div>
  );
};

export default Tabs;