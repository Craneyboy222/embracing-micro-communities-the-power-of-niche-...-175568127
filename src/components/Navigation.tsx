import React from 'react';
import { Link } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="bg-gray-700 text-white p-2">
      <ul className="flex space-x-4">
        <li><Link to="/" className="hover:underline">Home</Link></li>
        <li><Link to="/profile" className="hover:underline">Profile</Link></li>
        <li><Link to="/communities" className="hover:underline">Communities</Link></li>
        <li><Link to="/messages" className="hover:underline">Messages</Link></li>
      </ul>
    </nav>
  );
};

export default Navigation;