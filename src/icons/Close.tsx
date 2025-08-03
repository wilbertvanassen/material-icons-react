import React from 'react';
import { IconProps } from '../types';

const Close: React.FC<IconProps> = ({ 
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
    <path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/>
  </svg>
);

export default Close;