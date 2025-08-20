import React from 'react';
import 'tailwindcss/tailwind.css';
import { IconType } from 'react-icons';

type IconProps = {
  icon: IconType;
  size?: number;
  color?: string;
};

const Icon: React.FC<IconProps> = ({ icon: IconComponent, size = 24, color = 'currentColor' }) => {
  return <IconComponent size={size} color={color} aria-hidden="true" />;
};

export default Icon;
