import React, { useState } from 'react';

interface RatingProps {
  maxRating: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ maxRating, onRate }) => {
  const [selectedRating, setSelectedRating] = useState(0);

  const handleRate = (rating: number) => {
    setSelectedRating(rating);
    onRate(rating);
  };

  return (
    <div className="flex space-x-1">
      {Array.from({ length: maxRating }, (_, index) => (
        <span
          key={index}
          onClick={() => handleRate(index + 1)}
          className={`cursor-pointer ${index < selectedRating ? 'text-yellow-500' : 'text-gray-400'}`}
          aria-label={`Rate ${index + 1} out of ${maxRating}`}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default Rating;