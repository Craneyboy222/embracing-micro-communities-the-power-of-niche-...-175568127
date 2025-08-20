import React from 'react';
import { AiOutlineBell } from 'react-icons/ai';
import 'tailwindcss/tailwind.css';

type NotificationProps = {
  message: string;
  onClick: () => void;
};

const Notification: React.FC<NotificationProps> = ({ message, onClick }) => {
  return (
    <div
      className="flex items-center p-4 bg-blue-100 rounded-md shadow-md cursor-pointer hover:bg-blue-200"
      role="button"
      onClick={onClick}
      aria-label="Notification"
    >
      <AiOutlineBell className="mr-2 text-blue-600" />
      <span className="text-blue-700">{message}</span>
    </div>
  );
};

export default Notification;
