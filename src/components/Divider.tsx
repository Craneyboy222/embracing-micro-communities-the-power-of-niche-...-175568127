import React from 'react';
import 'tailwindcss/tailwind.css';

type DividerProps = {
  label?: string;
};

const Divider: React.FC<DividerProps> = ({ label }) => {
  return (
    <div className="flex items-center w-full">
      <hr className="flex-grow border-t border-gray-300" />
      {label && <span className="mx-2 text-gray-500">{label}</span>}
      <hr className="flex-grow border-t border-gray-300" />
    </div>
  );
};

export default Divider;
