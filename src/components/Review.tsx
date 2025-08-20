import React from 'react';
import { AiFillStar, AiOutlineStar } from 'react-icons/ai';
import 'tailwindcss/tailwind.css';

type ReviewProps = {
  rating: number; // 1 to 5
  maxRating?: number;
};

const Review: React.FC<ReviewProps> = ({ rating, maxRating = 5 }) => {
  return (
    <div className="flex">
      {[...Array(maxRating)].map((_, index) => (
        <span key={index} aria-hidden="true">
          {index < rating ? <AiFillStar className="text-yellow-500" /> : <AiOutlineStar className="text-gray-300" />}
        </span>
      ))}
      <span className="sr-only">{rating} out of {maxRating} stars</span>
    </div>
  );
};

export default Review;
