import React from 'react';

interface SortProps {
  options: string[];
  onSortSelect: (option: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSortSelect }) => {
  return (
    <div className="flex space-x-2">
      {options.map((option, index) => (
        <button
          key={index}
          onClick={() => onSortSelect(option)}
          className="px-3 py-1 bg-green-500 text-white rounded"
          aria-label={`Sort by ${option}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default Sort;