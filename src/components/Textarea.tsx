import React from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

const Textarea: React.FC<TextareaProps> = ({ label, error, ...props }) => {
  return (
    <div className="mb-4">
      <label className="block text-gray-700">{label}</label>
      <textarea {...props} className="mt-1 block w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring focus:border-blue-300" />
      {error && <span className="text-red-500 text-sm">{error}</span>}
    </div>
  );
};

export default Textarea;
