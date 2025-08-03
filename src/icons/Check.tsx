import React from 'react';
import { IconProps } from '../types';

const Check: React.FC<IconProps> = ({ 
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
    <path d="M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z"/>
  </svg>
);

export default Check;