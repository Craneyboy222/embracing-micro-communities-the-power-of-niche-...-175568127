import React from 'react';

interface FilterProps {
  options: string[];
  onFilterSelect: (option: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onFilterSelect }) => {
  return (
    <div className="flex space-x-2">
      {options.map((option, index) => (
        <button
          key={index}
          onClick={() => onFilterSelect(option)}
          className="px-3 py-1 bg-blue-500 text-white rounded"
          aria-label={`Filter by ${option}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default Filter;