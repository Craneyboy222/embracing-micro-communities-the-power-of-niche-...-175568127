import React from 'react';

type ButtonProps = {
  onClick: () => void;
  label: string;
  disabled?: boolean;
};

const Button: React.FC<ButtonProps> = ({ onClick, label, disabled = false }) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline disabled:opacity-50"
      aria-label={label}
    >
      {label}
    </button>
  );
};

export default Button;