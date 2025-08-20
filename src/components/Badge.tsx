import React from 'react';

interface BadgeProps {
  text: string;
  color?: string;
}

const Badge: React.FC<BadgeProps> = ({ text, color = 'blue' }) => {
  return (
    <span className={`inline-block px-2 py-1 text-xs font-semibold text-white bg-${color}-500 rounded-full`}
          role="status"
          aria-label={text}>
      {text}
    </span>
  );
};

export default Badge;