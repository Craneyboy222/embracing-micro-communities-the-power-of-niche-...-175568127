import React from 'react';
import { Link } from 'react-router-dom';

interface MenuItem {
  label: string;
  path: string;
}

interface MenuProps {
  items: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <nav>
      <ul className="flex space-x-4">
        {items.map((item, index) => (
          <li key={index}>
            <Link
              to={item.path}
              className="text-gray-700 hover:text-blue-500 focus:outline-none focus:ring-2"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;