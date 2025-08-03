import React from 'react';
import { IconProps } from '../types';

const Menu: React.FC<IconProps> = ({ 
  size = 24, 
  color = 'currentColor', 
  className = '',
  style,
  ...props 
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={color}
    className={className}
    style={style}
    {...props}
  >
    <path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z"/>
  </svg>
);

export default Menu;