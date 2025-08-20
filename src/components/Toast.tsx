import React from 'react';
import { AiOutlineCheckCircle, AiOutlineCloseCircle } from 'react-icons/ai';
import 'tailwindcss/tailwind.css';

type ToastProps = {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
};

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  return (
    <div
      className={`flex items-center p-4 shadow-lg rounded-md mb-2 ${type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
      role="alert"
      aria-live="polite"
    >
      <span className="flex-1 flex items-center">
        {type === 'success' ? <AiOutlineCheckCircle className="mr-2" /> : <AiOutlineCloseCircle className="mr-2" />}
        {message}
      </span>
      <button onClick={onClose} aria-label="Close toast" className="ml-4">
        <AiOutlineCloseCircle />
      </button>
    </div>
  );
};

export default Toast;
