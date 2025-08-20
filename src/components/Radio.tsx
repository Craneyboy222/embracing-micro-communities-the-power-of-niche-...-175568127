import React from 'react';

interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Radio: React.FC<RadioProps> = ({ label, ...props }) => {
  return (
    <div className="flex items-center mb-4">
      <input type="radio" {...props} className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500" />
      <label className="ml-2 text-gray-700">{label}</label>
    </div>
  );
};

export default Radio;
